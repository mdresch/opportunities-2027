export interface AssessmentQuestion {
  id: string;
  pillarId: number;
  prompt: string;
  evidenceHint: string;
}

export interface AssessmentPillar {
  id: number;
  shortName: string;
  title: string;
  auditCritical: boolean;
  weight: number;
  questions: AssessmentQuestion[];
}

export interface RedFlagItem {
  id: string;
  title: string;
  detail: string;
  exposureArea: string;
  pillarId: number;
}

export interface MaturityLevelInfo {
  level: 1 | 2 | 3 | 4 | 5;
  label: string;
  shortLabel: string;
  description: string;
}

export type RedFlagAnswer = 'yes' | 'unsure' | 'no';
export type AssessmentMode = 'triage' | 'full';

export const SEAT_BANDS = [
  'Under 250 seats',
  '250–1,000 seats',
  '1,000–2,500 seats',
  '2,500–10,000 seats',
  '10,000+ seats',
] as const;

export const AGENT_PLATFORMS = [
  'Microsoft 365 Copilot / Copilot Studio',
  'Power Platform / Power Automate',
  'Azure AI Foundry / OpenAI API',
  'Salesforce Agentforce / ServiceNow',
  'AWS Bedrock / Google Vertex AI',
  'Custom / n8n / MCP Agents',
] as const;

export const MATURITY_RUBRIC: MaturityLevelInfo[] = [
  {
    level: 1,
    label: 'Ad Hoc / Shadow',
    shortLabel: 'Ad Hoc',
    description:
      'No formal visibility, policy, or technical control; agents run on personal accounts or unmanaged API keys.',
  },
  {
    level: 2,
    label: 'Emerging / Informal',
    shortLabel: 'Emerging',
    description:
      'Partial spreadsheets or local team rules exist; inconsistent enforcement; high audit and breach exposure.',
  },
  {
    level: 3,
    label: 'Defined / Standardized',
    shortLabel: 'Defined',
    description:
      'Documented enterprise policy, named human sponsors, and baseline Entra/IAM controls applied to primary platforms.',
  },
  {
    level: 4,
    label: 'Managed / Measured',
    shortLabel: 'Managed',
    description:
      'Automated discovery, least-privilege NHIs, FinOps ceilings, and centralized SIEM / Agent 365 telemetry with periodic reviews.',
  },
  {
    level: 5,
    label: 'Optimized / Auditable',
    shortLabel: 'Optimized',
    description:
      'Continuous control monitoring, tamper-evident audit trails, tested kill switches, and board-ready EU AI Act / ISO 42001 assurance.',
  },
];

export const TOP_10_RED_FLAGS: RedFlagItem[] = [
  {
    id: 'RF-01',
    title: 'Shared human accounts or static API keys',
    detail:
      'One or more production agents authenticate via an employee account or long-lived static API key instead of a dedicated Non-Human Identity.',
    exposureArea: 'Entra Agent ID / IAM',
    pillarId: 3,
  },
  {
    id: 'RF-02',
    title: 'Unchecked write access to ERP, banking, or payroll',
    detail:
      'Agents can create, modify, or trigger financial, payroll, or procurement transactions without Segregation of Duties (SoD) or human approval gates.',
    exposureArea: 'SOX 404 / ISA 265 SoD',
    pillarId: 4,
  },
  {
    id: 'RF-03',
    title: 'Orphaned or "zombie" agents without a Human Sponsor',
    detail:
      'Active copilots or automations have no recorded business owner, or remain active after their creator changed roles or left.',
    exposureArea: 'Accountability & IAM',
    pillarId: 2,
  },
  {
    id: 'RF-04',
    title: 'Uncapped token spend with no FinOps loop breaker',
    detail:
      'Consumption-based LLM or agent workflows run without hard monthly budget ceilings or automated rate limits to stop runaway loops.',
    exposureArea: 'Agent FinOps',
    pillarId: 7,
  },
  {
    id: 'RF-05',
    title: 'RAG grounding on unlabeled SharePoint or Confluence folders',
    detail:
      'Agents retrieve internal documents from broadly shared repositories exposing HR, M&A, legal, or executive PII.',
    exposureArea: 'Oversharing / DLP',
    pillarId: 8,
  },
  {
    id: 'RF-06',
    title: 'Unvetted third-party MCP servers or external AI APIs',
    detail:
      'Agents connect to external Model Context Protocol (MCP) servers or SaaS endpoints without an allowlist, DLP, or zero-data-retention DPA.',
    exposureArea: 'Supply Chain & Privacy',
    pillarId: 4,
  },
  {
    id: 'RF-07',
    title: 'No centralized logging of prompts, tool calls, or outputs',
    detail:
      'Agent actions are not captured in SIEM / Agent 365 / WORM storage, making decisions non-reconstructible for auditors or regulators.',
    exposureArea: 'EU AI Act Art. 12 / Audit',
    pillarId: 6,
  },
  {
    id: 'RF-08',
    title: 'No tested sub-5-minute agent kill switch',
    detail:
      'Security or IT teams cannot provably revoke a compromised agent’s identity and terminate active sessions within five minutes.',
    exposureArea: 'Incident Containment',
    pillarId: 3,
  },
  {
    id: 'RF-09',
    title: 'High-risk agents lacking EU AI Act / GDPR Art. 22 impact review',
    detail:
      'Agents influencing HR, credit, customer eligibility, or compliance operate without documented Annex III / DPIA / FRIA assessments.',
    exposureArea: 'EU AI Act Annex III',
    pillarId: 8,
  },
  {
    id: 'RF-10',
    title: 'Direct production edits to prompts or models without change control',
    detail:
      'System prompts, tool schemas, or LLM versions are modified live in production with no Git versioning or segregated approval trail.',
    exposureArea: 'Change Management',
    pillarId: 5,
  },
];

export const ASSESSMENT_PILLARS: AssessmentPillar[] = [
  {
    id: 1,
    shortName: 'Inventory',
    title: 'Pillar 1 — Agent Inventory & Discovery',
    auditCritical: true,
    weight: 1.25,
    questions: [
      {
        id: '1.1',
        pillarId: 1,
        prompt:
          'Is there a single, authoritative registry of all active AI agents across M365 Copilot Studio, Power Platform, cloud AI, SaaS, and custom stacks?',
        evidenceHint: 'Exported Agent Inventory Register / Agent 365 registry',
      },
      {
        id: '1.2',
        pillarId: 1,
        prompt:
          'How are unmanaged ("shadow") agents and citizen-built copilots discovered automatically across tenants and developer environments?',
        evidenceHint: 'Discovery scan logs / Defender / CASB / Agent 365 telemetry',
      },
      {
        id: '1.3',
        pillarId: 1,
        prompt:
          'Does every registered agent carry a formal risk classification (Low / Medium / High / EU AI Act Annex III) tied to data sensitivity and autonomy?',
        evidenceHint: 'Risk-tier rubric & tagged inventory export',
      },
      {
        id: '1.4',
        pillarId: 1,
        prompt:
          'Are third-party vendor-embedded AI agents (SaaS copilots, external MCP servers) tracked alongside internally built agents?',
        evidenceHint: 'Vendor/SaaS AI inventory + DPA/RoI mapping',
      },
      {
        id: '1.5',
        pillarId: 1,
        prompt:
          'How frequently is the agent inventory reconciled against active cloud/tenant credentials to detect orphaned or "zombie" agents?',
        evidenceHint: 'Quarterly reconciliation log & variance closure record',
      },
    ],
  },
  {
    id: 2,
    shortName: 'Owners',
    title: 'Pillar 2 — Agent Owners & Human Accountability',
    auditCritical: false,
    weight: 1.0,
    questions: [
      {
        id: '2.1',
        pillarId: 2,
        prompt:
          'Does every production and pilot agent have a named Human Sponsor (business owner) and technical custodian recorded in the directory?',
        evidenceHint: 'Entra Agent ID sponsor attribute / ownership register',
      },
      {
        id: '2.2',
        pillarId: 2,
        prompt:
          'What happens automatically when an agent’s Human Sponsor changes roles or leaves the organization (Mover/Leaver trigger)?',
        evidenceHint: 'HRIS → IAM transfer/suspension workflow log',
      },
      {
        id: '2.3',
        pillarId: 2,
        prompt:
          'Is there an explicit Human-in-the-Loop (HITL) escalation matrix defining which actions an agent may execute autonomously vs. requiring sign-off?',
        evidenceHint: 'Signed Decision Authority Matrix / approval thresholds',
      },
      {
        id: '2.4',
        pillarId: 2,
        prompt:
          'Is executive accountability (CIO / CISO / CAIO / Risk Committee) formally chartered for approving high-risk agent deployments?',
        evidenceHint: 'Governance charter / ARB meeting minutes',
      },
      {
        id: '2.5',
        pillarId: 2,
        prompt:
          'Can an incident responder identify and reach the responsible human owner for any anomalous agent within 15 minutes?',
        evidenceHint: 'Escalation runbook + on-call contact test',
      },
    ],
  },
  {
    id: 3,
    shortName: 'Identity',
    title: 'Pillar 3 — Agent Identity & Non-Human Access (Entra Agent ID / NHI)',
    auditCritical: true,
    weight: 1.25,
    questions: [
      {
        id: '3.1',
        pillarId: 3,
        prompt:
          'Do agents authenticate using dedicated Non-Human Identities (Entra Agent ID / workload identity federation) rather than shared accounts or static keys?',
        evidenceHint: 'Entra / IAM credential audit export',
      },
      {
        id: '3.2',
        pillarId: 3,
        prompt:
          'Are Agent Identity Blueprints (or equivalent IAM policy templates) used to enforce consistent baseline security across agent fleets?',
        evidenceHint: 'Blueprint / IaC policy definitions',
      },
      {
        id: '3.3',
        pillarId: 3,
        prompt:
          'Are Conditional Access policies (location, risk score, token lifetime, workload posture) enforced specifically for agent identities?',
        evidenceHint: 'Conditional Access policy export',
      },
      {
        id: '3.4',
        pillarId: 3,
        prompt:
          'Are agent tokens short-lived (JIT / OAuth 2.0 scoped) with automated secret rotation and zero hardcoded keys in prompts or repositories?',
        evidenceHint: 'Token TTL settings + secret-scanning report',
      },
      {
        id: '3.5',
        pillarId: 3,
        prompt:
          'Does a tested, sub-5-minute "kill switch" exist to revoke an agent’s identity and terminate active sessions immediately upon anomaly detection?',
        evidenceHint: 'Revocation runbook + last tabletop/drill timestamp',
      },
    ],
  },
  {
    id: 4,
    shortName: 'Tools & SoD',
    title: 'Pillar 4 — Tool, API Permissions & Segregation of Duties (SoD)',
    auditCritical: true,
    weight: 1.25,
    questions: [
      {
        id: '4.1',
        pillarId: 4,
        prompt:
          'Are agent tool/API permissions strictly partitioned between Read-Only and Write / Transactional scopes across ERP, CRM, HRIS, banking, and email?',
        evidenceHint: 'API permission matrix & OAuth scope review',
      },
      {
        id: '4.2',
        pillarId: 4,
        prompt:
          'Are Segregation of Duties (SoD) rules enforced for financial, payroll, and procurement agents (cannot both create and approve/post)?',
        evidenceHint: 'SoD conflict matrix & compensating control log',
      },
      {
        id: '4.3',
        pillarId: 4,
        prompt:
          'Are external MCP (Model Context Protocol) servers and Agent-to-Agent (A2A) tool calls restricted to an approved allowlist with signed schemas?',
        evidenceHint: 'MCP/A2A allowlist & gateway policy',
      },
      {
        id: '4.4',
        pillarId: 4,
        prompt:
          'Are untrusted code-execution or file-processing agents isolated in hardened sandboxes (hardware Type-1 VM / ephemeral container) rather than shared hosts?',
        evidenceHint: 'Runtime isolation architecture diagram & config',
      },
      {
        id: '4.5',
        pillarId: 4,
        prompt:
          'Are periodic User & Agent Access Reviews (UARs) executed and evidenced for external audit (SOX 404 / ISA 265 ITGC)?',
        evidenceHint: 'Signed quarterly access-review evidence packs',
      },
    ],
  },
  {
    id: 5,
    shortName: 'Lifecycle',
    title: 'Pillar 5 — Lifecycle & "Disposable App" Control',
    auditCritical: false,
    weight: 1.0,
    questions: [
      {
        id: '5.1',
        pillarId: 5,
        prompt:
          'Is there a formal Dev → Test → Prod promotion gate testing prompt injection, hallucination bounds, and tool-call safety before release?',
        evidenceHint: 'Promotion checklist & pre-prod test evidence',
      },
      {
        id: '5.2',
        pillarId: 5,
        prompt:
          'Are model versions, system prompts, and tool definitions under version control with segregated change approval to prevent silent drift?',
        evidenceHint: 'Git/CI change logs + CAB/ARB approval trail',
      },
      {
        id: '5.3',
        pillarId: 5,
        prompt:
          'Do pilot and citizen-built "disposable" agents have mandatory Time-to-Live (TTL) expiration dates forcing renewal or automatic decommissioning?',
        evidenceHint: 'Lifecycle expiry policy & archival logs',
      },
      {
        id: '5.4',
        pillarId: 5,
        prompt:
          'Is there a clean Decommissioning Protocol revoking credentials, archiving logs per statutory retention, and purging stale RAG indexes?',
        evidenceHint: 'Decommissioning SOP + sample closure ticket',
      },
      {
        id: '5.5',
        pillarId: 5,
        prompt:
          'How are third-party foundation-model updates (e.g., deprecated LLM snapshots) regression-tested before impacting production workflows?',
        evidenceHint: 'Model-pinning policy & regression suite results',
      },
    ],
  },
  {
    id: 6,
    shortName: 'Observability',
    title: 'Pillar 6 — Agent Observability & Immutable Audit Trail',
    auditCritical: true,
    weight: 1.25,
    questions: [
      {
        id: '6.1',
        pillarId: 6,
        prompt:
          'Are agent prompts, retrieved context references, tool/API invocations, outputs, and human overrides logged centrally (Agent 365 / Sentinel / SIEM)?',
        evidenceHint: 'SIEM / Agent 365 log schema & sample event',
      },
      {
        id: '6.2',
        pillarId: 6,
        prompt:
          'Do high-impact agent logs capture the 5 minimum audit fields (timestamp/ID, pinned model & policy hash, input lineage, output, human override)?',
        evidenceHint: 'Audit log field verification against EU AI Act Art. 12',
      },
      {
        id: '6.3',
        pillarId: 6,
        prompt:
          'Are audit logs stored in tamper-evident / WORM (Write-Once-Read-Many) storage aligned with statutory retention (6–10 years)?',
        evidenceHint: 'WORM/immutability config + retention schedule',
      },
      {
        id: '6.4',
        pillarId: 6,
        prompt:
          'Are real-time anomaly alerts configured for prompt injection, abnormal tool-call spikes, mass data exfiltration, or privilege escalation?',
        evidenceHint: 'SOC/SIEM alert rules + sample incident ticket',
      },
      {
        id: '6.5',
        pillarId: 6,
        prompt:
          'Can the organization reconstruct a complete decision provenance chain for an external auditor or regulator within 24–48 hours?',
        evidenceHint: 'Mock audit-retrieval drill timing & evidence',
      },
    ],
  },
  {
    id: 7,
    shortName: 'FinOps',
    title: 'Pillar 7 — Agent FinOps, Token Metering & Throttling',
    auditCritical: false,
    weight: 1.0,
    questions: [
      {
        id: '7.1',
        pillarId: 7,
        prompt:
          'Are token, API, and compute costs attributed to specific cost centers, business units, and individual agent IDs (chargeback / showback)?',
        evidenceHint: 'FinOps tagging schema & monthly cost report',
      },
      {
        id: '7.2',
        pillarId: 7,
        prompt:
          'Are hard rate limits, loop breakers, and monthly spending ceilings enforced technically to prevent runaway recursive agent loops?',
        evidenceHint: 'Gateway throttling / budget cap configuration',
      },
      {
        id: '7.3',
        pillarId: 7,
        prompt:
          'Does every production agent track a defined ROI / business-value metric (hours saved, cycle-time delta, error reduction) against run cost?',
        evidenceHint: 'Agent business-case & quarterly ROI review',
      },
      {
        id: '7.4',
        pillarId: 7,
        prompt:
          'Are LLM routing policies optimized (routing routine tasks to smaller models and reserving frontier models for high-complexity reasoning)?',
        evidenceHint: 'Model-routing policy & cost-per-task benchmark',
      },
      {
        id: '7.5',
        pillarId: 7,
        prompt:
          'Are consumption-based AI vendor contracts reconciled monthly against internal metering logs for ASC 606 / IFRS 15 / accrual accuracy?',
        evidenceHint: 'Monthly FinOps-to-GL reconciliation sign-off',
      },
    ],
  },
  {
    id: 8,
    shortName: 'Sovereign',
    title: 'Pillar 8 — Sovereign, Privacy & Regulatory Guardrails',
    auditCritical: false,
    weight: 1.0,
    questions: [
      {
        id: '8.1',
        pillarId: 8,
        prompt:
          'Are Data Loss Prevention (DLP) and sensitivity labels (e.g., Microsoft Purview) enforced on agent inputs, grounding data, and external API calls?',
        evidenceHint: 'Purview / DLP policy export & test block log',
      },
      {
        id: '8.2',
        pillarId: 8,
        prompt:
          'Are zero-data-retention (ZDR) and no-training contractual clauses verified across all LLM and agent API providers?',
        evidenceHint: 'Signed enterprise DPA / AI addendum registry',
      },
      {
        id: '8.3',
        pillarId: 8,
        prompt:
          'Are regional data-residency and cross-border transfer boundaries (GDPR Chapter V, sovereign cloud) enforced per agent workload?',
        evidenceHint: 'Data-flow map & region-pinning configuration',
      },
      {
        id: '8.4',
        pillarId: 8,
        prompt:
          'Are high-risk agents mapped to EU AI Act Annex III (Dec 2, 2027), GDPR Art. 22, and DORA/NIS2 obligations with documented AI Impact Assessments?',
        evidenceHint: 'Completed DPIA / FRIA / Annex III mapping',
      },
      {
        id: '8.5',
        pillarId: 8,
        prompt:
          'Are statutory record-retention requirements (7–10 yr tax/audit) cleanly decoupled from GDPR erasure obligations (pseudonymized/split-clock)?',
        evidenceHint: 'Split-clock retention & erasure SOP',
      },
    ],
  },
];

export interface PillarScoreSummary {
  pillarId: number;
  shortName: string;
  title: string;
  auditCritical: boolean;
  weight: number;
  answeredCount: number;
  totalQuestions: number;
  average: number | null;
}

export interface AgentGovernanceResult {
  mode: AssessmentMode;
  hasDiagnosticInput: boolean;
  triageAnsweredCount: number;
  answeredQuestions: number;
  totalQuestions: number;
  weightedIndex: number;
  estimatedFromTriageOnly: boolean;
  maturity: MaturityLevelInfo;
  exposureLabel: 'Critical Exposure' | 'Elevated Exposure' | 'Developing Baseline' | 'Audit-Ready Foundation';
  confirmedRedFlags: RedFlagItem[];
  unsureRedFlags: RedFlagItem[];
  controlledRedFlagsCount: number;
  pillarScores: PillarScoreSummary[];
  lowestPillars: PillarScoreSummary[];
  recommendedTier: {
    code: 'Tier 1 Triage' | 'Tier 2 Full Assessment' | 'MIP Retainer';
    title: string;
    duration: string;
    investmentRange: string;
    rationale: string;
    serviceLabel: string;
  };
}

export function getMaturityForScore(score: number): MaturityLevelInfo {
  if (score < 1.75) return MATURITY_RUBRIC[0];
  if (score < 2.65) return MATURITY_RUBRIC[1];
  if (score < 3.55) return MATURITY_RUBRIC[2];
  if (score < 4.35) return MATURITY_RUBRIC[3];
  return MATURITY_RUBRIC[4];
}

export function calculateAgentGovernanceScore(
  mode: AssessmentMode,
  redFlagAnswers: Record<string, RedFlagAnswer>,
  questionScores: Record<string, number>
): AgentGovernanceResult {
  const confirmedRedFlags = TOP_10_RED_FLAGS.filter((rf) => redFlagAnswers[rf.id] === 'yes');
  const unsureRedFlags = TOP_10_RED_FLAGS.filter((rf) => redFlagAnswers[rf.id] === 'unsure');
  const controlledRedFlagsCount = TOP_10_RED_FLAGS.filter((rf) => redFlagAnswers[rf.id] === 'no').length;

  const pillarScores: PillarScoreSummary[] = ASSESSMENT_PILLARS.map((pillar) => {
    const answeredVals = pillar.questions
      .map((q) => questionScores[q.id])
      .filter((v): v is number => typeof v === 'number' && v >= 1 && v <= 5);
    const avg =
      answeredVals.length > 0
        ? answeredVals.reduce((acc, v) => acc + v, 0) / answeredVals.length
        : null;
    return {
      pillarId: pillar.id,
      shortName: pillar.shortName,
      title: pillar.title,
      auditCritical: pillar.auditCritical,
      weight: pillar.weight,
      answeredCount: answeredVals.length,
      totalQuestions: pillar.questions.length,
      average: avg !== null ? Number(avg.toFixed(2)) : null,
    };
  });

  const answeredQuestions = pillarScores.reduce((acc, p) => acc + p.answeredCount, 0);
  const totalQuestions = ASSESSMENT_PILLARS.reduce((acc, p) => acc + p.questions.length, 0);
  const triageAnsweredCount =
    confirmedRedFlags.length + unsureRedFlags.length + controlledRedFlagsCount;
  const hasDiagnosticInput = triageAnsweredCount > 0 || answeredQuestions > 0;

  let weightedIndex: number;
  let estimatedFromTriageOnly = false;

  const scoredPillars = pillarScores.filter((p) => p.average !== null);
  if (!hasDiagnosticInput) {
    weightedIndex = 0;
    estimatedFromTriageOnly = mode === 'triage';
  } else if (scoredPillars.length > 0) {
    const weightedSum = scoredPillars.reduce((acc, p) => acc + (p.average ?? 0) * p.weight, 0);
    const totalWeight = scoredPillars.reduce((acc, p) => acc + p.weight, 0);
    const pillarAvg = weightedSum / totalWeight;
    const redFlagPenalty = confirmedRedFlags.length * 0.22 + unsureRedFlags.length * 0.06;
    const redFlagCap =
      confirmedRedFlags.length >= 3 ? 2.45 : confirmedRedFlags.length >= 1 ? 3.4 : 5.0;
    weightedIndex = Number(
      Math.max(1.0, Math.min(redFlagCap, pillarAvg - redFlagPenalty)).toFixed(2)
    );
  } else {
    estimatedFromTriageOnly = true;
    const rawTriage =
      (controlledRedFlagsCount * 4.2 +
        unsureRedFlags.length * 2.6 +
        confirmedRedFlags.length * 1.2) /
      triageAnsweredCount;
    const triageCap =
      confirmedRedFlags.length >= 3 ? 2.15 : confirmedRedFlags.length >= 1 ? 2.95 : 4.35;
    weightedIndex = Number(
      Math.max(1.0, Math.min(triageCap, rawTriage - confirmedRedFlags.length * 0.15)).toFixed(2)
    );
  }

  const maturity = getMaturityForScore(hasDiagnosticInput ? weightedIndex : 1.0);

  let exposureLabel: AgentGovernanceResult['exposureLabel'];
  if (!hasDiagnosticInput) {
    exposureLabel = 'Developing Baseline';
  } else if (confirmedRedFlags.length >= 3 || weightedIndex < 2.2) {
    exposureLabel = 'Critical Exposure';
  } else if (confirmedRedFlags.length >= 1 || unsureRedFlags.length >= 4 || weightedIndex < 3.0) {
    exposureLabel = 'Elevated Exposure';
  } else if (weightedIndex < 3.9) {
    exposureLabel = 'Developing Baseline';
  } else {
    exposureLabel = 'Audit-Ready Foundation';
  }

  const lowestPillars = [...scoredPillars]
    .sort((a, b) => (a.average ?? 5) - (b.average ?? 5))
    .slice(0, 3);

  let recommendedTier: AgentGovernanceResult['recommendedTier'];
  if (!hasDiagnosticInput || confirmedRedFlags.length >= 2 || weightedIndex < 2.65) {
    recommendedTier = {
      code: 'Tier 1 Triage',
      title: 'Tier 1 — Agent Sprawl & Identity Triage (Phase 0)',
      duration: '2–3 weeks',
      investmentRange: '€2,500 – €5,000',
      rationale:
        'Fast containment sprint to inventory active agents, assign Human Sponsors, close P0 shared-credential / SoD / FinOps red flags, and establish an executive 90-day remediation roadmap without buying new software.',
      serviceLabel: 'Enterprise AI Agent Governance — Tier 1 Triage (€2,500–€5,000)',
    };
  } else if (weightedIndex < 3.85 || confirmedRedFlags.length === 1 || unsureRedFlags.length >= 2) {
    recommendedTier = {
      code: 'Tier 2 Full Assessment',
      title: 'Tier 2 — Full 8-Pillar Enterprise AI Agent Governance Assessment',
      duration: '6–10 weeks',
      investmentRange: '€6,000 – €18,000+',
      rationale:
        'Comprehensive 40-control evidence audit, 12-field Enterprise Agent Inventory Register, Entra Agent ID & Agent 365 target blueprint, and pre-assurance mapping for EU AI Act Annex III (Dec 2, 2027) and SOX/DORA ITGC.',
      serviceLabel: 'Enterprise AI Agent Governance — Tier 2 Full 8-Pillar Audit (€6,000–€18,000+)',
    };
  } else {
    recommendedTier = {
      code: 'MIP Retainer',
      title: 'Managed Intelligence Provider (MIP) — Continuous Agent Stewardship',
      duration: 'Monthly Retainer',
      investmentRange: '€2,500 – €12,000+ / mo',
      rationale:
        'Your baseline controls are strong. Sustain governance above your MSP and MSSP with monthly Agent Registry & FinOps drift checks, RAG quality audits, and quarterly board-ready regulatory packs.',
      serviceLabel: 'Managed Intelligence Provider (MIP) — Continuous Agent Governance',
    };
  }

  return {
    mode,
    hasDiagnosticInput,
    triageAnsweredCount,
    answeredQuestions,
    totalQuestions,
    weightedIndex,
    estimatedFromTriageOnly,
    maturity,
    exposureLabel,
    confirmedRedFlags,
    unsureRedFlags,
    controlledRedFlagsCount,
    pillarScores,
    lowestPillars,
    recommendedTier,
  };
}

export function formatAssessmentInquiryNotes(params: {
  result: AgentGovernanceResult;
  seatBand: string;
  platforms: string[];
  clientNotes: string;
}): string {
  const { result, seatBand, platforms, clientNotes } = params;
  const modeText =
    result.answeredQuestions > 0
      ? `Full 8-Pillar (${result.answeredQuestions}/${result.totalQuestions} controls)`
      : 'Quick P0 Red-Flag Triage (10/10)';
  const rfList =
    result.confirmedRedFlags.length > 0
      ? result.confirmedRedFlags.map((r) => r.id).join(', ')
      : 'None confirmed';
  const unsureList =
    result.unsureRedFlags.length > 0
      ? ` | Unverified: ${result.unsureRedFlags.map((r) => r.id).join(', ')}`
      : '';
  const pillarLine = result.pillarScores
    .filter((p) => p.average !== null)
    .map((p) => `P${p.pillarId} ${p.shortName} ${p.average?.toFixed(1)}${p.auditCritical ? '*' : ''}`)
    .join(' | ');

  const lines = [
    '[OP-ITG-013 SELF-ASSESSMENT]',
    `Mode: ${modeText}`,
    `Seat Band: ${seatBand}`,
    `Platforms: ${platforms.length > 0 ? platforms.join(', ') : 'Not specified'}`,
    `Governance Index: ${result.weightedIndex.toFixed(2)} / 5.00 (${result.maturity.label}${result.estimatedFromTriageOnly ? ' · Triage Estimate' : ''})`,
    `Exposure Posture: ${result.exposureLabel}`,
    `P0 Red Flags: ${result.confirmedRedFlags.length}/10 (${rfList})${unsureList}`,
    `Recommended Tier: ${result.recommendedTier.code} (${result.recommendedTier.investmentRange})`,
  ];

  if (pillarLine) {
    lines.push(`Pillar Scores: ${pillarLine}`);
  }
  if (clientNotes.trim()) {
    lines.push(`Client Context: ${clientNotes.trim()}`);
  }

  return lines.join('\n').slice(0, 2000);
}

export interface ParsedPortalAssessment {
  mode: string;
  seatBand: string;
  platforms: string;
  governanceIndex: string;
  exposurePosture: string;
  redFlags: string;
  recommendedTier: string;
  pillarScores?: string;
  clientContext?: string;
}

export function parseAssessmentInquiryNotes(notes: string): ParsedPortalAssessment | null {
  if (!notes.startsWith('[OP-ITG-013 SELF-ASSESSMENT]')) return null;
  const lines = notes.split('\n');
  const getVal = (prefix: string): string => {
    const found = lines.find((l) => l.startsWith(prefix));
    return found ? found.slice(prefix.length).trim() : '';
  };
  const contextIdx = lines.findIndex((l) => l.startsWith('Client Context:'));
  const clientContext =
    contextIdx >= 0
      ? [
          lines[contextIdx].slice('Client Context:'.length).trim(),
          ...lines.slice(contextIdx + 1),
        ]
          .filter(Boolean)
          .join('\n')
      : '';

  return {
    mode: getVal('Mode:'),
    seatBand: getVal('Seat Band:'),
    platforms: getVal('Platforms:'),
    governanceIndex: getVal('Governance Index:'),
    exposurePosture: getVal('Exposure Posture:'),
    redFlags: getVal('P0 Red Flags:'),
    recommendedTier: getVal('Recommended Tier:'),
    pillarScores: getVal('Pillar Scores:') || undefined,
    clientContext: clientContext || undefined,
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function ptc(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function wedge(cx: number, cy: number, r_in: number, r_out: number, a0: number, a1: number): string {
  const [p1x, p1y] = ptc(cx, cy, r_in, a0);
  const [p2x, p2y] = ptc(cx, cy, r_out, a0);
  const [p3x, p3y] = ptc(cx, cy, r_out, a1);
  const [p4x, p4y] = ptc(cx, cy, r_in, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${p1x.toFixed(2)} ${p1y.toFixed(2)} L ${p2x.toFixed(2)} ${p2y.toFixed(2)} A ${r_out} ${r_out} 0 ${large} 1 ${p3x.toFixed(2)} ${p3y.toFixed(2)} L ${p4x.toFixed(2)} ${p4y.toFixed(2)} A ${r_in} ${r_in} 0 ${large} 0 ${p1x.toFixed(2)} ${p1y.toFixed(2)} Z`;
}

const PILLAR_ANGLES: { id: number; a0: number; a1: number; isCrit: boolean }[] = [
  { id: 1, a0: 270, a1: 315, isCrit: true },
  { id: 2, a0: 315, a1: 360, isCrit: false },
  { id: 3, a0: 0, a1: 45, isCrit: true },
  { id: 4, a0: 45, a1: 90, isCrit: true },
  { id: 5, a0: 90, a1: 135, isCrit: false },
  { id: 6, a0: 135, a1: 180, isCrit: true },
  { id: 7, a0: 180, a1: 225, isCrit: false },
  { id: 8, a0: 225, a1: 270, isCrit: false },
];

export function build8PillarRadialWheelSvg(
  pillarScores: { pillarId: number; average: number | null; title: string; shortName: string; auditCritical: boolean }[],
  overallIndex: number,
  maturityLabel: string
): string {
  const cx = 250;
  const cy = 250;
  const r_hub = 68;
  const r_mid = 196;
  const r_out = 236;

  const scoreMap = new Map<number, number>();
  pillarScores.forEach((p) => {
    if (p.average !== null) scoreMap.set(p.pillarId, p.average);
  });

  const lines: string[] = [];
  lines.push(`<svg viewBox="0 0 500 500" class="radial-framework-svg" xmlns="http://www.w3.org/2000/svg">`);
  lines.push(`  <defs>`);
  lines.push(`    <radialGradient id="wheelHubGrad" cx="50%" cy="50%" r="50%">`);
  lines.push(`      <stop offset="0%" stop-color="#075d68" />`);
  lines.push(`      <stop offset="100%" stop-color="#0b1726" />`);
  lines.push(`    </radialGradient>`);
  lines.push(`    <filter id="wheelShadow" x="-10%" y="-10%" width="120%" height="120%">`);
  lines.push(`      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-opacity="0.3"/>`);
  lines.push(`    </filter>`);
  lines.push(`  </defs>`);

  // Outer ring boundary
  lines.push(`  <circle cx="${cx}" cy="${cy}" r="${r_out}" fill="#f2faf8" stroke="#dae3e9" stroke-width="1.2" />`);
  lines.push(`  <circle cx="${cx}" cy="${cy}" r="${r_mid}" fill="#ffffff" stroke="#dae3e9" stroke-width="1.2" />`);

  // Outer boundary 4 governing environmental conditions (clean 2-line centered badges)
  const envConditions = [
    { l1: 'Entra Agent ID', l2: 'Non-Human Identity', deg: 315 },
    { l1: 'Segregation of Duties', l2: 'Financial SoD Gates', deg: 45 },
    { l1: 'WORM Audit Trail', l2: 'Immutable Provenance', deg: 135 },
    { l1: 'FinOps Ceilings', l2: 'Loop Breakers & Budget', deg: 225 },
  ];
  envConditions.forEach(({ l1, l2, deg }) => {
    const [tx, ty] = ptc(cx, cy, 216, deg);
    lines.push(`  <text x="${tx.toFixed(1)}" y="${(ty - 4.5).toFixed(1)}" text-anchor="middle" font-family="'Inter', sans-serif">`);
    lines.push(`    <tspan x="${tx.toFixed(1)}" dy="0" font-size="8.0" font-weight="800" fill="#075d68">${escapeHtml(l1)}</tspan>`);
    lines.push(`    <tspan x="${tx.toFixed(1)}" dy="9.5" font-size="6.8" font-weight="600" fill="#316871">${escapeHtml(l2)}</tspan>`);
    lines.push(`  </text>`);
  });

  // Pillar metadata map for sector subtitle and labels
  const pillarMeta: Record<number, { name: string; sub: string }> = {
    1: { name: 'Inventory', sub: 'Discovery' },
    2: { name: 'Owners', sub: 'Accountability' },
    3: { name: 'Identity', sub: 'Entra Agent ID' },
    4: { name: 'Tools & SoD', sub: 'Permissions' },
    5: { name: 'Lifecycle', sub: 'Disposable Apps' },
    6: { name: 'Observability', sub: 'WORM Audit' },
    7: { name: 'FinOps', sub: 'Throttling' },
    8: { name: 'Sovereign', sub: 'EU AI Act' },
  };

  // 8 Pillars
  PILLAR_ANGLES.forEach(({ id, a0, a1, isCrit }) => {
    const score = scoreMap.get(id) ?? 2.5;
    let fill = '#0284c7';
    let bg = '#e1f2fd';
    let textScore = '#024e75';

    if (score >= 3.8) {
      fill = '#0c8b82';
      bg = '#e4f8f4';
      textScore = '#064e46';
    } else if (score >= 2.8) {
      fill = '#009698';
      bg = '#e1f5f6';
      textScore = '#004d4f';
    } else if (score < 2.0) {
      fill = '#b91c1c';
      bg = '#fef2f2';
      textScore = '#991b1b';
    }

    const d_wedge = wedge(cx, cy, r_hub, r_mid, a0, a1);
    lines.push(`  <path d="${d_wedge}" fill="${bg}" stroke="#ffffff" stroke-width="2.2" />`);

    const r_score = r_hub + (r_mid - r_hub) * (Math.min(5.0, Math.max(0.5, score)) / 5.0);
    const d_score = wedge(cx, cy, r_hub, r_score, a0, a1);
    lines.push(`  <path d="${d_score}" fill="${fill}" opacity="0.30" stroke="none" />`);

    const mid_a = (a0 + a1) / 2;
    const [tx, ty] = ptc(cx, cy, 142, mid_a);
    const critMark = isCrit ? '★' : '';
    const meta = pillarMeta[id] || { name: `Pillar ${id}`, sub: '' };

    lines.push(`  <!-- Pillar ${id} -->`);
    lines.push(`  <text x="${tx.toFixed(1)}" y="${(ty - 9).toFixed(1)}" text-anchor="middle" font-family="'Inter', sans-serif">`);
    lines.push(`    <tspan x="${tx.toFixed(1)}" dy="0" font-size="9.6" font-weight="900" fill="#10253f">P${id} · ${escapeHtml(meta.name)}${critMark}</tspan>`);
    lines.push(`    <tspan x="${tx.toFixed(1)}" dy="11.5" font-size="7.6" font-weight="600" fill="#40536b">${escapeHtml(meta.sub)}</tspan>`);
    lines.push(`    <tspan x="${tx.toFixed(1)}" dy="13.5" font-size="10.8" font-weight="900" fill="${textScore}">${score.toFixed(2)} / 5</tspan>`);
    lines.push(`  </text>`);
  });

  // Center Hub
  lines.push(`  <circle cx="${cx}" cy="${cy}" r="${r_hub}" fill="url(#wheelHubGrad)" stroke="#ffffff" stroke-width="3.5" filter="url(#wheelShadow)" />`);
  lines.push(`  <text x="${cx}" y="${cy - 18}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-size="12.5" font-weight="700" fill="#64d4c4">CBa Consult</text>`);
  lines.push(`  <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="'Inter', sans-serif" font-size="19" font-weight="900" fill="#ffffff">${overallIndex.toFixed(2)}</text>`);
  lines.push(`  <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-family="'Inter', sans-serif" font-size="7.5" font-weight="800" letter-spacing="1.2" fill="#cff4ee">/ 5.00 INDEX</text>`);
  lines.push(`  <text x="${cx}" y="${cy + 33}" text-anchor="middle" font-family="'Inter', sans-serif" font-size="7.2" font-weight="800" letter-spacing="0.6" fill="#a7f3d0">${escapeHtml(maturityLabel.toUpperCase())}</text>`);

  lines.push(`</svg>`);
  return lines.join('\n');
}

export function buildMiniPillarRadialSvg(pillarId: number, score: number, isAuditCritical: boolean): string {
  const cx = 22;
  const cy = 22;
  const r_hub = 8;
  const r_out = 20;

  const lines: string[] = [];
  lines.push(`<svg viewBox="0 0 44 44" width="40" height="40" class="mini-radial-svg" xmlns="http://www.w3.org/2000/svg">`);
  lines.push(`  <circle cx="${cx}" cy="${cy}" r="${r_out}" fill="#f2faf8" stroke="#dae3e9" stroke-width="0.8" />`);

  PILLAR_ANGLES.forEach(({ id, a0, a1 }) => {
    if (id === pillarId) {
      let fill = '#0284c7';
      if (score >= 3.8) fill = '#0c8b82';
      else if (score >= 2.8) fill = '#009698';
      else if (score < 2.0) fill = '#b91c1c';
      const w = wedge(cx, cy, r_hub, r_out, a0, a1);
      lines.push(`  <path d="${w}" fill="${fill}" stroke="#ffffff" stroke-width="0.8" />`);
    } else {
      const w = wedge(cx, cy, r_hub, r_out, a0, a1);
      lines.push(`  <path d="${w}" fill="#e8edf2" stroke="#ffffff" stroke-width="0.5" />`);
    }
  });

  lines.push(`  <circle cx="${cx}" cy="${cy}" r="${r_hub}" fill="#10253f" stroke="#ffffff" stroke-width="0.8" />`);
  lines.push(`  <text x="${cx}" y="${cy + 2.4}" text-anchor="middle" font-family="'Inter', sans-serif" font-size="6.2" font-weight="800" fill="#64d4c4">P${pillarId}</text>`);
  lines.push(`</svg>`);
  return lines.join('\n');
}

export function buildAgentGovernanceScorecardHtml(params: {
  organization: string;
  contactName: string;
  email?: string;
  role: string;
  seatBand: string;
  platforms: string[];
  mode?: AssessmentMode;
  targetWindow?: string;
  clientNotes?: string;
  result: AgentGovernanceResult;
  referenceId?: string;
}): string {
  const {
    organization,
    contactName,
    email = '',
    role,
    seatBand,
    platforms,
    mode = 'triage',
    targetWindow = 'Q2 2027',
    clientNotes = '',
    result,
    referenceId,
  } = params;

  const orgLabel = escapeHtml(organization.trim() || 'Executive Self-Assessment');
  const contactLabel = escapeHtml(contactName.trim() || 'Executive Sponsor');
  const emailLabel = escapeHtml(email.trim() || 'Direct Briefing Dispatch');
  const roleLabel = escapeHtml(role.trim() || 'CIO / CISO');
  const windowLabel = escapeHtml(targetWindow.trim() || 'Q2 2027');
  const notesLabel = escapeHtml(clientNotes.trim() || 'Standard Enterprise Digital Labor Governance Review');

  const dateStr = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const modeBadge =
    mode === 'full' || result.answeredQuestions > 10
      ? 'FULL 40-CONTROL BENCHMARK'
      : '5-MIN P0 RED-FLAG TRIAGE';

  const overallIndex = result.hasDiagnosticInput ? result.weightedIndex : 2.5;
  const maturityLabel = result.hasDiagnosticInput ? result.maturity.label : 'Emerging';
  const maturityLevel = result.hasDiagnosticInput ? result.maturity.level : 2;

  // Build the 8-pillar centerpiece radial SVG
  const radialWheelSvg = build8PillarRadialWheelSvg(result.pillarScores, overallIndex, maturityLabel);

  // Build pillar rows with mini-radial SVGs
  const pillarCardsHtml = result.pillarScores
    .map((p) => {
      const score = p.average !== null ? p.average : 2.5;
      const scoreText = p.average !== null ? `${p.average.toFixed(2)} / 5.00` : 'Not scored';
      const pct = p.average !== null ? Math.round((p.average / 5) * 100) : 50;
      const miniSvg = buildMiniPillarRadialSvg(p.pillarId, score, p.auditCritical);
      const barColor = score < 2.0 ? '#b91c1c' : score >= 3.8 ? '#0c8b82' : score >= 2.8 ? '#009698' : '#0284c7';
      const statusPill = score >= 4.0 ? 'MANAGED' : score >= 2.8 ? 'DEFINED' : score >= 2.0 ? 'EMERGING' : 'HIGH EXPOSURE';
      const pillClass = score < 2.0 ? 'pill-red' : score >= 3.8 ? 'pill-green' : 'pill-teal';

      return `
      <div class="pillar-card">
        <div class="pillar-card-left">
          ${miniSvg}
        </div>
        <div class="pillar-card-center">
          <div class="pillar-title-row">
            <span class="pillar-name">${escapeHtml(p.title)}</span>
            ${p.auditCritical ? '<span class="pill pill-gold">1.25× AUDIT-CRITICAL</span>' : ''}
            <span class="pill ${pillClass}">${statusPill}</span>
          </div>
          <div class="pillar-progress-track">
            <div class="pillar-progress-fill" style="width:${pct}%;background:${barColor}"></div>
          </div>
        </div>
        <div class="pillar-card-right">
          <span class="pillar-score-text">${scoreText}</span>
        </div>
      </div>`;
    })
    .join('');

  // Confirmed P0 red flags table
  const confirmedRows =
    result.confirmedRedFlags.length > 0
      ? result.confirmedRedFlags
          .map(
            (rf) =>
              `<tr>
                <td><b>${escapeHtml(rf.id)}</b></td>
                <td><b>${escapeHtml(rf.title)}</b><br><span class="small-desc">${escapeHtml(rf.detail)}</span></td>
                <td><span class="pill pill-red">P0 CONFIRMED</span><br><span class="small-desc">${escapeHtml(rf.exposureArea)}</span></td>
              </tr>`
          )
          .join('')
      : `<tr><td colspan="3" class="empty-state">No P0 critical red flags confirmed in self-assessment.</td></tr>`;

  // Unverified red flags (answered 'unsure')
  const unverifiedRows =
    result.unsureRedFlags.length > 0
      ? result.unsureRedFlags
          .map(
            (rf) =>
              `<tr>
                <td><b>${escapeHtml(rf.id)}</b></td>
                <td><b>${escapeHtml(rf.title)}</b><br><span class="small-desc">${escapeHtml(rf.detail)}</span></td>
                <td><span class="pill pill-orange">EVIDENCE REQUIRED</span><br><span class="small-desc">${escapeHtml(rf.exposureArea)}</span></td>
              </tr>`
          )
          .join('')
      : `<tr><td colspan="3" class="empty-state">All control items have documented verification status.</td></tr>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Enterprise AI Agent Governance Scorecard | CBa Consult</title>
<style>
  @page {
    size: A4;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  body {
    font-family: 'Inter', Arial, Helvetica, sans-serif;
    color: #17243a;
    background-color: #dbe4ea;
    -webkit-font-smoothing: antialiased;
    line-height: 1.5;
    font-size: 9pt;
  }
  .sheet {
    width: 210mm;
    min-height: 297mm;
    height: 297mm;
    margin: 0 auto;
    background: #ffffff;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    display: flex;
    flex-direction: column;
  }
  @media print {
    body { background: transparent; }
    .sheet { margin: 0; height: 297mm; min-height: 297mm; }
  }

  /* Theme D: Dark Cosmic Cover & Bookend */
  .sheet-dark {
    background: radial-gradient(circle at 85% 15%, #18385e 0%, #10253f 50%, #0b1726 100%);
    color: #ffffff;
    padding: 22mm 22mm 20mm;
    justify-content: space-between;
  }
  .orbital-rings {
    position: absolute;
    top: -140px;
    right: -140px;
    width: 600px;
    height: 600px;
    pointer-events: none;
  }
  .orbital-ring {
    position: absolute;
    border-radius: 50%;
    border: 1px solid rgba(100, 212, 196, 0.16);
  }
  .ring-1 { width: 340px; height: 340px; top: 130px; right: 130px; }
  .ring-2 { width: 480px; height: 480px; top: 60px; right: 60px; border-color: rgba(100, 212, 196, 0.22); }
  .ring-3 { width: 600px; height: 600px; top: 0; right: 0; border-color: rgba(100, 212, 196, 0.1); }

  .brand-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border: 1.5px solid #64d4c4;
    padding: 5px 12px;
    font-size: 9.5pt;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #ffffff;
  }
  .brand-badge span { color: #64d4c4; }

  .cover-header {
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .cover-eyebrow {
    font-size: 8pt;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    color: #64d4c4;
    font-weight: 700;
  }
  .cover-hero {
    z-index: 2;
    margin-top: auto;
    margin-bottom: 22mm;
  }
  .cover-title {
    font-family: 'Newsreader', Georgia, serif;
    font-size: 36pt;
    font-weight: 400;
    line-height: 1.08;
    color: #ffffff;
    margin-bottom: 12px;
    letter-spacing: -0.5px;
  }
  .cover-rule {
    width: 48px;
    height: 3px;
    background-color: #48c5b2;
    margin-bottom: 16px;
  }
  .cover-tagline {
    font-family: 'Newsreader', Georgia, serif;
    font-size: 15pt;
    font-style: italic;
    color: #cff4ee;
    line-height: 1.35;
    margin-bottom: 8px;
  }
  .cover-subtitle {
    font-size: 9pt;
    color: #c4d1df;
    max-width: 150mm;
    line-height: 1.5;
    margin-bottom: 16px;
  }
  .mode-pill {
    display: inline-block;
    background: rgba(100, 212, 196, 0.15);
    border: 1px solid #64d4c4;
    color: #64d4c4;
    font-size: 7.5pt;
    font-weight: 800;
    letter-spacing: 1.6px;
    padding: 4px 10px;
    text-transform: uppercase;
  }

  .cover-meta-grid {
    z-index: 2;
    border-top: 1px solid rgba(255, 255, 255, 0.18);
    padding-top: 14px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px 20px;
    font-size: 7.8pt;
    color: #c4d1df;
  }
  .cover-meta-grid strong { color: #ffffff; }

  /* Inner Light Sheets (Pages 2 & 3) */
  .sheet-inner {
    padding: 15mm 22mm 14mm;
    background: #ffffff;
    justify-content: space-between;
  }
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 1px solid #dae3e9;
    padding-bottom: 5px;
    margin-bottom: 6mm;
  }
  .page-meta-tag {
    font-size: 7.5pt;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    color: #1e3b5c;
    font-weight: 700;
  }
  .page-title-block {
    margin-bottom: 5mm;
  }
  .pillar-tag {
    font-size: 7.8pt;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #075d68;
    font-weight: 700;
    margin-bottom: 2px;
  }
  .page-main-heading {
    font-family: 'Newsreader', Georgia, serif;
    font-size: 21pt;
    font-weight: 400;
    color: #10253f;
    line-height: 1.15;
    margin-bottom: 4px;
  }
  .page-subheading {
    font-size: 8.8pt;
    color: #52647a;
    line-height: 1.4;
  }

  .framework-centerpiece {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 1mm 0 3mm;
  }
  .radial-framework-svg {
    width: 146mm;
    height: 146mm;
    max-width: 100%;
    filter: drop-shadow(0 4px 14px rgba(16, 37, 63, 0.08));
  }

  /* Client Context & Mandate Box */
  .client-context-card {
    background: #f7fafc;
    border: 1px solid #dae3e9;
    border-left: 3px solid #075d68;
    padding: 8px 12px;
    margin: 2mm 0 4mm;
    font-size: 8pt;
  }
  .client-context-header {
    display: flex;
    justify-content: space-between;
    font-size: 7pt;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    color: #075d68;
    font-weight: 800;
    margin-bottom: 3px;
  }
  .client-context-text {
    color: #2a3c50;
    line-height: 1.35;
    font-style: italic;
  }

  /* Implication Card */
  .implication-card {
    background: #eef8f6;
    border-left: 3px solid #0c8b82;
    padding: 10px 14px;
    margin-top: 3mm;
  }
  .implication-header {
    font-size: 7pt;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #0c8b82;
    font-weight: 800;
    margin-bottom: 2px;
  }
  .implication-content {
    font-family: 'Newsreader', Georgia, serif;
    font-size: 9.2pt;
    font-style: italic;
    color: #074b54;
    line-height: 1.4;
  }

  .page-footer {
    border-top: 1px solid #dae3e9;
    padding-top: 5px;
    display: flex;
    justify-content: space-between;
    font-size: 7pt;
    color: #52647a;
    letter-spacing: 1.4px;
    text-transform: uppercase;
  }

  /* Pillar Cards on Page 3 */
  .pillar-cards-grid {
    display: flex;
    flex-direction: column;
    gap: 5px;
    margin-bottom: 5mm;
  }
  .pillar-card {
    display: flex;
    align-items: center;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    padding: 4px 8px;
    border-radius: 4px;
    gap: 10px;
  }
  .pillar-card-left { flex-shrink: 0; }
  .pillar-card-center { flex: 1; min-width: 0; }
  .pillar-title-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 3px;
  }
  .pillar-name {
    font-size: 8.2pt;
    font-weight: 700;
    color: #10253f;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pillar-progress-track {
    background: #e2e8f0;
    height: 6px;
    border-radius: 3px;
    overflow: hidden;
  }
  .pillar-progress-fill { height: 100%; border-radius: 3px; }
  .pillar-card-right {
    flex-shrink: 0;
    text-align: right;
  }
  .pillar-score-text {
    font-size: 8.5pt;
    font-weight: 800;
    color: #10253f;
    white-space: nowrap;
  }

  /* Tables on Page 3 */
  .table-title {
    font-size: 8.5pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #10253f;
    margin: 3mm 0 2mm;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  table.findings-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.4pt;
    margin-bottom: 3mm;
  }
  table.findings-table th {
    background: #10253f;
    color: #ffffff;
    text-align: left;
    padding: 4px 6px;
    font-size: 7pt;
    letter-spacing: 0.5px;
  }
  table.findings-table td {
    border-bottom: 1px solid #e2e8f0;
    padding: 4px 6px;
    vertical-align: top;
  }
  table.findings-table tr:nth-child(even) td { background: #f8fafc; }
  .small-desc { font-size: 6.8pt; color: #52647a; line-height: 1.3; }
  .empty-state { text-align: center; color: #52647a; font-style: italic; padding: 6px; }

  /* Pills */
  .pill {
    display: inline-block;
    padding: 1.5px 5px;
    border-radius: 3px;
    font-size: 6.2pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }
  .pill-red { background: #fee2e2; color: #991b1b; }
  .pill-orange { background: #ffedd5; color: #9a3412; }
  .pill-teal { background: #ccfbf1; color: #0f766e; }
  .pill-green { background: #dcfce7; color: #15803d; }
  .pill-gold { background: #fef3c7; color: #92400e; }

  /* Remediation Path (Page 4) */
  .path-forward-block {
    margin-top: 6mm;
    border-top: 1px solid rgba(100, 212, 196, 0.25);
    padding-top: 5mm;
  }
  .path-forward-title {
    font-size: 8pt;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #64d4c4;
    margin-bottom: 10px;
    font-weight: 700;
  }
  .step-row {
    display: grid;
    grid-template-columns: 42px 1fr;
    gap: 14px;
    padding: 10px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  .step-num {
    font-family: 'Newsreader', Georgia, serif;
    font-size: 19pt;
    color: #64d4c4;
    line-height: 1;
  }
  .step-title {
    font-family: 'Newsreader', Georgia, serif;
    font-size: 12pt;
    color: #ffffff;
    margin-bottom: 2px;
  }
  .step-desc {
    font-size: 8.2pt;
    color: #c4d1df;
    line-height: 1.45;
  }
  .scope-notice-box {
    background: rgba(16, 37, 63, 0.6);
    border: 1px solid rgba(100, 212, 196, 0.3);
    padding: 8px 12px;
    font-size: 7.2pt;
    color: #9cb1c9;
    line-height: 1.4;
    margin-top: 6mm;
  }
  .scope-notice-box strong { color: #ffffff; }
</style>
</head>
<body>

  <!-- =============================================================
       PAGE 1: COVER (DESIGN SIGNATURE D: Dark Cosmic Inversion)
       ============================================================= -->
  <div class="sheet sheet-dark">
    <div class="orbital-rings">
      <div class="orbital-ring ring-1"></div>
      <div class="orbital-ring ring-2"></div>
      <div class="orbital-ring ring-3"></div>
    </div>

    <div class="cover-header">
      <div class="brand-badge">CBa <span>Consult</span></div>
      <div class="cover-eyebrow">Strategic Digital Labor Advisory</div>
    </div>

    <div class="cover-hero">
      <h1 class="cover-title">Enterprise AI Agent<br>Governance Scorecard</h1>
      <div class="cover-rule"></div>
      <div class="cover-tagline">Bridging Operational Reality to Financial Truth.</div>
      <p class="cover-subtitle">
        Independent diagnostic and maturity benchmark evaluating non-human identities, segregation of duties, FinOps loop breakers, and EU AI Act Annex III readiness across your enterprise agent estate.
      </p>
      <span class="mode-pill">${modeBadge} · LEVEL ${maturityLevel} (${escapeHtml(maturityLabel.toUpperCase())})</span>
    </div>

    <div class="cover-meta-grid">
      <div><strong>Prepared for:</strong> ${contactLabel} (${roleLabel})</div>
      <div><strong>Organization:</strong> ${orgLabel}</div>
      <div><strong>Direct Email:</strong> ${emailLabel}</div>
      <div><strong>Target Mandate Window:</strong> ${windowLabel}</div>
      <div><strong>Footprint Scope:</strong> ${escapeHtml(seatBand)} · ${escapeHtml(platforms.length > 0 ? platforms.join(', ') : 'Enterprise Estate')}</div>
      <div><strong>Assessment Date:</strong> ${escapeHtml(dateStr)}${referenceId ? ` · <strong>Ref:</strong> ${escapeHtml(referenceId)}` : ''}</div>
    </div>
  </div>

  <!-- =============================================================
       PAGE 2: THE 8-PILLAR CENTERPIECE RADIAL FRAMEWORK (SIGNATURE B)
       ============================================================= -->
  <div class="sheet sheet-inner">
    <div class="page-header">
      <span class="page-meta-tag">CBa Consult Diagnostic Architecture</span>
      <span class="page-meta-tag">Figure 1 · 8-Pillar Maturity Model</span>
    </div>

    <div class="page-title-block">
      <div class="pillar-tag">CBa Consult Signature Framework</div>
      <h2 class="page-main-heading">The 8-Pillar AI Agent Governance Architecture</h2>
      <p class="page-subheading">Comprehensive maturity index across Non-Human Identities, Segregation of Duties, FinOps ceilings, and statutory compliance.</p>
    </div>

    <div class="framework-centerpiece">
      ${radialWheelSvg}
    </div>

    <!-- Client Context & Mandate Box (Capturing custom client input) -->
    <div class="client-context-card">
      <div class="client-context-header">
        <span>Client Context &amp; Stated Audit Priorities</span>
        <span>Scope: ${escapeHtml(seatBand)} · Target: ${windowLabel}</span>
      </div>
      <div class="client-context-text">"${notesLabel}"</div>
    </div>

    <!-- Implication Anchor -->
    <div class="implication-card">
      <div class="implication-header">I M P L I C A T I O N</div>
      <div class="implication-content">
        Autonomous agents cannot be governed with static acceptable-use policies. Without dedicated Non-Human Identities (Entra Agent ID), financial Segregation of Duties, and FinOps spending ceilings, digital labor creates unquantified balance-sheet and regulatory liability.
      </div>
    </div>

    <div class="page-footer">
      <span>CBa Consult · OP-ITG-013 Enterprise Governance Assessment</span>
      <span>Page 02</span>
    </div>
  </div>

  <!-- =============================================================
       PAGE 3: PILLAR-BY-PILLAR READOUT & MINIATURE RADIALS (SIGNATURE A & B)
       ============================================================= -->
  <div class="sheet sheet-inner">
    <div class="page-header">
      <span class="page-meta-tag">Pillar Readouts &amp; Risk Findings</span>
      <span class="page-meta-tag">Detailed Maturity &amp; Exposure Analysis</span>
    </div>

    <div class="page-title-block">
      <div class="pillar-tag">Detailed Findings</div>
      <h2 class="page-main-heading">Pillar Maturity Breakdown &amp; P0 Red Flags</h2>
      <p class="page-subheading">Individual pillar gauges with confirmed critical exposures and unverified controls requiring evidence.</p>
    </div>

    <!-- 8 Pillars with Mini-Radial Badges -->
    <div class="pillar-cards-grid">
      ${pillarCardsHtml}
    </div>

    <!-- Confirmed P0 Red Flags -->
    <div class="table-title">Confirmed P0 Critical Red Flags (${result.confirmedRedFlags.length} / 10)</div>
    <table class="findings-table">
      <thead><tr><th style="width:55px">ID</th><th>Control Finding</th><th style="width:130px">Status / Domain</th></tr></thead>
      <tbody>${confirmedRows}</tbody>
    </table>

    <!-- Unverified Controls Requiring Evidence -->
    <div class="table-title">Unverified Controls Requiring Evidence (${result.unsureRedFlags.length} Items)</div>
    <table class="findings-table">
      <thead><tr><th style="width:55px">ID</th><th>Unverified Finding</th><th style="width:130px">Status / Domain</th></tr></thead>
      <tbody>${unverifiedRows}</tbody>
    </table>

    <div class="page-footer">
      <span>Prepared for ${orgLabel} · ${escapeHtml(dateStr)}</span>
      <span>Page 03</span>
    </div>
  </div>

  <!-- =============================================================
       PAGE 4: REMEDIATION PATH & COMMERCIAL PACKAGING (SIGNATURE D)
       ============================================================= -->
  <div class="sheet sheet-dark">
    <div class="orbital-rings">
      <div class="orbital-ring ring-1"></div>
      <div class="orbital-ring ring-2"></div>
      <div class="orbital-ring ring-3"></div>
    </div>

    <div class="cover-header">
      <div class="brand-badge">CBa <span>Consult</span></div>
      <div class="cover-eyebrow">Remediation Architecture</div>
    </div>

    <div class="page-title-block" style="margin-top:auto">
      <div class="cover-eyebrow" style="margin-bottom:8px">Recommended 2027 Engagement Path</div>
      <h2 class="cover-title" style="font-size:28pt;margin-bottom:8px">From Agent Sprawl to Governed Digital Labor</h2>
      <div class="cover-rule" style="margin-bottom:12px"></div>
      <p class="cover-subtitle" style="margin-bottom:0">
        Based on your current governance maturity (${overallIndex.toFixed(2)} / 5.00 · Level ${maturityLevel} ${escapeHtml(maturityLabel)}), CBa Consult recommends <strong>${escapeHtml(result.recommendedTier.title)}</strong> (${escapeHtml(result.recommendedTier.duration)} · ${escapeHtml(result.recommendedTier.investmentRange)}).
      </p>
    </div>

    <div class="path-forward-block">
      <div class="path-forward-title">The Path Forward · Recommended 3-Step Journey</div>

      <div class="step-row">
        <div class="step-num">01</div>
        <div>
          <div class="step-title">30-Min Executive Briefing &amp; Triage Readout</div>
          <p class="step-desc">Confidential review of your P0 red flags, unverified controls, and tenant roadmap with Menno Drescher (Director, CBa Consult). Complimentary &amp; confidential.</p>
        </div>
      </div>

      <div class="step-row">
        <div class="step-num">02</div>
        <div>
          <div class="step-title">${escapeHtml(result.recommendedTier.title)} (${escapeHtml(result.recommendedTier.duration)})</div>
          <p class="step-desc">${escapeHtml(result.recommendedTier.rationale)} Indicative investment: ${escapeHtml(result.recommendedTier.investmentRange)} (€0 new software spend required).</p>
        </div>
      </div>

      <div class="step-row" style="border-bottom:none">
        <div class="step-num">03</div>
        <div>
          <div class="step-title">Managed Intelligence Provider (OP-ITG-018 Retainer)</div>
          <p class="step-desc">Quarterly agent-fleet access and drift reviews, continuous FinOps ceiling governance, and EU AI Act / ISO 42001 audit stewardship cleanly above your MSP and MSSP (€2.5k–€12k+/mo).</p>
        </div>
      </div>
    </div>

    <div class="scope-notice-box">
      <strong>Scope &amp; Independence Boundary:</strong> CBa Consult delivers 100% conflict-free pre-assurance and operational governance architecture on your existing infrastructure. We do not replace your statutory auditor's formal attestation, accredited ISO/IEC 42001 certification bodies, MSP tenant administration, or 24/7 MSSP SOC operations.
    </div>

    <div class="page-footer" style="border-top:1px solid rgba(255,255,255,0.18);color:#9cb1c9">
      <span>CBa Consult B.V. · Amsterdam</span>
      <span>Director: Menno Drescher · Executive Advisory Standard (2027–2030)</span>
    </div>
  </div>

</body>
</html>`;
}
