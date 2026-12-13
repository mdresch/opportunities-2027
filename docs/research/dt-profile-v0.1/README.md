# DT Profile v0.1 — a runnable conformance check

A small, self-contained checker for the pattern used by an asset-register /
topology / telemetry digital twin. It turns a hand audit into a command.

```text
python check.py                                        # reference fixture (fails)
python check.py --dataset fixtures/clean-minimal.yaml   # control fixture (passes)
python check.py --json                                 # machine-readable
```

Exit `0` = no errors, `1` = errors found, `2` = bad input.

## What this is

- **A profile** (`profile.yaml`): identity pattern, asset types and their
  mandatory fields, the relation vocabulary and its inverses, a declared
  state-key vocabulary with units and directions, and the severity of each rule.
- **A checker** (`check.py`, ~450 lines, one dependency: PyYAML): seven rule
  families over three layers — asset register, relationship graph, telemetry
  mapping.
- **Two fixtures**: an anonymised dataset that reproduces the defect classes
  found by hand, and a clean control that proves the checker can pass.

## What this is not

- **Not SHACL.** This is Python over YAML. There are no shapes, no reasoner,
  no IRI resolution. SHACL is the destination; this is the thing that makes the
  case for it in ten minutes without a Java stack.
- **Not certification.** It is a rung-2/rung-3 artefact. It finds defects in
  the classes encoded here; a pass means "no defect in those classes", not
  "conformant".
- **Not a client document.** The reference fixture is synthetic. It carries no
  client name, no real measurements and no real locations. Structure only.

## Rules

| Rule | Severity | Catches |
| --- | --- | --- |
| `R0` structure | error | identifier does not match the pattern; missing mandatory field; unknown asset type |
| `R1` referential integrity | error | a relation or telemetry row points at an asset that is not registered; relation type outside the vocabulary |
| `R2` sensor coverage | error | a registered sensor has no telemetry entry |
| `R3` vocabulary consistency | error / warning | undeclared state key; unit mismatch L0↔L2; measurement mismatch L0↔L2; one key claimed by two sensors; L0 key absent from L2 |
| `R4` threshold direction | error / warning / info | thresholds without a direction; `critical` on the wrong side of `warn`; band modelled with one-sided bounds |
| `R5` spatial cardinality | warning | a sensor declared in one zone but mapped to several |
| `R6` relation duplication | info | the same containment asserted in two places; a relation and its declared inverse both asserted |

## Reference result

```text
dataset: reference-anonymised.yaml
assets: 13  relations: 4  telemetry rows: 11  keys declared: 12

rule summary
  R1 referential integrity    3 error
  R2 sensor coverage          1 error
  R3 vocabulary consistency   6 error, 1 warning
  R4 threshold direction      1 error, 1 warning, 2 info
  R5 spatial cardinality      2 warning
  R6 relation duplication     2 info

11 error(s), 4 warning(s), 4 info -- NOT CONFORMANT
```

The point is not the number. It is that the six defect classes found by hand in
an afternoon now reproduce in under a second, on any dataset with the same
shape, without the person who found them.

## Next steps (in order)

1. **Get a rung-4 review.** The interpretation encoded here is one reading. A
   reviewer who has implemented against SOSA/SSN and SHACL should correct the
   rule semantics before anyone external sees a verdict.
2. **Port `R1`–`R6` to SHACL shapes.** Each rule becomes a shape; the YAML
   becomes a graph; the checker becomes a validator. That is the artefact a
   buyer can actually adopt.
3. **Add QUDT units and a PROV-O mapping record** so unit conversion and
   "who asserted this mapping" stop being conventions.
4. **Keep both fixtures.** A checker with only failing fixtures is a demo; a
   checker with a passing control is a test.
