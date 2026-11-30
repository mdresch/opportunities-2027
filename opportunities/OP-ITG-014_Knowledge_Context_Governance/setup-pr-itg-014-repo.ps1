# Setup Script for PR-ITG-014 Standalone Repository

Run this script in PowerShell on your host machine (outside the agent sandbox) to create the new standalone Git repository and push it to GitHub:

```powershell
# 1. Define Paths
$sourceDir = "c:\Users\menno\Projects\oppurtunities-2027\opportunities\OP-ITG-014_Knowledge_Context_Governance"
$targetDir = "c:\Users\menno\Projects\pr-itg-014-knowledge-context-governance"

# 2. Create Target Directory
Write-Host "Creating $targetDir..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path $targetDir
Set-Location $targetDir

# 3. Initialize Git Repository
Write-Host "Initializing Git repo..." -ForegroundColor Cyan
git init -b main

# 4. Copy all Packaged Assets from OP-ITG-014
Write-Host "Copying delivery assets..." -ForegroundColor Cyan
Copy-Item -Path "$sourceDir\*" -Destination $targetDir -Recurse -Force

# 5. Create Root README.md
@"
# PR-ITG-014: Organizational Intelligence & Context Governance

> **Delivery Repository for Project PR-ITG-014** (Graduated from \`OP-ITG-014\`)  
> **Strategic Asset Pillar:** 2. Organizational Intelligence  
> **Commercial Practice:** CBa Consult  
> **Partner Co-Sell Integration:** AxMirror AI (SharePoint & Azure AI Search Runtime Control Plane)

---

## 1. Executive Master Deliverables Index

- **Partnership Brief:** [CBa_Consult_x_AxMirror_Partnership_Brief.pdf](CBa_Consult_x_AxMirror_Partnership_Brief.pdf)
- **Methodology Brief:** [CBa_Consult_ADPA_and_ECS_Methodology_Brief.pdf](CBa_Consult_ADPA_and_ECS_Methodology_Brief.pdf)
- **Delivery Playbook & Master SOW:** [Delivery-Playbook-and-SOW.md](Delivery-Playbook-and-SOW.md)
- **25-Control Diagnostic Questionnaire:** [Knowledge-Context-Governance-Questionnaire.md](Knowledge-Context-Governance-Questionnaire.md)
- **Client Delivery Kit Guide:** [PR-ITG-014-Client-Delivery-Kit.md](PR-ITG-014-Client-Delivery-Kit.md)

---

## 2. Core SOW Scope

1. **Deliverable 1:** Knowledge & Context Maturity Scorecard (25 Controls)
2. **Deliverable 2:** Enterprise Taxonomy & ECS Ontology Blueprint
3. **Deliverable 3:** Canonical Source-of-Truth & Lifecycle Retirement Playbook
4. **Deliverable 4:** Zero-Oversharing & 30/60/90 Context Roadmap
"@ | Set-Content -Path "$targetDir\README.md" -Encoding UTF8

# 6. Commit Initial Delivery Pack
git add .
git commit -m "feat: initial commit for PR-ITG-014 Organizational Intelligence delivery repo"

# 7. Create GitHub Remote Repository and Push
# If you have gh CLI configured:
gh repo create pr-itg-014-knowledge-context-governance --public --source=. --remote=origin --push

# Or create manually on github.com (https://github.com/new) and link:
# git remote add origin https://github.com/mdresch/pr-itg-014-knowledge-context-governance.git
# git push -u origin main

Write-Host "Repository setup complete!" -ForegroundColor Green
```
