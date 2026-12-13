#!/usr/bin/env python3
"""DT Profile v0.1 -- conformance check for an asset-register / topology /
telemetry digital-twin dataset.

Run:
    python check.py
    python check.py --dataset fixtures/reference-anonymised.yaml
    python check.py --json

Exit codes:
    0  no errors (warnings/info may still be present)
    1  at least one error
    2  usage or parse failure

This is a rung-2/rung-3 artefact. It encodes *one* reading of the profile.
It finds defects; it cannot certify anything, and it is not a SHACL shapes
graph. See README.md for the limits.
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.exit("PyYAML is required: python -m pip install pyyaml")

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

HERE = Path(__file__).resolve().parent
DEFAULT_PROFILE = HERE / "profile.yaml"
DEFAULT_DATASET = HERE / "fixtures" / "reference-anonymised.yaml"

SEVERITY_ORDER = {"error": 0, "warning": 1, "info": 2}
SEVERITY_LABEL = {"error": "ERROR", "warning": "WARN ", "info": "INFO "}

RULE_TITLES = {
    "R0": "structure",
    "R1": "referential integrity",
    "R2": "sensor coverage",
    "R3": "vocabulary consistency",
    "R4": "threshold direction",
    "R5": "spatial cardinality",
    "R6": "relation duplication",
}

UNIT_ALIASES = {
    "c": "C", "degc": "C", "celsius": "C",
    "%": "%", "percent": "%", "pct": "%",
    "lx": "lx", "lux": "lx",
    "kw": "kW", "kwh": "kWh",
    "count": "count", "counts": "count",
    "count/min": "count/min", "counts/min": "count/min", "touches/min": "count/min",
    "count/h": "count/h", "counts/h": "count/h", "count/hour": "count/h",
    "aqi": "AQI",
    "db": "dB", "dba": "dB",
}

TYPE_ALIASES = {
    "temperature": "temperature",
    "humidity": "humidity",
    "air_quality": "air_quality",
    "airquality": "air_quality",
    "footfall": "footfall",
    "occupancy": "occupancy",
    "interaction": "interaction",
    "lux": "lux",
    "lighting": "lux",
    "noise": "noise",
    "door": "door",
    "energy": "energy",
}


class Finding:
    __slots__ = ("rule", "severity", "subject", "message")

    def __init__(self, rule: str, severity: str, subject: str, message: str) -> None:
        self.rule = rule
        self.severity = severity
        self.subject = subject
        self.message = message

    def as_dict(self) -> dict:
        return {
            "rule": self.rule,
            "severity": self.severity,
            "subject": self.subject,
            "message": self.message,
        }

    def sort_key(self):
        return (SEVERITY_ORDER[self.severity], self.rule, self.subject, self.message)


def canon_unit(value) -> str:
    if value is None:
        return ""
    raw = str(value).strip()
    return UNIT_ALIASES.get(raw.lower(), raw)


def canon_type(value) -> str:
    if value is None:
        return ""
    raw = str(value).strip()
    return TYPE_ALIASES.get(raw.lower(), raw.lower())


def dig(mapping, dotted: str):
    cur = mapping
    for part in dotted.split("."):
        if not isinstance(cur, dict) or part not in cur:
            return None
        cur = cur[part]
    return cur


def load_yaml(path: Path) -> dict:
    with path.open("r", encoding="utf-8") as handle:
        return yaml.safe_load(handle) or {}


def check(profile: dict, data: dict) -> tuple[list[Finding], dict]:
    findings: list[Finding] = []

    raw_assets = data.get("dt_assets") or []
    assets = {}
    for item in raw_assets:
        ident = item.get("external_id")
        if ident:
            assets[ident] = item

    relations = data.get("dt_relations") or []
    telemetry_block = data.get("dt_telemetry") or {}
    telemetry = telemetry_block.get("sensors") or []

    profile_keys = dict(profile.get("state_keys") or {})
    dataset_keys = telemetry_block.get("state_keys") or []
    declared_keys = set(profile_keys) | set(dataset_keys)

    direction_vocab = set(profile.get("directions") or [])
    relation_vocab = set(profile.get("relations", {}).get("vocabulary") or [])
    inverse_map = dict(profile.get("relations", {}).get("inverse") or {})
    id_pattern = profile.get("id_pattern")
    asset_types = profile.get("asset_types") or {}

    # ---- R0 structure -------------------------------------------------
    if id_pattern:
        import re

        compiled = re.compile(id_pattern)
        for ident in assets:
            if not compiled.match(ident):
                findings.append(
                    Finding("R0", "error", ident, f"identifier does not match {id_pattern}")
                )
        for row in telemetry:
            ident = row.get("sensor")
            if ident and not compiled.match(ident):
                findings.append(
                    Finding("R0", "error", ident, f"identifier does not match {id_pattern}")
                )

    for ident, asset in assets.items():
        kind = asset.get("asset_type")
        spec = asset_types.get(kind)
        if spec is None:
            findings.append(Finding("R0", "error", ident, f"unknown asset_type {kind!r}"))
            continue
        for field_path in spec.get("required") or []:
            if dig(asset, field_path) in (None, "", []):
                findings.append(
                    Finding("R0", "error", ident, f"missing required field {field_path!r}")
                )

    # ---- R1 referential integrity -------------------------------------
    for index, rel in enumerate(relations, start=1):
        for side in ("source", "target"):
            ref = rel.get(side)
            if ref and ref not in assets:
                findings.append(
                    Finding(
                        "R1",
                        "error",
                        ref,
                        f"dt_relations[{index}] {side} points at an unregistered asset",
                    )
                )
        rel_type = rel.get("type")
        if rel_type and relation_vocab and rel_type not in relation_vocab:
            findings.append(
                Finding("R1", "error", rel.get("source", "?"), f"relation type {rel_type!r} is not in the vocabulary")
            )

    for row in telemetry:
        for field in ("sensor", "target"):
            ref = row.get(field)
            if ref and ref not in assets:
                findings.append(
                    Finding(
                        "R1",
                        "error",
                        ref,
                        f"dt_telemetry references it as {field}, but it is not registered in dt_assets",
                    )
                )

    # ---- R2 sensor coverage -------------------------------------------
    mapped_sensors = {row.get("sensor") for row in telemetry if row.get("sensor")}
    for ident, asset in assets.items():
        if asset.get("asset_type") == "sensor" and ident not in mapped_sensors:
            findings.append(
                Finding("R2", "error", ident, "registered sensor has no dt_telemetry entry")
            )

    # ---- R3 vocabulary consistency ------------------------------------
    key_owners = defaultdict(set)
    telemetry_key_by_sensor = defaultdict(set)
    telemetry_row_by_sensor = defaultdict(list)

    for row in telemetry:
        sensor = row.get("sensor")
        if sensor:
            telemetry_key_by_sensor[sensor].add(row.get("state_key"))
            telemetry_row_by_sensor[sensor].append(row)
        key = row.get("state_key")
        if key and key not in declared_keys:
            findings.append(
                Finding("R3", "error", sensor or "?", f"state_key {key!r} is not declared in the profile or dataset")
            )
        if key and sensor:
            key_owners[key].add(sensor)

    for ident, asset in assets.items():
        if asset.get("asset_type") != "sensor":
            continue
        meta = asset.get("metadata") or {}
        l0_key = meta.get("telemetry_key")
        l0_unit = canon_unit(meta.get("unit"))
        l0_type = canon_type(meta.get("sensor_type"))

        if l0_key and l0_key not in declared_keys:
            findings.append(
                Finding("R3", "error", ident, f"L0 telemetry_key {l0_key!r} is not declared in the vocabulary")
            )

        for row in telemetry_row_by_sensor.get(ident, []):
            row_unit = canon_unit(row.get("unit"))
            row_type = canon_type(row.get("measures"))
            if l0_unit and row_unit and l0_unit != row_unit:
                findings.append(
                    Finding(
                        "R3",
                        "error",
                        ident,
                        f"unit disagrees: L0 says {meta.get('unit')!r} ({l0_unit}), L2 says {row.get('unit')!r} ({row_unit})",
                    )
                )
            if l0_type and row_type and l0_type != row_type:
                findings.append(
                    Finding(
                        "R3",
                        "error",
                        ident,
                        f"measurement disagrees: L0 sensor_type {meta.get('sensor_type')!r} vs L2 measures {row.get('measures')!r}",
                    )
                )

        l2_keys = {k for k in telemetry_key_by_sensor.get(ident, set()) if k}
        if l0_key in declared_keys and l2_keys and l0_key not in l2_keys:
            findings.append(
                Finding(
                    "R3",
                    "warning",
                    ident,
                    f"L0 key {l0_key!r} is not among the L2 key(s) {sorted(l2_keys)}",
                )
            )

    for key, owners in key_owners.items():
        if len(owners) > 1:
            findings.append(
                Finding(
                    "R3",
                    "warning",
                    ", ".join(sorted(owners)),
                    f"state_key {key!r} is claimed by more than one sensor",
                )
            )

    # ---- R4 threshold direction ---------------------------------------
    for row in telemetry:
        thresholds = row.get("thresholds")
        if not thresholds:
            continue
        sensor = row.get("sensor") or "?"
        key = row.get("state_key")
        warn = thresholds.get("warn")
        crit = thresholds.get("critical")
        direction = row.get("direction")

        if warn is None or crit is None:
            findings.append(
                Finding("R4", "error", sensor, f"{key}: thresholds must declare both warn and critical")
            )
            continue

        if direction is None:
            findings.append(
                Finding(
                    "R4",
                    "warning",
                    sensor,
                    f"{key}: thresholds present but no direction declared -- ordering cannot be validated",
                )
            )
            continue

        if direction_vocab and direction not in direction_vocab:
            findings.append(
                Finding("R4", "error", sensor, f"{key}: direction {direction!r} is not in the profile vocabulary")
            )
            continue

        if direction == "higher_is_worse" and crit <= warn:
            findings.append(
                Finding("R4", "error", sensor, f"{key}: critical {crit} is not above warn {warn} for {direction}")
            )
        elif direction == "lower_is_worse" and crit >= warn:
            findings.append(
                Finding("R4", "error", sensor, f"{key}: critical {crit} is not below warn {warn} for {direction}")
            )
        elif direction == "higher_is_better" and crit >= warn:
            findings.append(
                Finding("R4", "error", sensor, f"{key}: higher_is_better expects critical {crit} below warn {warn}")
            )
        elif direction == "band":
            findings.append(
                Finding(
                    "R4",
                    "info",
                    sensor,
                    f"{key}: band declared, but only one-sided thresholds are modelled in v0.1",
                )
            )

    # ---- R5 spatial cardinality ---------------------------------------
    for sensor, rows in telemetry_row_by_sensor.items():
        asset = assets.get(sensor)
        if not asset:
            continue
        declared_zone = dig(asset, "location.zone")
        target_zones = {
            dig(assets.get(row.get("target"), {}), "location.zone")
            for row in rows
            if row.get("target")
        }
        target_zones.discard(None)
        if declared_zone and len(target_zones) > 1:
            findings.append(
                Finding(
                    "R5",
                    "warning",
                    sensor,
                    f"declared in zone {declared_zone!r} but mapped to zones {sorted(target_zones)}",
                )
            )

    # ---- R6 relation duplication --------------------------------------
    relation_set = {
        (rel.get("type"), rel.get("source"), rel.get("target")) for rel in relations
    }
    for ident, asset in assets.items():
        for target in asset.get("contains") or []:
            edge = ("contains", ident, target)
            if edge in relation_set:
                findings.append(
                    Finding(
                        "R6",
                        "info",
                        ident,
                        f"contains -> {target} is asserted both on the asset and in dt_relations",
                    )
                )

    reported_pairs = set()
    for rel_type, source, target in relation_set:
        inverse = inverse_map.get(rel_type)
        if not inverse or (inverse, target, source) not in relation_set:
            continue
        key = (tuple(sorted((source, target))), frozenset({rel_type, inverse}))
        if key in reported_pairs:
            continue
        reported_pairs.add(key)
        findings.append(
            Finding(
                "R6",
                "info",
                source,
                f"{rel_type} -> {target} and its declared inverse {inverse} are both asserted",
            )
        )

    stats = {
        "assets": len(assets),
        "relations": len(relations),
        "telemetry": len(telemetry),
        "state_keys": len(declared_keys),
        "by_rule": dict(Counter(f.rule for f in findings)),
        "by_severity": dict(Counter(f.severity for f in findings)),
    }
    return findings, stats


def render_text(findings: list[Finding], stats: dict, profile: dict, dataset_path: Path) -> str:
    lines = []
    version = profile.get("version", "?")
    lines.append(f"DT Profile v{version} -- conformance report")
    lines.append(f"dataset: {dataset_path.name}")
    lines.append(
        "assets: {assets}  relations: {relations}  telemetry rows: {telemetry}  keys declared: {state_keys}".format(
            **stats
        )
    )
    lines.append("")

    if not findings:
        lines.append("No findings.")
    else:
        for finding in sorted(findings, key=lambda f: f.sort_key()):
            lines.append(
                f"{SEVERITY_LABEL[finding.severity]} {finding.rule}  {finding.subject}  ::  {finding.message}"
            )

    lines.append("")
    lines.append("rule summary")
    for rule in sorted(RULE_TITLES):
        subset = [f for f in findings if f.rule == rule]
        if not subset:
            continue
        counts = Counter(f.severity for f in subset)
        detail = ", ".join(f"{counts[s]} {s}" for s in ("error", "warning", "info") if counts[s])
        lines.append(f"  {rule} {RULE_TITLES[rule]:<24} {detail}")

    errors = sum(1 for f in findings if f.severity == "error")
    warnings = sum(1 for f in findings if f.severity == "warning")
    infos = sum(1 for f in findings if f.severity == "info")
    verdict = "NOT CONFORMANT" if errors else "no errors"
    lines.append("")
    lines.append(f"{errors} error(s), {warnings} warning(s), {infos} info -- {verdict}")
    return "\n".join(lines)


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="DT Profile v0.1 conformance check")
    parser.add_argument("--profile", type=Path, default=DEFAULT_PROFILE)
    parser.add_argument("--dataset", type=Path, default=DEFAULT_DATASET)
    parser.add_argument("--json", action="store_true", help="emit findings as JSON")
    args = parser.parse_args(argv)

    try:
        profile = load_yaml(args.profile)
        data = load_yaml(args.dataset)
    except (OSError, yaml.YAMLError) as exc:
        print(f"cannot load input: {exc}", file=sys.stderr)
        return 2

    findings, stats = check(profile, data)

    if args.json:
        payload = {
            "profile": {"name": profile.get("profile"), "version": profile.get("version")},
            "dataset": str(args.dataset),
            "stats": stats,
            "findings": [f.as_dict() for f in sorted(findings, key=lambda f: f.sort_key())],
        }
        print(json.dumps(payload, indent=2, ensure_ascii=False))
    else:
        print(render_text(findings, stats, profile, args.dataset))

    return 1 if any(f.severity == "error" for f in findings) else 0


if __name__ == "__main__":
    raise SystemExit(main())
