# Playwright Practice with MCP

This repository contains TypeScript end-to-end tests for the public OrangeHRM demo application. It uses **Playwright Test** to run automated tests and the **Playwright MCP server** to let an MCP-compatible assistant inspect and interact with a browser.

## Prerequisites

- Node.js and npm
- VS Code with an MCP-compatible assistant to use the Playwright MCP integration

## Setup

Install the project dependencies and browser binaries:

```bash
npm install
npx playwright install
```

## Running tests

Run the complete suite in all configured browsers (Chromium, Firefox, and WebKit):

```bash
npx playwright test
```

Run the suite in a single browser:

```bash
npx playwright test --project=chromium
```

Run one test file:

```bash
npx playwright test tests/orangehrm-login-data-driven.spec.ts --project=chromium
```

Open the HTML report after a run:

```bash
npx playwright show-report
```

The Playwright configuration is in `playwright.config.ts`. It discovers tests in `tests/`, runs them in parallel by default, and uses the HTML reporter.

## Automated scenarios

| Test file | Scenario |
| --- | --- |
| `tests/orangehrm-login.spec.ts` | Log in with the demo administrator and verify the dashboard |
| `tests/orangehrm-logout.spec.ts` | Log in, log out from the profile menu, and verify the login page |
| `tests/orangehrm-login-data-driven.spec.ts` | Check valid and invalid credentials across three independent data-driven cases; log out after a successful login |
| `tests/orangehrm-add-employee.spec.ts` | Add an employee through PIM and verify the employee profile |
| `tests/example.spec.ts` | Playwright starter examples for playwright.dev |

The OrangeHRM tests use the public demo site at `https://opensource-demo.orangehrmlive.com`. The demo credentials in these tests are public sample credentials and must not be reused for real accounts. The employee-creation test creates a record on the shared demo site, using a generated employee ID.

## Page Object Model

Reusable OrangeHRM page objects are in `pages/`:

- `LoginPage.ts` encapsulates login navigation, form interaction, and the invalid-credentials message.
- `DashboardPage.ts` encapsulates dashboard identification and profile-menu logout.
- `PimPage.ts` encapsulates navigation and employee creation.

Assertions stay in test files. Tests use Playwright's locator auto-waiting and web-first assertions.

## Playwright MCP integration

The repository includes `.mcp.json`, which registers the Playwright MCP server for MCP-compatible clients:

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

When the workspace is opened in a compatible client, it can start the server through `npx` and use its browser tools to navigate pages, inspect accessibility snapshots, and interact with UI elements. The client may prompt you to trust or enable the workspace MCP configuration. An internet connection is needed the first time `npx` downloads the MCP server.

The MCP server is for assistant-driven browser inspection and interaction; it is separate from the Playwright Test runner. Run the automated test suite with the `npx playwright test` commands above.

## Atlassian Rovo MCP and Jira

Jira access used while working with this repository was provided by the connected Atlassian Rovo integration in the assistant environment. It was used to read Jira tickets and search assigned issues; it is not configured by this repository.

The project-level `.mcp.json` currently registers only the Playwright MCP server. Rovo is therefore not available automatically to other users who clone this project. No Rovo server command or authentication configuration is included here because the connection is managed outside the repository. To use Rovo, connect an Atlassian integration in an MCP-compatible client and authorize access to the intended Atlassian site. Do not commit authentication tokens or other credentials.

## Repository layout

```text
.
├── .mcp.json                      # Playwright MCP server configuration
├── pages/                         # OrangeHRM page objects
├── tests/                         # Playwright Test specs
├── playwright.config.ts           # Test discovery, projects, and reporting
├── playwright-context-pom.md       # POM and MCP test-generation guidance
├── Playwright_MCP_Guide.md         # Playwright MCP concepts and guide
└── prompts.md                      # Example OrangeHRM test scenarios
```
