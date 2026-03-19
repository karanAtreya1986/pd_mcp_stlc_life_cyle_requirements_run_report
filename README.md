# 🚀 MCP-PW-STLC-Cycle: Automated Testing & Bug Management

An end-to-end **Software Testing Life Cycle (STLC)** automation framework using **Playwright** for browser testing and **Jira Cloud** for automated defect management through Node.js integration.

---

## 🏗️ System Architecture

```mermaid
graph TD
    A[Playwright Tests] -->|Runs| B[test_cases.spec.js]
    B -->|Output| C{Master Script}
    C -->|If Success| D[Generate Reports]
    C -->|If Failure| E[Capture Screenshot]
    E -->|Analyze| F[Create Jira Bug]
    F -->|Upload| G[Attach Failure.png]
    G -->|Update| H[jira_bug_details.md]
    D -->|HTML/JSON| I[/reports folder/]
```

---

## 🔄 STLC Automation Workflow

```mermaid
sequenceDiagram
    participant QA as QA Engineer
    participant Suite as Playwright Suite
    participant Engine as Master Run (Node.js)
    participant Jira as Jira Cloud

    QA->>Engine: npm run master-run
    Engine->>Suite: npx playwright test
    Suite-->>Engine: JSON Test Results
    alt TC FAILS
        Engine->>Engine: Extract Screenshot path
        Engine->>Jira: createIssue(Project=SCRUM, type=Bug)
        Jira-->>Engine: Ticket Key (e.g., SCRUM-22)
        Engine->>Jira: addAttachment(failure.png)
        Engine->>QA: Log Jira ID & Link
    else PASSED
        Engine->>QA: Print Success Summary
    end
    Engine->>QA: Final Report Generated (HTML/JSON)
```

---

## 📂 Project Organization

Following the standard STLC structure for traceability:

| Folder | Phase | Description |
|---|---|---|
| `01_requirements_analysis` | Requirements | Requirement documents & analysis artifacts. |
| `02_test_planning` | Planning | Strategy, master test plans, and coverage matrices. |
| `03_test_case_development` | Development | All Playwright automation scripts (`.spec.js`). |
| `04_test_environment_setup` | Setup | Config, .env templates, and environment data. |
| `05_test_execution` | Execution | Execution logs, master script, and Jira scripts. |
| `06_test_cycle_closure` | Closure | Final sign-off reports and metrics. |
| `reports/` | Reporting | Central storage for HTML, JSON, and screenshots. |

---

## 🛠️ Usage Instructions

### 1. Installation
Ensure you have Node.js installed, then run:
```bash
npm install
npx playwright install --with-deps
```

### 2. Configuration
Open `master_run.js` and update the `jiraConfig` object with your **Atlassian Host**, **Email**, and **API Token**.

### 3. Execution Commands
| Command | Action |
|---|---|
| `npm test` | Runs Playwright tests locally with HTML reports. |
| `npm run master-run` | Executes the full cycle: Testing -> Analysis -> Jira Bug Logging. |

---

## 📋 Features
- **Parallel Execution**: Tests run across multiple workers for speed.
- **Cross-Browser**: Configured for Chromium, Firefox, and Webkit.
- **Automated Bug Logging**: Eliminates manual entry by automatically creating Jira tickets with full stack traces and screenshots on every failure.
- **Central Reporting**: Unified `reports/` folder for both local and CI-ready artifacts.

---
*Developed by Senior QA Engineer for MCP project implementation.*
