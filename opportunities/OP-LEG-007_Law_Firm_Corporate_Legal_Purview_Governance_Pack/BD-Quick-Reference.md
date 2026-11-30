# BD Quick Reference — `OP-LEG-007`: Law Firm & Corporate Legal Purview Governance Pack

**Target Buyer:** Managing Partners, Legal CIOs/CISOs, General Counsel, Practice Group Leaders at Mid-Sized & Boutique Law Firms (15–250 lawyers) and Corporate Legal Departments.  
**Market Context:** Harvey AI's *"The Amplified Firm"* Report & Microsoft *Frontier Legal Leader* (Loyens & Loeff Blueprint).  
**Channels:** Direct CBa Consult (<€5k Phase 0 Scoping / €7.5k–€15k Full Implementation) or Microsoft Marketplace (MACC Drawdown).

---

## 1. 30-Second Discovery Script

> *"Most mid-sized and boutique law firms know that tools like Harvey, CoCounsel, or Microsoft Copilot can expand their matter capacity by 30% to 50% without adding associate headcount.*
>
> *However, Managing Partners and Risk Committees are rightfully terrified of three things: **accidental oversharing across matters, client privilege loss, and violating client AI opt-out clauses**.*
>
> *Our role is simple: **We don't sell legal AI tools; we build the enterprise infrastructure and governance**—ethical walls, Microsoft Purview information barriers, and client-isolated data partitions—so your lawyers can safely use AI on active matters without risking bar sanctions or malpractice.*
>
> *Would it be helpful to review how firms like Loyens & Loeff architected their Purview ethical walls before rolling out AI across their practice groups?"*

---

## 2. Qualifying Discovery Questions

1. *"Are associates or partners currently experimenting with AI tools (Harvey, Copilot, ChatGPT) on unmanaged personal accounts or without technical ethical barriers?"*
2. *"How do you currently handle matters where enterprise clients explicitly state in their engagement terms: 'Do not process our confidential data through third-party AI models'?"*
3. *"If a litigator or M&A partner searches in Microsoft 365 or an AI assistant today, are you 100% technically certain they cannot see sensitive notes from another practice group's confidential deal?"*
4. *"Do your SharePoint sites and document management systems enforce automated ethical walls (*information barriers*), or are you relying entirely on lawyers manually remembering to restrict folder permissions?"*

---

## 3. Objection Handling

| Objection | Winning Response |
| :--- | :--- |
| *"We are waiting for Harvey / our legal tech vendor to handle the security for us."* | *"Legal AI applications process the data you feed them, but they cannot fix your underlying document repository. If an associate has access to an unpartitioned SharePoint folder or an unclassified email, the AI will index it. Security and ethical walls must be enforced at the tenant level via Microsoft Purview before the AI connects."* |
| *"We are a boutique firm; enterprise governance like Microsoft Purview is too complex for our size."* | *"That's exactly why mid-sized firms struggle. Enterprise firms have 10-person IT teams to configure it. We deploy a pre-configured legal governance pack (sensitivity labels for attorney-client privilege, automated ethical walls, and client opt-out workspaces) in a fixed 4-to-6 week sprint."* |
| *"Can this be transacted under our Microsoft cloud contract?"* | *"Yes. If your firm or your corporate client holds an active Microsoft Enterprise Agreement or Azure commitment, this implementation can be transacted directly via an Azure Marketplace Private Offer."* |
