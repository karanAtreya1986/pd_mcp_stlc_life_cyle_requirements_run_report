# Test Cases: Herokuapp Dropdown Testing

| Field | Value |
|-------|-------|
| **Version** | 1.0.0 |
| **Author** | Senior QA Engineer (20 Years Experience) |
| **Date** | 2026-03-19 |
| **Total Test Cases** | 5 |

---

## Test Cases

| TC ID | Title | Preconditions | Steps | Expected Result | Priority | Category | Spec File |
|-------|-------|---------------|-------|-----------------|----------|----------|-----------|
| **TC-001** | Verify Page Title and Header | URL reachable | 1. Navigate to URL. 2. Verify Title. 3. Verify H3 text. | Title: "The Internet", H3: "Dropdown List" | High | Smoke | `01_verify_page_elements.spec.js` |
| **TC-002** | Select Option 1 and Verify State | URL reachable | 1. Navigate to URL. 2. Select "Option 1". 3. Verify selection. | Option 1 is selected successfully. | High | Functional | `02_select_option_1.spec.js` |
| **TC-003** | Select Option 2 and Verify Selection | URL reachable | 1. Navigate to URL. 2. Select "Option 2". 3. Verify selection value. | Selection value is "2". | High | Functional | `03_select_option_2.spec.js` |
| **TC-004** | Default Placeholder Non-Selectable | URL reachable | 1. Navigate to URL. 2. Verify default text. 3. Check enabled state. | "Please select an option" is disabled. | Medium | Negative | `04_default_placeholder_non_selectable.spec.js` |
| **TC-005** | Intentional Failure - Incorrect Header | URL reachable | 1. Navigate to URL. 2. Assert H3 is "Testing Selection Menu". | Assertion fails (as actual is "Dropdown List"). | Low | Regression | `05_intentional_failure_incorrect_header.spec.js` |

---

## Summary

| Priority | Count |
|----------|-------|
| High | 3 |
| Medium | 1 |
| Low | 1 |
| **Total** | **5** |

| Category | Count |
|----------|-------|
| Smoke | 1 |
| Functional | 2 |
| Negative | 1 |
| Regression | 1 |
