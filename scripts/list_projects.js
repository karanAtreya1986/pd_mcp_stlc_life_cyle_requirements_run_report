const { Version2Client } = require('jira.js');

const client = new Version2Client({
  host: '{{JIRA_URL}}',
  authentication: {
    basic: {
      email: '{{JIRA_EMAIL}}',
      apiToken: '{{JIRA_API_TOKEN}}',
    },
  },
});

async function main() {
  try {
    const projects = await client.projects.searchProjects({});
    console.log(JSON.stringify(projects, null, 2));
  } catch (error) {
    console.error('Error fetching projects:', error);
    process.exit(1);
  }
}

main();
