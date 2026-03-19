# Project Setup & Execution Guide: MCP-PW-STLC-Cycle

This guide provides a step-by-step walkthrough for setting up and running the automated Software Testing Life Cycle (STLC) project using Playwright and Jira.

## 📋 Prerequisites
- **Node.js**: Version 18 or higher (check with `node -v`).
- **Atlassian Account**: Access to a Jira Cloud project (the current project key is set to `SCRUM`).
- **Jira API Token**: Generated via [Atlassian Account Settings](https://id.atlassian.com/manage-profile/security/api-tokens).

---

## 🛠️ Step 1: Initialize Project
1.  Open your terminal/PowerShell in the project root folder.
2.  Install the required Node.js packages:
    ```bash
    npm install
    ```

## 🌐 Step 2: Install Playwright Browsers
Playwright requires its own local browser binaries to execute:
```bash
npx playwright install --with-deps
```

## 🔑 Step 3: Configure Jira Credentials
Ensure your Jira integration is correctly pointed to your instance:
1.  The project currently uses the credentials provided in `master_run.js` and `mcp_config/claude_desktop_config.json`.
2.  To use your own instance, update the `jiraConfig` object in `master_run.js`:
    - **host**: `https://your-domain.atlassian.net`
    - **email**: `your-email@example.com`
    - **apiToken**: `your-atlassian-api-token`

## 🧪 Step 4: Running the Automation

### Option A: Standard Test Run (Local)
To execute tests and view local reports without logging Jira bugs:
```bash
npm test
```

### Option B: Master STLC Cycle (Full Automation)
To run the end-to-end cycle including **Automated Bug Logging for failures**:
```bash
npm run master-run
```

---

## 📈 Accessing Test Reports
All reports are saved in the project's root `reports` folder:
1.  **Interactive HTML Report**: Open `reports/html-report/index.html` in any browser.
2.  **Screenshots of Failures**: Stored in `reports/failures/`.
3.  **Jira Bug Details**: 
    - Full summary in `JIRA_BUG_REPORT.md`.
    - Direct link in `jira_bug_link.txt`.

## 📂 Project Organization
- **01 - 02**: Planning and Requirements documentation.
- **03_test_case_development**: Location for all `.spec.js` Playwright scripts.
- **master_run.js**: The central engine that coordinates testing, analysis, and defect reporting.

---
*Manual created by Senior QA to ensure seamless collaboration and project hand-off.*
