playwright-sdet-framework/
│
├── tests/
│ ├── login.spec.ts
│ ├── users.spec.ts
│ └── api/
│ └── users-api.spec.ts
│
├── pages/
│ ├── LoginPage.ts
│ ├── HomePage.ts
│ └── UsersPage.ts
│
├── fixtures/
│ └── test-fixtures.ts
│
├── utils/
│ ├── api-helper.ts
│ └── test-data-helper.ts
│
├── test-data/
│ └── users.json
│
├── config/
│ └── environments.ts
│
├── global-setup.js
├── global-teardown.js
├── playwright.config.ts
├── .env
├── .gitignore
├── package.json
└── README.md


## Playwright SDET Framework – Simple Points
- playwright-sdet-framework/ – Main project folder.
- tests/ – Contains test cases.
- pages/ – Contains Page Object Model (POM) files.
- fixtures/ – Contains custom fixtures.
- utils/ – Contains reusable functions.
- test-data/ – Stores test data.
- config/ – Stores environment configurations.
- tests/API/ – Contains API test cases.
- playwright.config.js – Playwright configuration.
- package.json – Contains dependencies and scripts.
- reports/ – Stores test execution reports.
- allure-results/ – Stores Allure test results.
- .env – Stores environment variables.
- global-setup.js – Runs before all tests.
- global-teardown.js – Runs after all tests.

Our framework was designed to automate UI and API testing.

The framework contains different components:
1. Test Scripts: We write test scenarios using Playwright Test.
2. Page Object Model: We maintain separate page classes for each application page, including locators and reusable methods.
3. Playwright Config: We configure the browser, base URL, timeout, retries, workers and reporting.
4. Fixtures: We use custom fixtures for reusable setup and test dependencies.
5. Authentication: We use global setup and storage state to avoid logging in before every test.
6. API Testing: We use Playwright APIRequestContext to validate backend APIs.
7. Reporting: We generate HTML and Allure reports to analyze execution results.
8. CI/CD: We configure automated test execution through CI pipelines.