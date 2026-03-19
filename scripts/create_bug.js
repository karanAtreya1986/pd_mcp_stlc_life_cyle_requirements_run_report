const { Version2Client } = require('jira.js');
const fs = require('fs');
const path = require('path');

const client = new Version2Client({
  host: '{{JIRA_URL}}',
  authentication: {
    basic: {
      email: '{{JIRA_EMAIL}}',
      apiToken: '{{JIRA_API_TOKEN}}',
    },
  },
});

async function createBug() {
  const screenshotPath = path.join(process.cwd(), 'reports', 'failures', 'TC-005_failure.png');
  
  const bugDetails = {
    fields: {
      project: { key: 'SCRUM' },
      summary: 'Bug: Incorrect Header text on Dropdown page (TC-005)',
      description: 'Bug Identification on Herokuapp Dropdown Page\n\nSteps to Reproduce:\n1. Navigate to https://the-internet.herokuapp.com/dropdown\n2. Inspect the H3 header text.\n\nExpected Result: Header text should be "Testing Selection Menu" (per TC-005).\nActual Result: Header text is "Dropdown List".',
      issuetype: { id: '10007' }, // Bug
      priority: { name: 'Medium' }
    }
  };

  try {
    console.log('Creating Jira Bug...');
    const issue = await client.issues.createIssue(bugDetails);
    console.log(`Bug created successfully: ${issue.key}`);
    const bugUrl = `https://karan1988.atlassian.net/browse/${issue.key}`;
    console.log(`URL: ${bugUrl}`);

    // Attach screenshot
    if (fs.existsSync(screenshotPath)) {
      console.log('Attaching screenshot...');
      await client.issueAttachments.addAttachment({
        issueIdOrKey: issue.key,
        attachment: {
          filename: 'TC-005_failure.png',
          file: fs.readFileSync(screenshotPath)
        }
      });
      console.log('Screenshot attached.');
    } else {
      console.warn('Screenshot not found at path:', screenshotPath);
    }

    // Save details to project
    const reportData = {
      key: issue.key,
      url: bugUrl,
      timestamp: new Date().toISOString(),
      summary: bugDetails.fields.summary
    };
    
    fs.writeFileSync('jira_bug_details.json', JSON.stringify(reportData, null, 2));
    fs.writeFileSync('jira_bug_link.txt', bugUrl);
    
    // Markdown report
    const mdReport = `# Jira Bug Report\n\n- **Issue Key**: [${issue.key}](${bugUrl})\n- **Summary**: ${bugDetails.fields.summary}\n- **Created At**: ${reportData.timestamp}\n- **Status**: Open\n- **Screenshot Saved**: [TC-005_failure.png](./reports/failures/TC-005_failure.png)`;
    fs.writeFileSync('JIRA_BUG_REPORT.md', mdReport);

    console.log('All bug details saved to project folder.');

  } catch (error) {
    console.error('Error in Bug Lifecycle:', error.response ? error.response.data : error.message);
    process.exit(1);
  }
}

createBug();
