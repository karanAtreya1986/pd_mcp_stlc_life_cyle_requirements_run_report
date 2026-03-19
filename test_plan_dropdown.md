# Test Plan: Herokuapp Dropdown Functionality

| Field | Value |
|-------|-------|
| **Version** | 1.0.0 |
| **Author** | Senior QA Engineer (20 Years Experience) |
| **Date** | 2026-03-19 |
| **Environment** | Production |
| **Browser** | Chrome, Firefox, Safari (via Playwright) |

---

## 1. Introduction

This test plan describes the testing approach for the **Dropdown Menu component** on the-internet.herokuapp.com. It outlines the scope, test strategy, resources, schedule, and deliverables for ensuring the dropdown behaves correctly under standard and edge-case scenarios. As a QA professional with 20 years of experience, this plan prioritizes robustness, cross-browser consistency, and accessibility.

## 2. Objectives

- Verify dropdown options are correctly loaded and displayed.
- Ensure the default selection is "Please select an option" and is non-selectable as a valid choice.
- Validate that users can select "Option 1" and "Option 2".
- Confirm the UI remains stable after selection.
- Ensure cross-browser compatibility for the standard HTML select element.

## 3. Scope

### In Scope
- **Functional Validation**: Selecting "Option 1" and "Option 2" via mouse and keyboard.
- **Initial State**: Verifying the placeholder "Please select an option" is present and disabled.
- **UI Integrity**: Checking the header ("Dropdown List"), page title ("The Internet"), and the GitHub ribbon.
- **External Links**: Validation of the "Elemental Selenium" footer link and GitHub ribbon redirection.
- **Cross-Browser Testing**: Execution across Chromium, Firefox, and Webkit.

### Out of Scope
- Performance/Load testing of the Heroku server.
- Security vulnerability scanning.
- Backend API validation (the component is client-side focused for this demo).
- Content testing of the linked "Elemental Selenium" site.

## 4. Test Strategy

### Test Approach
- **Automation Tool:** Playwright with @playwright/test.
- **Test Type:** End-to-end (E2E) functional testing.
- **Browser:** Multi-browser (Chrome, Firefox, Safari) using Playwright's parallel execution.
- **Environment:** Production (https://the-internet.herokuapp.com/dropdown).

### Test Levels
- **Smoke Testing**: Critical path check to ensure the URL loads and the dropdown is visible.
- **Functional Testing**: Exhaustive selection of every available option and state verification.
- **Negative/Boundary Testing**: Verification that the placeholder cannot be re-selected once a valid option is chosen.
- **Accessibility (Basic)**: Tab-navigation and keyboard arrow keys validation.

## 5. Test Environment

| Component | Details |
|-----------|---------|
| Application URL | https://the-internet.herokuapp.com/dropdown |
| Browser | Chrome, Firefox, Safari (Webkit) |
| OS | Windows 11 (Execution), Linux/macOS (CI/CD compatible) |
| Framework | Playwright v1.58+ |
| Reporter | HTML + JSON |

## 6. Entry Criteria

- Application URL is reachable without 4xx/5xx errors.
- Playwright environment is initialized in the project.
- Test scenarios are approved by stakeholders.

## 7. Exit Criteria

- 100% of planned test cases executed.
- No "Critical" or "Major" defects remain open.
- HTML test report generated and verified for all browser types.

## 8. Test Cases Summary

| ID | Scenario | Priority |
|----|----------|----------|
| **TC-001** | Verify Page Title is "The Internet" and H3 Header is "Dropdown List". | High |
| **TC-002** | Verify default dropdown value is "Please select an option" and is disabled. | High |
| **TC-003** | Select "Option 1" and verify the value is successfully updated. | High |
| **TC-004** | Select "Option 2" and verify the value is successfully updated. | High |
| **TC-005** | Verify keyboard interaction: Focus dropdown and use arrow keys to change options. | Medium |
| **TC-006** | Verify "Elemental Selenium" footer link visibility and target URL. | Low |
| **TC-007** | Verify "Fork me on GitHub" ribbon is present in the top-right corner. | Low |

## 9. Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|-----------|
| **Network Flakiness** | Medium | Implement fixed retry logic and intelligent auto-waits in Playwright. |
| **Browser Compatibility** | Low | Standard HTML `<select>` elements are highly compatible; verified via Webkit/Firefox runs. |
| **Test Data Change** | Low | The site is a static demo; however, placeholder text changes are monitored. |
| **Environment Downtime** | High | Since it's a public demo site, ensure tests handle 503 errors gracefully. |

## 10. Schedule

| Phase | Duration |
|-------|----------|
| Test Planning | 1 Hour |
| Test Case Design (Automation) | 2 Hours |
| Test Execution & Debugging | 1 Hour |
| Final Report Generation | 0.5 Hour |

## 11. Deliverables

- [x] **Test Plan**: Comprehensive strategy (this document).
- [ ] **Automated Test Scripts**: Playwright `.spec.js` files.
- [ ] **Test Execution Report**: Playwright HTML report.
- [ ] **Defect Log**: Jira tickets for any UI/Functional regressions.
