# NATO Digital Twin & Ontology Engagement — Classification, Meeting Brief and RFI (2027)

**Created:** 2026-12-03 · **Owner:** Director · **Status:** Draft for review — no external distribution
**Related:** [NATO-Innovation-Continuum-2027-RFI-Assessment.md](NATO-Innovation-Continuum-2027-RFI-Assessment.md) · [dt-profile-v0.1](dt-profile-v0.1/README.md) (runnable conformance gate) · `OP-ITG-014` (knowledge/ontology governance) · `OP-ITG-015` (sovereign crypto) · `OP-ITG-024` (SOC/NOC mesh) · `OP-ITG-030` (sovereign cloud)
**Working names:** "Archangel Michael" = engagement lead (Military, Police, Justice, Paramedic domains). "Archangel Gabriel" = communications & information / DMBoK / ontology specialist, Palantir partner.

> **Boundary.** Nothing in this note is classified, and nothing here asserts an existing NATO relationship, contract or endorsement. Classification markings are used **notionally** to design a schema. No Palantir, NATO or partner name may be used publicly without written consent.

---

## 1. What was asked for, in plain language

1. A **scheduled working meeting** with the ontology/DMBoK specialist, to hear his briefing and to agree how we speak about engagements.
2. A **classification scheme of our own** for NATO opportunities — not the Tier A–D model, but a routing taxonomy for alliance work.
3. An **RFI** covering: digital-twin modelling of mission-critical reality (Bentley **iTwin**-class), commercial industry standards, frictionless **ontology integration at L0/L1/L2**, **policy and documentation traced from source to digital artifact**, specification of **AI/data-driven discovered IoT devices**, and the **agentic latency** required to make that data available where it is needed — including how devices are discovered and how their **signatures** are established.
4. **Confirmed by the Director:** **ADPA already links documented policy — policy as code — to L0, L1, L2 and L3**, and must also support an entry path that **starts in Visio and ends in BIM / Digital Twin iTwin React structures**. That changes the fit materially: ADPA is not merely the document engine, it is the **policy-to-artefact engine**. The four reference documents supplied on 2026-12-03 are assessed in §4.6.3–4.6.4. They support the **pattern** strongly and the **claim that a twin is running** not at all — that distinction governs every external sentence.

---

## 2. Meeting brief — Michael × Gabriel

### 2.1 Purpose and outcome

**Purpose:** convert a partner conversation into a defensible position — what we can say, what we can bid, and what we must not claim.

**Outcome by end of meeting:** four decisions recorded (see §2.6) and one artefact owner named for the RFI.

### 2.2 Attendees

| Role | Who | Why |
| --- | --- | --- |
| Chair | Michael (engagement lead) | Owns the M/P/J/PM domain framing and the go/no-go |
| Briefing | Gabriel (comms/info, DMBoK, ontology) | Ontology method, partner view, engagement language |
| Commercial | Director / BD | Prime-vs-partner stance, pricing rail |
| Assurance | Security/legal (15 min slot) | Classification ceiling, data rights, OCI |

### 2.3 Agenda — 60 minutes

| Min | Item | Output |
| --- | --- | --- |
| 0–5 | Framing: why digital twins, why now, why us | Shared problem statement |
| 5–20 | **Gabriel briefing** — DMBoK and ontology practice; what the partner does and does not do; where iTwin-class platforms fit | Written summary of capability vs. claim |
| 20–35 | **L0/L1/L2 walk-through** — where ontology integration actually breaks | Agreed seam list |
| 35–45 | **Classification schema** (§3) — adopt, amend or reject | Decision D1 |
| 45–55 | **RFI scope** (§4) — sections, evidence, timeline | Decision D2/D3 |
| 55–60 | Actions, owners, dates; comms protocol confirmed | Decision D4 |

### 2.4 Questions for Gabriel

1. Which ontology stack do you actually deploy — OWL 2 RL, SHACL, NGSI-LD, or a vendor object model — and where does it stop being portable?
2. In a Palantir-style object/link/action model, what is the export contract? Can semantics survive export, or only data?
3. On iTwin-class platforms: which layer owns identity — iModel element IDs, IFC GUIDs, or an external IRI policy?
4. Where do DMBoK knowledge areas map to deliverables we can invoice, and where are they just good practice?
5. What is the smallest evidence pack that convinces a NATO evaluator that an ontology is conformant rather than merely documented?
6. Which of our existing assets (`OP-ITG-014`, `OP-ITG-024`) is credible to a defence buyer, and which would be seen as repackaged consulting?
7. What may we say about the partnership, in writing and in conversation, without consent?
8. Where does ADPA's policy-as-code stop and the twin platform begin — and who owns the identity/IRI policy at that seam?
9. What would make you decline to be named on a bid?

### 2.5 Communications protocol ("kind words, clean claims")

**Do**

- Describe the partner by capability: "ontology and data-integration specialist", not by logo, unless written consent is held.
- Say "we are exploring", "we are responding to", "we are partnered with" only when the tense is true.
- Attribute methods: "DMBoK-aligned", "ISO 23247-referenced" — standards are citable; partner delivery is not.
- Keep every external sentence traceable to a document we could show a lawyer.

**Do not**

- Imply a NATO relationship, endorsement, contract or clearance.
- Name Palantir, NATO or any ally in marketing, slides or LinkedIn without written approval.
- Claim a prototype, TRL, accreditation or certification we do not hold.
- Describe a governance framework as a "technology demonstrator".
- Discuss any classified, client-confidential or export-controlled detail — including in this meeting.

### 2.6 Decisions and actions

| # | Decision | Owner | Due |
| --- | --- | --- | --- |
| D1 | Adopt the classification schema (§3), with amendments | Michael | Meeting |
| D2 | Stance: prime, consortium partner, or assurance/advisory only | Director | Meeting |
| D3 | RFI: issue as our own market enquiry, or re-cut as a response | Michael | Meeting |
| D4 | Data ceiling for all engagement material: **NATO UNCLASSIFIED** unless re-approved | Security | Meeting |
| A1 | Circulate this note + RFI skeleton to Gabriel 48 h before | Michael | T-2 days |
| A2 | Confirm any NATO clarification question before the 11 Dec 2026 deadline | Director | 10 Dec 2026 |

---

## 3. NATO opportunity classification schema

A routing taxonomy, deliberately separate from Tier A–D (which ranks commercial value). This one answers: *what is it, where does it sit, what may we say, and how far along is it?*

### 3.1 Identifier

`NATO-<DOMAIN>-<LAYER>-<ROLE>-<nn>` — e.g. `NATO-MIL-L2-CO-01`

### 3.2 Facets

| Facet | Codes | Meaning |
| --- | --- | --- |
| **Domain** | `MIL` `POL` `JUS` `MED` `CIV` | Military · Police · Justice · Paramedic/health · Civil resilience |
| **Layer** | `L0` `L1` `L2` `L3` | L0 reality & discovered assets · L1 authoritative model · L2 federated information/ontology · L3 agentic action |
| **Role** | `PR` `CO` `AS` `WT` | Prime · Consortium partner · Assurance/advisory · Watch only |
| **State** | `w` `q` `u` `b` `d` | watch · qualified · under pursuit · bid submitted · delivered |
| **Sensitivity** | `NU` `NR` `NC` `NS` `CTS` | Notional NATO UNCLASSIFIED → COSMIC TOP SECRET |
| **Releasability** | `REL:NATO` `REL:PfP` `REL:<nation list>` | Who may receive |
| **Evidence** | `E0`–`E4` | E0 assertion · E1 documented method · E2 worked example · E3 validated with end user · E4 accredited/fielded |

### 3.3 Worked examples

| ID | Reading |
| --- | --- |
| `NATO-MIL-L2-CO-01 · NU · REL:NATO · E2 · q` | Military-domain federated ontology work, consortium role, unclassified, documented plus worked example, qualified |
| `NATO-CIV-L0-AS-02 · NU · REL:PfP · E1 · w` | Civil-resilience device discovery/assurance, advisory, watch |
| `NATO-MED-L3-PR-01 · NR · REL:NATO · E0 · w` | Paramedic agentic twin, prime ambition, restricted, assertion only — deliberately parked |

### 3.4 Rules

1. **No `E3`+ without a named end user and a dated validation record.**
2. **No `PR` at `E0` or `E1`** — prime claims require at least a worked example.
3. **Sensitivity is a ceiling, not a target.** Default `NU`.
4. `WT` items never enter the bid pipeline; they are reviewed quarterly.
5. Any item naming a partner requires a consent record before it leaves `w`.

---

## 4. RFI — Digital Twin Ontology Interoperability (DTOI)

> Framing: this is **CBa's own market RFI** to ontology, IoT-discovery and digital-twin suppliers — a consortium-shaping instrument. It can be re-cut as a **response** to a NATO or national call (e.g. PBNI/SeaSEC, DIANA June 2027, NIDT) without changing its substance.

### 4.1 Purpose

Establish whether a mission-critical digital twin can stay **semantically faithful** from physical reality to agent action, across organisational boundaries, without manual re-keying — and at what latency, with what evidence.

### 4.2 Scope

Mission-critical representations across military, police, justice and paramedic operations: infrastructure, vehicles, sensors, people-in-role, documents and policy. Civil-resilience twins are in scope as a dual-use bridge.

### 4.3 Reference architecture — L0 / L1 / L2 (and L3)

| Layer | Name | Contents | The failure mode it must survive |
| --- | --- | --- | --- |
| **L0** | Reality | Physical assets, terrain, devices, people, environment. Devices are **discovered**, identified and attested here. | Unknown or spoofed devices; stale inventory; no trusted identity |
| **L1** | Model | Authoritative geometry and structure — iModel/IFC-class, reality mesh, GIS. Versioned, provenance-bearing. | Model drift; element identity churn between versions |
| **L2** | Information | Telemetry, events, documents, policy, metadata; ontology-bound; federated across organisations and security domains. | Semantic breakage at the federation boundary; policy that cannot be enforced on data |
| **L3** | Action *(extension)* | Agents query and act on the twin under policy, with human gates. | Latency, authority and auditability of autonomous action |

**Reading confirmed (2026-12-03):** L0–L3 are exactly the four layers above, and **ADPA already binds documented policy as code to all four** (§4.6.1). The only remaining ambiguity is external: a BIM-literate reader may hear "L0–L2" as UK BIM maturity levels. Any external document must carry a one-paragraph glossary so the two are never confused.

### 4.4 Ontology integration requirements

1. **Upper layer:** a declared top-level ontology (BFO / ISO/IEC 21838-2) or a documented equivalent.
2. **Domain layers:** SOSA/SSN for sensing, SAREF for devices, Brick for buildings, QUDT for units, IFC/ISO 16739 for built assets, ISO 15926 where process plant applies.
3. **Binding:** every L2 entity resolves to a stable IRI; identity policy is published, not implied.
4. **Alignment:** automated candidate mappings with human approval; mapping provenance retained (PROV-O).
5. **Validation:** SHACL shapes as the acceptance gate — conformance is tested, not asserted.
6. **Reasoning profile:** OWL 2 RL (or declared equivalent) with a stated completeness/performance trade-off.
7. **Access:** SPARQL and a graph API; no bespoke query language as the only route.
8. **Round-trip:** export/re-import preserves semantics; the export contract is documented.
9. **Versioning:** ontology and shape versions negotiated; breaking changes announced.
10. **"Frictionless":** defined as *no manual re-keying, and a conformance suite that runs in under ten minutes*.
11. **Diagram entry:** ingest `.vsdx`-class sources as an authoring surface — shapes, shape data, connectors, containers and pages — and bind them to ontology classes **without requiring a BIM authoring tool on day one**.

### 4.5 DMBoK alignment

| DMBoK knowledge area | Required artefact in this engagement |
| --- | --- |
| Data governance | Decision rights for ontology change; stewardship map |
| Data architecture | L0–L3 reference architecture; IRI and identity policy |
| Data modelling & design | Ontology modules; SHACL shapes; mapping specification |
| Data storage & operations | Graph store, versioning, backup/restore evidence |
| Data security | Classification propagation; access policy per entity |
| Data integration & interoperability | Mapping contracts; conformance suite; round-trip report |
| Document & content management | Source document → artefact traceability register |
| Reference & master data | Authoritative device/asset/role registers |
| Data quality | Measured defect rates; reconciliation evidence |
| Metadata management | Catalogue entries; lineage; provenance |
| Data warehousing & BI | Twin-derived analytics without PII leakage |

### 4.6 Policy-to-artefact traceability

The chain that must be demonstrable end to end:

`policy source → machine-readable rule → ontology constraint (SHACL) → field/edge in the twin → captured evidence`

Requirements: a traceability register with stable IDs; each artefact names its policy clause; each policy clause names its artefacts; gap report where a policy has no enforceable rule; change impact analysis when either side moves.

### 4.6.1 Policy-as-code binding by layer (ADPA)

ADPA is **designed** to bind documented policy to all four layers, and the parts exist in the stack: **Open Policy Agent** for authorisation, a PostgreSQL asset/state/event schema, and a Bull/Redis queue for event processing. The requirement is to make that binding **inspectable and evidential**, not merely configured — and to be exact about which parts run.

**Evidence status.** The readiness assessment of 2026-01-23 records: planning complete, infrastructure ready, **twin implementation 0%** — no migration, services, routes or UI. Policy binding is therefore `E1` (documented design) with `E2` fragments, **not** a fielded capability. Re-verify before citing; that assessment is ten months old. Until re-verified, no external text describes the binding in the present tense.

| Layer | Policy class | Enforced at | Failure if absent |
| --- | --- | --- | --- |
| **L0** Reality | Device admission, attestation, quarantine | Network/onboarding gate (NAC, 802.1X, workload identity) | An unknown device enters the twin as if trusted |
| **L1** Model | Model authority, versioning, mandatory metadata, schema version | Commit/publish gate on the iModel/IFC pipeline | Model drift; element identity churn between versions |
| **L2** Information | Classification, releasability, need-to-know, purpose limitation | Query/API gate, entity-level, plus SHACL | Data crosses a coalition boundary it should not |
| **L3** Action | Agent authority, human gates, rate limits, kill switch | Runtime authorisation (OPA/Rego or Cedar-class) | An agent acts beyond its mandate |

Two enforcement families must not be conflated, because they fail differently:

- **Structural** — SHACL/SPARQL over the graph: *is this data the shape the policy says it must be?*
- **Behavioural** — OPA/Rego or Cedar at the API: *may this principal perform this action on this object, now?*

Policy bundles are signed (Sigstore/cosign-class), and the **policy version is recorded against every artefact and every action**, so `OP-RSK-005` evidence assurance can answer "which policy governed this?" without reconstruction.

### 4.6.2 Source-to-twin path: Visio → ontology → BIM/iTwin → React

**State the boundary first.** Visio is a 2D vector drawing tool. It carries **semantics** — nodes, edges, roles, containers, annotations — and it does **not** carry geometry, coordinates, materials, structural properties or 3D. The path is therefore:

`Visio → ontology → (optional) BIM → iTwin → React`

not `Visio → BIM`. Selling the second is an overclaim that will be exposed at the first element-identity reconciliation.

| Stage | Source | Operation | Fidelity gate |
| --- | --- | --- | --- |
| **S0** | `.vsdx` | Parse shapes, shape data, connectors, containers, pages | Shape inventory reconciles to page count |
| **S1** | Graph | Bind shape→class, connector→relation, container→composition | SHACL conformance: zero violations |
| **S2** | Ontology | Map domain classes to IFC/iModel classes at type level | Mapping review sign-off |
| **S3** | BIM / iModel | Author or reference geometry; link semantic elements to geometric elements | Element-identity reconciliation report |
| **S4** | iTwin | Publish iModel + reality data + graph; serve via iTwin.js | Viewer loads; entity↔element navigation works in both directions |
| **S5** | React | Twin UI components with policy-aware panels | Policy gate demonstrably blocks an unauthorised action |

| Visio construct | Ontology | BIM / iModel | React / iTwin |
| --- | --- | --- | --- |
| Shape + Shape Data | Class instance + property assertions | IfcElement (type level) | Object card |
| Connector | Object property / link | IfcRel* relationship | Link traversal |
| Container / page | Composition / zone | IfcSpatialStructureElement | Tree node |
| Swimlane | Role / actor assignment | IfcActor / IfcGroup | RACI panel |
| Annotation | Note, PROV-O attributed | IfcAnnotation (only if geometry exists) | Tooltip |

**Hard rule:** a Visio import may **create or bind semantics**; it may **never create or overwrite geometry**.

**Commercial note.** This is the adoption wedge. The buyer starts with what they already own, proves the semantic layer and the policy binding, and only then funds BIM. Staged, low-capital, and consistent with the portfolio's $0 constraint — which is exactly why it belongs in the RFI rather than in a footnote.

### 4.6.3 Reference assets: what the four internal documents actually prove

Four internal documents were reviewed on 2026-12-03. They move the evidence position — but not as far as a vendor deck would claim.

| Artefact | What it is | What it proves | Level |
| --- | --- | --- | --- |
| **Digital Twin L0 — Layout & Asset Register** (G-Pixel) | 22 assets — 5 zones, 5 stations, 6 sensors, 6 infrastructure items — in machine-readable YAML with `gpg-amsterdam::` external IDs | An asset register can be an extractable schema with stable IDs and explicit metadata contracts | `E2` (method) |
| **Digital Twin L1 — Topology & Relationships** | 5 relationship predicates, YAML, orphan check back to L0 | Topology can be a separately validated layer, not a drawing | `E2` |
| **Digital Twin L2 — Telemetry & State Mapping** | 10 canonical state keys, sensor→asset mapping, units, sampling intervals, warn/critical thresholds | Telemetry can be normalised to a named vocabulary with units and thresholds | `E2` |
| **IoT & Sensor Register / Data Architecture Plan** | Kafka/MQTT/OPC UA ingestion, 1–1000 Hz, InfluxDB/MongoDB/Neo4j/PostgreSQL, iTwin.js/Three.js, ISO 55000 / IEC 62443 | An IoT→twin data path has been architected end to end with named stores and protocols | `E1` |
| **ADPA platform** | Node/TS, Next.js/React, OPA, PostgreSQL, Bull/Redis, Socket.io, JWT; planned `digital_twin_*` tables | Policy-as-code and a twin data model exist as a **design** inside a real platform | `E1` |

**The reusable pattern, in one sentence:** every asset carries a stable external ID; relationships are a separate validated graph; telemetry is a small vocabulary of named state keys with units, sampling intervals and thresholds. Concretely:

- **Identity:** `<project>::<type>-<id>` — e.g. `gpg-amsterdam::sensor-ENV-01`. Types: `zone`, `station`, `sensor`, `infrastructure`.
- **Relationship vocabulary:** `contains`, `belongs_to`, `served_by`, `adjacent_to`, `connected_to`.
- **State-key vocabulary (10):** `temperature_c`, `humidity_percent`, `occupancy_count`, `foot_traffic`, `door_events`, `interaction_intensity`, `thermal_stress_level`, `lighting_lux_target`, `helpful_assistant_pings`, `energy_consumption_kwh`.
- **Telemetry contract per sensor:** `sensor_external_id`, `target_asset_external_id`, `measures`, `state_key`, `unit`, `sampling_seconds`, `thresholds{warn,critical}`.
- **Gate:** a CI check that the register extracts into Azure Digital Twins and Bentley iTwin **without manual intervention**.

**The Visio entry is not hypothetical.** ADPA's Technical Architecture Baseline already holds five `.vsdx` diagrams — system context, container, component, deployment, data flow. That is a real starting corpus for §4.6.2: the diagrams exist, the platform exists, and the binding step is the work.

**Reuse constraint (binding).** All four documents are marked **Confidential**. The G-Pixel design names a third party, and its KPIs — 20% HVAC reduction, 15% dwell, 50% faster resolution — are **projections, not measured results**. The *pattern* may be reused; the *project* may not be named, shown or cited as a reference. External material uses an anonymised description only: "a retail Living-Lab reference design". Anything beyond that needs written consent.

### 4.6.4 Conformance findings on the reference dataset

The reference dataset was checked by hand against the rules this RFI would impose. It fails six of them. This is the most useful part of the note: it demonstrates the audit on our own material, and it shows a buyer exactly what a conformance gate catches.

| # | Finding | Where | Control that catches it | Consequence if uncaught |
| --- | --- | --- | --- | --- |
| 1 | Three sensors referenced in L2 are absent from L0: `sensor-DOOR-01`, `sensor-GPU-01`, `sensor-ENERGY-01` | L2 → L0 | Referential integrity; SHACL `sh:class` plus a closed-world check | Telemetry lands on an asset that does not exist; the twin silently invents entities |
| 2 | Two L0 sensors are never mapped: `sensor-ENV-03` (air quality), `sensor-INTERACTION-01` | L0 → L2 | Coverage rule — every registered sensor has at least one state key | Paid-for sensors produce no state; the register overstates capability |
| 3 | `telemetry_key` and even sensor type disagree across layers: L0 defines ENV-02 as a **temperature** sensor (`°C`, `thermal_comfort`) while L2 maps it as **humidity** (`%`, `humidity_percent`); L0 uses `customer_traffic` where L2 uses `foot_traffic`; L0 assigns `thermal_stress_level` to ENV-01 while L2 assigns it to GPU-01 | L0 ↔ L2 | Single vocabulary; exactly one owner per key | Two names for one measure; dashboards split; automation fires on the wrong sensor |
| 4 | Two keys have `critical` **below** `warn` (`interaction_intensity` 5/2, `helpful_assistant_pings` 20/5); no key expresses a two-sided band | L2 | Typed thresholds with explicit direction, or a target band | An evaluator cannot tell "too high" from "too low"; alerts invert |
| 5 | A sensor has a single `location.zone` in L0 but serves multiple zones in L2 — ENV-01 is `pixel` in L0 and `nest-home` + `pixel` in L2 | L0 ↔ L2 | Cardinality declaration; SHACL `sh:maxCount` | Spatial queries under- or over-count; "which zone is hot?" has no single answer |
| 6 | The same containment is asserted twice in different shapes — L0 `key_assets` and L1 `contains` — and L1 declares both `contains` and `belongs_to` with no `owl:inverseOf` | L0 ↔ L1 | One direction per relation; inverse declared once | A reasoner sees independent facts; a delete in one layer leaves a contradiction in the other |

None of these is exotic. All six are the ordinary failure mode of a hand-maintained register, and all six are cheap to catch with a suite that runs in seconds. That is the pitch: *we found six defects in an afternoon in our own reference design; a programme with hundreds of assets and no gate has not counted its own.*

**What the reference design lacks by design — and what we add.**

| Missing today | What we add | Standard |
| --- | --- | --- |
| Keys are strings, not classes | Classes, properties, declared upper ontology | BFO / ISO 21838-2, SOSA/SSN, SAREF |
| Units are free text (`°C`, `LUX`, `kWh`) | Machine-readable quantities and conversion | QUDT |
| Validity is implicit | SHACL shapes as the acceptance gate | SHACL |
| IDs are vendor prefixes, not resolvable | IRI policy and resolution | — |
| No device attestation | Fingerprint + attestation before L2 admission | TPM/DICE, SPIFFE/SPIRE |
| No policy↔field trace | Traceability register, both directions | PROV-O |
| Mappings are assumed correct | Recorded, attributed mapping candidates with human approval | PROV-O |

That last table is the **service offering**, not a criticism of the reference work: each row is a control a buyer will need and cannot get from a twin platform vendor.

### 4.6.5 The gate, running

The six findings are no longer only a paragraph. A v0.1 checker now reproduces them from an anonymised fixture:

```text
11 error(s), 4 warning(s), 4 info -- NOT CONFORMANT
R1 3 error · R2 1 error · R3 6 error 1 warning · R4 1 error 1 warning 2 info · R5 2 warning · R6 2 info
```

- **Runs on:** Python 3 + PyYAML, no network, no licence, no cloud.
- **Passes a clean control** (`fixtures/clean-minimal.yaml`, exit 0) as well as failing the defective one (exit 1) — so it is a test, not a demo that is always red.
- **Location:** `docs/research/dt-profile-v0.1/` — `profile.yaml`, `check.py`, two fixtures, `README.md`.
- **Status:** `E2` for the *method*: a third party can run it and get the same verdicts. It is **not** `E2` for a fielded twin, and it is **not** conformance — see the rung discipline in §4.9.

Two deliberate properties make it useful in a meeting rather than embarrassing. First, it **refuses to guess**: where a threshold has no declared direction it reports *"ordering cannot be validated"* instead of inventing one — which is exactly the gap §4.9 describes, made concrete. Second, it is **small enough to be reviewed**: the whole interpretation is one file, so a rung-4 reviewer can correct the semantics rather than audit a black box.

The narrow, honest pitch that follows: *"This is a profile and a checker. It is not a product and it is not certification. It found eleven defects in a synthetic dataset built from a real design; the same classes exist in any hand-maintained register. Here is the run, here is the source, and here is the list of things it still cannot see."*

### 4.7 IoT discovery, identity and signatures

**Discovery:** passive network observation, mDNS/DNS-SD, SSDP, LwM2M, OPC UA GDS, MQTT Sparkplug birth certificates, ONVIF, BACnet/Modbus identification; W3C WoT Thing Description as the description contract.

**Signatures — two distinct meanings, both required to be addressed:**

1. **Fingerprints** (what the device *is*): protocol banners, certificate metadata, firmware/hardware identifiers, behavioural profile.
2. **Cryptographic attestation** (what the device *claims*, provably): TPM/DICE measurements, certificate chains, signed Thing Descriptions, workload identity (SPIFFE/SPIRE-class).

**Onboarding gate:** discovered → fingerprinted → attested → mapped to ontology → policy-bound → visible in the twin. No device reaches L2 without passing all six.

**Agentic speed requirement:** discovery-to-candidate in ≤ 30 s; candidate-to-policy-bound in ≤ 5 min with human approval; a device that cannot be attested is quarantined, never silently admitted.

**Reference IoT link (from the internal sensor register and data architecture plan).** The ingestion path this RFI assumes has already been specified concretely:

- **Protocols:** MQTT and OPC UA for sensors; OPC DA/HDA for SCADA; REST/SOAP for ERP and third-party systems; web forms for manual entry.
- **Rates and volume:** 1–1000 Hz from sensors, 1–10 Hz from SCADA; roughly 100 GB/day of sensor data, ~165 GB/day in total.
- **Stores:** InfluxDB (time series), MongoDB (documents and 3D model blobs), Neo4j (relationships), PostgreSQL (metadata and the asset registry).
- **Serving:** iTwin.js and Three.js for the 3D view; Power BI for KPIs.
- **Declared targets:** < 5 s ingestion latency, > 95% data accuracy, 99.9% availability, 500+ sensors.
- **Standards named:** ISO 55000, IEC 62443, GDPR.

Treat every number in that list as **design intent, not measurement**. They are the figures a respondent must *evidence* under §4.8, with method, environment and percentile — they are not figures we may quote as achievement.

### 4.8 Agentic performance envelopes (proposed, to be validated)

| Measure | Fixed infrastructure p95 | Tactical/edge p95 |
| --- | --- | --- |
| Sensor → twin state freshness | ≤ 250 ms | ≤ 2 s |
| Twin query → agent response | ≤ 500 ms | ≤ 1.5 s |
| Policy evaluation | ≤ 50 ms | ≤ 200 ms |
| Command → actuation acknowledgement | ≤ 1 s | ≤ 3 s |
| Ontology conformance suite runtime | ≤ 10 min | ≤ 10 min |
| Traceability lookup (policy ↔ artefact) | ≤ 2 s | ≤ 5 s |

Each figure must be reported with method, environment and percentile — not as a single best-case number.

### 4.9 Standards baseline

**Access matters as much as relevance.** Only part of this list can be read, implemented and cited clause-by-clause without buying a document or holding a release. That split is made explicit here, because an RFI that names a paywalled standard silently excludes every small supplier — and a conformance claim against a document we cannot legally read is exactly the kind of assertion §3.4 forbids.

**A — Open: free to read, implement and cite.**

| Standard | Access route |
| --- | --- |
| W3C WoT Thing Description | W3C Recommendation, royalty-free |
| W3C SSN/SOSA | W3C Recommendation |
| PROV-O | W3C Recommendation |
| SHACL | W3C Recommendation |
| Brick | Open source (GitHub) |
| QUDT | Open (qudt.org) |
| SAREF | ETSI, free download |
| ETSI NGSI-LD | ETSI, free download |
| oneM2M | Free download |
| DTDL | Microsoft, open specification |
| MISP | Open format and taxonomies |
| NAF v4 | NATO, unclassified, published |
| C3 Taxonomy (NC3T) | NATO, unclassified, published |

**B — Free artefact, paywalled normative document.**

| Standard | Free part | Paywalled part |
| --- | --- | --- |
| IFC 4.3 | Schema and docs from buildingSMART | ISO 16739-1:2024 |
| OPC UA | Online reference browser | IEC 62541 PDFs (sold / member-only) |
| O&M | OGC 10-004r3 | ISO 19156 |
| BFO | The ontology itself (BSD) | ISO/IEC 21838-2 |
| ISO 15926 | Part 4 reference data | Part 2 data model |

**C — Paywalled, no free equivalent:** ISO 23247 (all parts) · ISO/IEC 30173 · ISO/IEC 21838-1.

**D — Releasability-gated, not purchasable:** STANAG 4609 · FMN profiles. These require a sponsor's release before they may even be referenced in a response.

**Normative baseline (what we can actually enforce):** SHACL · SOSA/SSN · QUDT · Brick · PROV-O · WoT Thing Description. **Geometry bridge:** IFC 4.3 via buildingSMART. **Informative alignment only:** ISO 23247 and ISO/IEC 30173 — concepts paraphrased, never clause-quoted. **Named only after release:** STANAG 4609, FMN.

**Access is the first gate, not the only one.** Being able to read a standard is necessary and never sufficient. Three separate things are routinely conflated: *access* (may I read it), *comprehension* (do I understand what it intends), and *assessment authority* (may I judge another's implementation without bias or misreading). The first is a purchase; the second is study; the third is earned through supervised exposure and calibration, and is the only one that supports a conformance verdict. Reading to understand is exactly what should happen — it just doesn't get you to the third gate on its own.

**A graded ladder, so claims match rungs.**

| Rung | What it means | How it is evidenced | Claim it supports |
| --- | --- | --- | --- |
| 1 · Awareness | Knows the scope and can place the standard | Can say what it covers and does not cover | "relevant to" |
| 2 · Literacy | Has read it; can explain a clause and its intent in own words | Paraphrases a clause to a peer without notes | "aligned with" |
| 3 · Applied | Has implemented against it once, reviewed | A worked artefact, reviewed by a rung-4 reader | "implemented according to" |
| 4 · Assessor | Can judge another's implementation consistently | Two independent assessments agree; calibration record | "conformant / non-conformant" |
| 5 · Authority | Recognised standing | External appointment, certification body, panel | "certified" |

Most of this portfolio sits at **rung 2**, with fragments at 3. Nothing sits at 4, and pretending otherwise is precisely the failure the tier model exists to prevent. The rung a claim requires is set by the claim, not by ambition: "aligned with" is often enough and always cheaper than "conformant".

**Two ways to close the gap without years of exposure.**

1. **Executable conformance.** A SHACL shape converts an interpretation into a test. The interpretation still needs a rung-4 reviewer *once*; after that, the runtime verdict needs no interpretive authority at all. This is the real reason the gate in §4.4 is SHACL rather than a checklist — it moves the judgement to a single, reviewable artefact and out of the assessor's memory.
2. **Certified routes.** Where a standard owns a certification regime — buildingSMART for IFC, the OPC Foundation for OPC UA, oneM2M for its own profiles — we do not assess; we **prepare the client for the body that does**. "Certification preparation" is a legitimate offer at rung 2–3. "Certification" is not ours to sell.

**Standards with no testable regime** — ISO 23247 and ISO/IEC 30173 are frameworks, not specifications with pass/fail criteria — cannot be conformed to in any auditable sense. Cite them for orientation, never as a verdict.

This ordering is also a commercial filter. A baseline of SHACL and SOSA/SSN is answerable by any competent SME; a baseline of ISO 23247 is answerable only by suppliers who already bought the standard and claim to have mastered it. Since the point of the RFI is to widen the field, the open stack is the defensible choice — and the ISO references stay in the annex where they signal awareness without gating entry or inviting unverifiable claims.

### 4.10 Deliverables requested from respondents

1. Reference architecture at L0/L1/L2 with named products and open interfaces.
2. Ontology modules + SHACL shapes + mapping specification.
3. Conformance test suite and a sample report.
4. IoT discovery/attestation design, including the quarantine path.
5. Traceability register (policy ↔ artefact) with a worked example.
6. Measured latency evidence against §4.8.
7. Standards conformance statement, clause by clause.
8. Data-rights, export-control and classification position.
9. Indicative effort, cost and lead time; named team.
10. **Diagram-to-twin evidence:** a `.vsdx` sample migrated to ontology and published in a twin viewer, with the fidelity report and an explicit list of constructs that could not be carried.

### 4.11 Evaluation criteria

Semantic fidelity (30%) · conformance evidence (20%) · latency and scale (15%) · security and attestation (15%) · standards openness and exit (10%) · cost and delivery confidence (10%).

### 4.12 Security, classification and releasability

Default ceiling **NATO UNCLASSIFIED**. No classified data in any RFI exchange. Respondents state export-control classification and any national caveats. Releasability recorded per artefact. Any future classified phase requires a separate authority, facility arrangements and a data-handling plan — outside this RFI.

### 4.13 Timeline and submission

| Step | Date |
| --- | --- |
| RFI issued to shortlisted suppliers | 2027-01-15 (proposed) |
| Clarification window closes | 2027-01-29 |
| Responses due | 2027-02-19 |
| Supplier briefings | 2027-02-22 → 2027-03-06 |
| Consortium shortlist | 2027-03-13 |

---

## 5. Fit, risks and next steps

**Fit (revised 2026-12-03, second pass).** Stronger than the first assessment and weaker than the Director's summary — and both halves matter. What exists is a **reusable, machine-readable pattern** (identifiable assets, a separate relationship graph, a ten-key telemetry vocabulary) plus a platform that already carries OPA and a specified twin schema. What does not exist is a running twin: the readiness assessment records **0% implementation** as at 2026-01-23, and that must be re-checked before any bid uses the present tense.

That honesty is the asset, not the liability. §4.6.4 finds six conformance defects by hand in the reference dataset, and §4.6.5 makes the check **runnable**: a v0.1 profile and checker reproduce eleven defects from a synthetic fixture in under a second, and pass a clean control. A supplier who can find those in a customer's register — and then gate them in CI — is selling something a twin-platform vendor does not. **Prime ambition** remains *conditional*: defensible where the engagement is *policy-to-artefact* and the twin platform is subcontracted; not defensible where the buyer is purchasing geometry, simulation or sensing.

**Risks.**

| Risk | Impact | Mitigation |
| --- | --- | --- |
| L0/L1/L2 ambiguity leaks into external documents | High | Resolve before issue (open question 6.1) |
| Partner-name leakage | High | Consent record; comms protocol §2.5 |
| Twin platform lock-in (iTwin vs object-model vendor) | Medium | Export contract demanded at §4.4(8) |
| Latency claims become marketing | Medium | Method-and-percentile rule at §4.8 |
| Scope creep into classified work | High | Ceiling fixed at NU; separate authority required |
| Being seen as repackaged consulting | High | Lead with the §4.6.4 worked example before any bid; never claim a fielded twin |
| Client-confidential reference design reused externally | High | Anonymise G-Pixel; cite the pattern only; written consent for anything else |
| Reference-design defects read as our defects | Medium | Frame §4.6.4 as "found and gated by hand"; show the control, not the embarrassment |
| Over-claiming standards mastery | High | Rung discipline (§4.9); prepare-don't-certify; any "applied" claim needs a second reader |
| Checker mistaken for certification | Medium | README and §4.6.5 state rung 2–3, no SHACL, no verdict |
| "Visio to BIM" sold as geometry conversion | High | State the boundary in §4.6.2; sell semantic migration, not model authoring |

**Next steps.**

- [ ] Hold the meeting; record D1–D4.
- [ ] Re-verify ADPA twin implementation status — the readiness assessment is from 2026-01-23.
- [x] Build the gate as code — `dt-profile-v0.1` runs; reference fixture fails 11, control passes clean.
- [ ] Get the profile reviewed by a rung-4 reader (§6, Q9) before it is shown externally.
- [ ] Resolve the L0/L1/L2 reading and lock the glossary.
- [ ] Decide RFI-as-enquiry vs RFI-as-response.
- [ ] Only then consider a dedicated Spark and inventory row.

---

## 6. Open questions for the Director

1. **ADPA evidence level — now partly answered.** The platform and schema are `E1`; the L0/L1/L2 schema pattern is `E2`; a fielded twin is `E0`. The readiness assessment (2026-01-23) records 0% implementation — confirm today's position. Until then, external text says "designed and specified", never "operational".
2. **"Signatures"** — device fingerprints, cryptographic attestation, or both? Currently both, with an onboarding gate.
3. **RFI direction** — do we *issue* this to suppliers, or *answer* a NATO/national call with it?
4. **Prime ambition** — is `PR` ever realistic, or is this permanently `CO`/`AS`?
5. **Promotion** — create an `OP-ITG-*` Spark now, or keep this as research until D1–D4 are decided?
6. **Visio scope** — which diagram families are actually in scope (process/swimlane, logical topology, rack/floor plan), and is "Visio" shorthand for any `.vsdx`-class source? ADPA's five architecture diagrams (§4.6.3) are the obvious first corpus.
7. **Reference-design reuse** — confirm the G-Pixel pattern may be reused anonymously (no client name, no KPI figures), and whether any part of the IoT/sensor register may be shown to a supplier under NDA.
8. **Productise the gate? — started, not decided.** `docs/research/dt-profile-v0.1/` now holds a working profile and checker (`E2` for the method). Decide whether to (a) keep it internal as a demo aid, (b) widen it to SHACL shapes and QUDT units, or (c) show it to a partner under NDA. It requires a rung-4 review before (c).
9. **Who is our rung-4 reader?** — §4.9 says assessment authority is earned through supervised exposure, not by buying the PDF. Name the reviewer, mentor or certification body we would use to calibrate any "applied according to" claim. Without a named second reader, the honest ceiling is rung 2, and the offer must be worded that way.
