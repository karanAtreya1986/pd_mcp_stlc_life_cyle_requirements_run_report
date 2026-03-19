# Conversation Log: MCP-PW-STLC-Cycle Implementation

This document captures the end-to-end interactions and project evolution during the implementation of the Automated STLC Cycle for the "Internet Herokuapp" Dropdown page.

---

## 🕒 Session Overview
- **Start Date**: 2026-03-19
- **Objective**: Automate the Software Testing Life Cycle (STLC) using Playwright and Jira Cloud via Node.js integration.

---

## 📝 Request Log & Action Summary

### 1. Project Initialization & MCP Setup
- **USER**: "can you add playwright mcp and jira mcp servers please to the project"
- **ACTION**: 
  - Initialized Node Project (`npm init -y`).
  - Installed `@playwright/test`, `playwright`, `jira.js`, and `dotenv`.
  - Created STLC folder structure (`01_requirements_analysis` through `06_test_cycle_closure`).
  - Configured `mcp_config/claude_desktop_config.json` with Playwright and Jira MCP settings.

### 2. Test Planning
- **USER**: "as a qa with 20 years of experience you need to create a test plan for the website https://the-internet.herokuapp.com/dropdown ... follow the test plan template"
- **ACTION**: 
  - Navigated to target URL and analyzed functionality via browser subagent.
  - Authored a comprehensive `test_plan_dropdown.md` including scope, risk assessment, and cross-browser strategy.

### 3. Test Case Development (Automation)
- **USER**: "following this template write test cases ... Write 5 Playwright test specs ... XX_description.spec.js"
- **ACTION**: 
  - Developed 5 specialized Playwright scripts in `03_test_case_development/`.
  - Included 1 intentional failure (`05_intentional_failure_incorrect_header.spec.js`).
  - Created `test_cases.md` for full requirements traceability.

### 4. Advanced Reporting & Failures
- **USER**: "Run tests ... Generate HTML report ... Generate JSON report ... Save all reports to project folder"
- **ACTION**: 
  - Updated `playwright.config.js` with multi-reporter support (list, html, json).
  - Centralized all results in the `reports/` directory.

### 5. Jira Bug Lifecycle Automation
- **USER**: "For the failed test case, capture screenshot ... create a bug with JIRA MCP ... Attach screenshot ... Save link"
- **ACTION**: 
  - Developed and executed a script that identifies failures.
  - Automatically logged a bug in Jira (`SCRUM-21`) with reproduction steps.
  - Successfully attached the generated failure screenshot to the Jira ticket.

### 6. Master STLC Orchestrator
- **USER**: "create a master script which will run all test cases ... Print summary ... log the bug with bug id"
- **ACTION**: 
  - Built `master_run.js` to coordinate execution, analysis, and defect reporting into a single command.
  - Added `npm run master-run` to `package.json`.

### 7. Documentation & Hand-off
- **USER**: "create an instruction.md ... create readme.md with diagrams"
- **ACTION**: 
  - Created `instruction.md` with step-by-step setup guides.
  - Created `README.md` featuring Mermaid architecture and sequence diagrams for the STLC cycle.

---
*Conversation ended successfully with a fully functional end-to-end automation framework.*
