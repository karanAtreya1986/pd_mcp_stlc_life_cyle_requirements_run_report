const { execSync } = require('child_process');
const { Version2Client } = require('jira.js');
const fs = require('fs');
const path = require('path');

// Jira Configuration
const jiraConfig = {
  host: '{{JIRA_URL}}',
  authentication: {
    basic: {
      email: '{{JIRA_EMAIL}}',
      apiToken: '{{JIRA_API_TOKEN}}',
    },
  },
};

const jiraClient = new Version2Client(jiraConfig);

async function runTestsAndReport() {
  console.log('--- Phase 1: Running Playwright Tests ---');
  let testOutput = '';
  try {
    // Run tests and ensure JSON report is generated.
    // We expect some failures, so we catch the error (non-zero exit code).
    execSync('npx playwright test', { stdio: 'inherit' });
  } catch (error) {
    console.warn('Tests finished with failures.');
  }

  console.log('\n--- Phase 2: Analysing Results ---');
  const resultsPath = path.join(process.cwd(), 'reports', 'test-results.json');
  if (!fs.existsSync(resultsPath)) {
    console.error('Error: test-results.json not found!');
    return;
  }

  const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
  const allTests = [];
  results.suites.forEach(suite => parseSuite(suite, allTests));

  const failedTests = allTests.filter(t => t.status === 'failed' || t.status === 'unexpected');
  const total = allTests.length;
  const passed = allTests.filter(t => t.status === 'expected' || t.status === 'passed').length;

  console.log(`Summary: ${passed}/${total} Passed. ${failedTests.length} Failed.`);

  if (failedTests.length > 0) {
    console.log('\n--- Phase 3: Reporting Bugs to Jira ---');
    for (const testInfo of failedTests) {
      console.log(`\nProcessing failure: ${testInfo.title}`);
      await createJiraBug(testInfo);
    }
  } else {
    console.log('No failures detected. Skipping Jira bug creation.');
  }
  
  console.log('\n--- Master Run Completed ---');
}

function parseSuite(suite, allTests) {
  if (suite.suites) suite.suites.forEach(s => parseSuite(s, allTests));
  if (suite.specs) {
    suite.specs.forEach(spec => {
      spec.tests.forEach(test => {
        const lastResult = test.results[test.results.length - 1];
        allTests.push({
          title: spec.title || test.title || "Untitled Test",
          status: lastResult.status,
          file: spec.file || "Untitled File",
          error: lastResult.error ? lastResult.error.message : 'No detailed error message',
          // Playwright attachments might have content-type as path for screenshots if saved to disk.
          screenshot: (lastResult.attachments || []).find(a => a.name === 'screenshot' || a.contentType === 'image/png')?.path
        });
      });
    });
  }
}

async function createJiraBug(testInfo) {
  const bugSummary = `Automated Bug: ${testInfo.title} failed in E2E suite`;
  const bugDescription = `Steps to Reproduce:
1. Run Playwright test suite for ${testInfo.title}.
2. Analysis of failure:
${testInfo.error}

Test File: ${testInfo.file}
Environment: Production`;

  try {
    const issue = await jiraClient.issues.createIssue({
      fields: {
        project: { key: 'SCRUM' },
        summary: bugSummary,
        description: bugDescription,
        issuetype: { id: '10007' }, // Bug
        priority: { name: 'High' }
      }
    });

    console.log(`Jira Ticket Created: ${issue.key}`);
    const bugUrl = `https://karan1988.atlassian.net/browse/${issue.key}`;
    console.log(`Jira URL: ${bugUrl}`);

    if (testInfo.screenshot && fs.existsSync(testInfo.screenshot)) {
      console.log(`Attaching screenshot from: ${testInfo.screenshot}`);
      await jiraClient.issueAttachments.addAttachment({
        issueIdOrKey: issue.key,
        attachment: {
          filename: path.basename(testInfo.screenshot),
          file: fs.readFileSync(testInfo.screenshot)
        }
      });
      console.log('Screenshot attached.');
    } else {
      console.log('No screenshot available for this failure.');
    }
  } catch (error) {
    console.error('Failed to create Jira bug:', error.response ? error.response.data : error.message);
  }
}

runTestsAndReport().catch(console.error);
