# **Quality Engineer – Technical Interview Questions and Answers**

Based on the JD you shared and the questions asked in your interview, here are the important questions with **simple English answers that you can speak directly in an interview.**

I'll keep the answers practical and relevant to your Playwright, TypeScript, API testing, AWS and QA experience.

## 1. Test Management and Release Testing\*\*

**Q1. What is Test Data Management?**

"Test Data Management is the process of creating, maintaining, and managing test data required for testing an application.

For example, for a login page, I prepare valid and invalid usernames and passwords to test positive and negative scenarios."

**Q2. How do you perform regression testing before a release?**

"Once development is completed, we receive a release candidate build. First, we execute critical test cases, followed by high, medium and low-priority test cases based on the release scope.

We validate UI, API and backend functionality. If we find any defects, we report them, retest the fixes and perform regression testing."

**Q3. What are P1, P2, P3 and P4 test cases?**

- P1 – Critical functionality. Must be tested before release.
- P2 – High-priority functionality.
- P3 – Medium-priority functionality.
- P4 – Low-priority functionality.

**Interview answer:**

"We prioritize test cases based on business impact and risk. P1 test cases are mandatory because they cover critical business functionality."

**Q4. What do you include in a test execution report?**

"I include the total number of test cases executed, passed, failed and blocked. I also include the total number of defects, critical defects, open defects and closed defects.

Finally, I share the overall testing status and release recommendation with the team."

Example:

| Metric           | Count |
| ---------------- | ----- |
| Total test cases | 200   |
| Passed           | 180   |
| Failed           | 15    |
| Blocked          | 5     |
| Total defects    | 12    |
| Critical defects | 2     |

**Q5. What is RCA?**

"RCA stands for Root Cause Analysis. It means identifying the actual reason behind a defect rather than just reporting the issue.

For example, if a login API returns a 500 error, I analyze the API response, application logs and backend services to identify the root cause."

**Q6. What is the difference between Severity and Priority?**

- Severity means how much the defect impacts the application.
- Priority means how quickly the defect needs to be fixed.

Example:

A payment failure is high severity and high priority because it impacts an important business function.

## **2. API Testing**

**Q7. What is API testing?**

"API testing is used to validate communication between two systems. We send requests to the API and verify the response status code, response body, headers and response time."

**Q8. What are HTTP status codes?**

HTTP status codes indicate the result of an API request.

| Code | Meaning               |
| ---- | --------------------- |
| 200  | OK                    |
| 201  | Created               |
| 204  | No Content            |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 403  | Forbidden             |
| 404  | Not Found             |
| 409  | Conflict              |
| 429  | Too Many Requests     |
| 500  | Internal Server Error |
| 502  | Bad Gateway           |
| 503  | Service Unavailable   |

**Q9. What is the difference between 401 and 403?**

"401 means authentication is missing or invalid. 403 means the user is authenticated but doesn't have permission to access the resource."

**Q10. What is API authentication?**

"Authentication is the process of verifying the identity of a user or application. Common methods include Basic Authentication, Bearer Token and OAuth 2.0."

**Q11. What is rate limiting?**

"Rate limiting means restricting the maximum number of requests an API can accept within a specific time period.

For example, if an API allows 100 requests per minute and we send more than the allowed limit, it may return 429 Too Many Requests."

**Q12. What is RPS?**

"RPS stands for Requests Per Second. It tells us how many requests an API can handle in one second."

**Q13. How do you validate an API response?**

"I validate the status code, response body, response headers, response time and required fields. I also verify whether the returned data is correct."

**Q14. What is the difference between PUT and PATCH?**

- PUT – Updates or replaces the complete resource representation.
- PATCH – Updates specific fields of a resource.

**Q15. How do you perform API testing using Playwright?**

"I use Playwright's APIRequestContext to send API requests. I validate the status code and response body using assertions."

```
import { test, expect } from '@playwright/test';

test('Validate API', async ({ request }) => {
  const response = await request.get('/api/users');

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data).toBeTruthy();
});
```

## **3. Backend Testing and SQL**

**Q16. What is backend validation?**

"Backend validation means verifying whether the data is correctly processed and stored in the database.

For example, after creating a user through the UI or API, I execute a database query to check whether the correct user details are stored."

**Q17. What are SQL aggregate functions?**

"Aggregate functions perform calculations on multiple records and return a single result."

| Function | Purpose             |
| -------- | ------------------- |
| COUNT()  | Counts records      |
| SUM()    | Calculates total    |
| AVG()    | Calculates average  |
| MIN()    | Finds minimum value |
| MAX()    | Finds maximum value |

```
SELECT COUNT(*) FROM employees;

SELECT SUM(salary) FROM employees;

SELECT AVG(salary) FROM employees;

SELECT MIN(salary) FROM employees;

SELECT MAX(salary) FROM employees;
```

**Q18. What are SQL joins?**

"Joins are used to retrieve related data from multiple tables."

- INNER JOIN – Returns matching records.
- LEFT JOIN – Returns all records from the left table and matching records from the right.
- RIGHT JOIN – Returns all records from the right table and matching records from the left.
- FULL OUTER JOIN – Returns matching and non-matching records from both tables.

**Q19. How do you find duplicate records?**

```
SELECT email, COUNT(*)
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
```

"This query identifies duplicate email addresses in the users table."

**Q20. What is the difference between DELETE, TRUNCATE and DROP?**

- DELETE – Deletes selected rows.
- TRUNCATE – Removes all rows from a table.
- DROP – Removes the complete table structure and its data.

## **4. Performance Testing**

**Q21. How do you test API performance?**

"I use performance testing tools like JMeter to check API response time, throughput and error rate.

I send multiple requests under different load conditions and analyze how the API behaves."

**Q22. What is JMeter?**

"JMeter is an open-source performance testing tool. We use it to perform load testing, stress testing and API performance testing."

**Q23. What is BlazeMeter?**

"BlazeMeter is a cloud-based performance testing platform. It helps execute scalable load tests and analyze application performance."

**Q24. What is Think Time?**

"Think time is the time gap between two user actions. It helps simulate real user behavior during performance testing."

**Q25. What is Load Testing?**

"Load testing checks how an application performs under expected user load."

**Q26. What is Stress Testing?**

"Stress testing means testing an application beyond its expected capacity to understand its behavior and identify its breaking point."

**Q27. What is Spike Testing?**

"Spike testing checks how an application behaves when there is a sudden increase or decrease in user traffic."

**Q28. What is Endurance Testing?**

"Endurance testing checks whether an application can handle continuous load for a long period without performance degradation."

**Q29. What is Throughput?**

"Throughput means the number of requests or transactions processed by the application within a specific time."

**Q30. What performance metrics do you monitor?**

"I monitor response time, throughput, RPS, error rate, CPU utilization and memory utilization."

## **5. Playwright Automation**

**Q31. What is Playwright?**

"Playwright is an automation testing tool used for web application testing. It supports Chromium, Firefox and WebKit browsers. We can use JavaScript or TypeScript to automate UI and API testing."

**Q32. What is Page Object Model (POM)?**

"POM is a design pattern where we maintain locators and page actions in separate page classes. It helps us reuse code and maintain the automation framework easily."

Example:

```
// LoginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
  }

  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
```

**Q33. What are Playwright fixtures?**

"Fixtures provide reusable setup and dependencies for test cases. Playwright provides built-in fixtures like page, context, browser and request. We can also create custom fixtures using `base.extend()`."

**Q34. What is the difference between beforeEach and fixtures?**

"beforeEach is a hook that executes before every test. Fixtures provide reusable setup and teardown functionality. Fixtures also support dependency injection and different scopes."

**Q35. What is authentication in Playwright?**

"Authentication means logging into an application and maintaining the login session. We use storageState to save cookies and local storage and reuse the session across test cases."

Example:

```
await page.context().storageState({
  path: 'LoginAuth.json'
});
```

**Q36. How do you handle sensitive passwords in Playwright?**

"I don't hardcode passwords in test scripts. I use environment variables or secure secrets management to store sensitive information. For payment testing, I use approved test credentials."

**Q37. What are Playwright hooks?**

"Hooks are used to perform setup and cleanup operations."

- beforeAll – Executes once before all tests in a describe block.
- beforeEach – Executes before every test.
- afterEach – Executes after every test.
- afterAll – Executes once after all tests in a describe block.

**Q38. What is auto-waiting in Playwright?**

"Playwright automatically waits for elements to become actionable before performing actions. It helps reduce flaky tests and avoids unnecessary hard waits."

**Q39. What is the difference between locator and XPath?**

"Locator is Playwright's recommended way to identify elements. XPath is one of the selector strategies that can be used with locators. I prefer getByRole, getByText and getByLabel wherever possible."

**Q40. How do you handle flaky tests?**

"First, I check the test failure and Playwright reports. Then I verify locators, synchronization, test data and environment issues. I use proper auto-waiting, web-first assertions and reliable test data to reduce flaky tests."

**Q41. How do you execute tests in parallel?**

Playwright runs test files in parallel using worker processes by default. We can control the number of workers using the workers option in the configuration file or the --workers command-line option. Parallel execution can reduce test execution time, provided the tests are independent.

```
workers: 6,
fullyParallel: true
```

**Q42. What is the difference between retries and workers?**

"Workers control how many tests run simultaneously. Retries rerun failed tests automatically."

**Q43. What is global setup and teardown?**

"Global setup runs once before the complete test execution. Global teardown runs once after all tests are completed. We use them for common activities like authentication, environment preparation and cleanup."

## **6. Git and CI/CD**

**Q44. How do you check modified files in Git?**

"We use git status to identify modified, deleted and untracked files."

```
git status
git diff
```

**Q45. How do you check the last commit?**

```
git log -1
```

"To see the latest commit details and changes, we use git show."

**Q46. How do you track files in Git?**

"First, I check modified files using git status. Then I review changes using git diff, stage files using git add, commit changes using git commit and push them to the remote repository."

**Q47. What is a Git branch?**

"A branch allows developers and testers to work on separate changes without affecting the main branch."

**Q48. What is a Pull Request?**

"A Pull Request is used to propose changes from one branch to another. Team members review the code before merging it."

**Q49. What is CI/CD?**

"CI/CD stands for Continuous Integration and Continuous Delivery or Deployment. It helps automate building, testing and delivering applications."

**Q50. How do you integrate Playwright with Jenkins?**

"In my project, we use Jenkins to execute Playwright automation tests. We configure Node.js, install dependencies, select the environment and execute test suites. After execution, we publish HTML or Allure reports."

**Q51. What is GitHub Actions?**

"GitHub Actions is a CI/CD platform that allows us to automate workflows directly from GitHub. We can configure workflows to execute Playwright tests whenever code is pushed or a pull request is created."

**Q52. What do you do when tests pass locally but fail in CI?**

"First, I check the CI logs and identify the error. Then I compare the local and CI environments, including Node.js version, browser version, dependencies and environment variables. I also check timeout and headless execution issues."

## **7. AI-Powered Testing**

**Q53. How do you use AI tools in automation testing?**

"I use AI tools like GitHub Copilot and ChatGPT to generate test scenarios, improve automation code, understand errors and troubleshoot failures. These tools help improve productivity, but I always review and validate the generated code."

**Q54. What is Agentic AI in testing?**

"Agentic AI means AI systems that can perform tasks with some level of independence. In testing, AI agents can help identify scenarios, generate automation scripts and analyze or repair test failures."

**Q55. What are Playwright Test Agents?**

"Playwright provides three test agents:

- Planner – Identifies what needs to be tested.
- Generator – Generates automation test scripts.
- Healer – Investigates failed tests and helps repair them."

**Q56. What is Claude Code?**

"Claude Code is an AI coding assistant that can understand project code, help write and modify automation scripts, analyze errors and support framework maintenance."

**Q57. Can we completely depend on AI-generated test cases?**

"No. AI can help generate test cases, but we need to review them against business requirements and validate the expected results. Human review is important to ensure test quality."

## **8. Agile, SDLC and STLC**

**Q58. What is SDLC?**

"SDLC stands for Software Development Life Cycle. It includes requirement gathering, design, development, testing, deployment and maintenance."

**Q59. What is STLC?**

"STLC stands for Software Testing Life Cycle. It includes requirement analysis, test planning, test case development, test environment setup, test execution and test closure."

**Q60. What is Agile methodology?**

"Agile is an iterative development approach where work is divided into smaller cycles called sprints. Developers and testers work together and deliver functionality incrementally."

**Q61. What happens in a daily stand-up meeting?**

"We discuss what we completed yesterday, what we are planning today and whether we have any blockers."

**Q62. What is Risk-Based Testing?**

"Risk-based testing means prioritizing test cases based on business impact and the probability of failure. We test critical functionalities first."

**Q63. What is Test Estimation?**

"Test estimation means estimating the time and effort required for testing activities based on requirements, complexity, test data and available resources."

## **9. AWS, Docker and Microservices**

**Q64. What AWS services have you worked with?**

"In my project, I worked with AWS services like S3, DynamoDB, Lambda, API Gateway, CloudWatch and EC2. I used them for backend validation, log monitoring and application testing."

**Q65. What is Amazon S3?**

"Amazon S3 is a storage service used to store files, documents, images and other objects."

**Q66. What is DynamoDB?**

"DynamoDB is an AWS NoSQL database. It stores data in tables using items and attributes."

**Q67. What is CloudWatch?**

"CloudWatch is an AWS monitoring service. We use it to monitor application logs, metrics and errors."

**Q68. What are microservices?**

"Microservices architecture means an application is divided into small independent services. Each service handles a specific business functionality and communicates with other services through APIs or messaging."

**Q69. How do you test microservices?**

"I test individual services through APIs, validate request and response data, check communication between services and verify database updates. I also check logs to identify failures."

**Q70. What is Docker?**

"Docker is a platform used to package applications and their dependencies into containers. It helps applications run consistently across different environments."

## **10. Important Real-Time Scenario Questions**

**Q71. What will you do if a critical defect is found before release?**

"First, I report the defect with proper steps, screenshots and logs. I inform the development team and explain the business impact. After the fix, I retest the functionality and execute related regression test cases. I recommend release only after critical issues are resolved or formally accepted."

**Q72. How do you decide whether an application is ready for release?**

"I check whether critical test cases have passed, regression testing is completed, API and backend validations are successful and there are no unresolved release-blocking defects. I prepare the test execution report and share the QA status with stakeholders."

**Q73. What will you do if an API works in Postman but fails in the UI?**

"First, I check the browser network tab and compare the UI request with the Postman request. I verify the URL, headers, authentication token, request payload and response. Then I check application logs to identify the issue."

**Q74. How do you validate UI, API and database together?**

"First, I perform an action through the UI. Then I validate the corresponding API request and response. Finally, I execute a database query to confirm whether the correct data is stored. This helps validate the complete end-to-end flow."

**Q75. How do you maintain test environments?**

"I maintain environment-specific configurations such as URLs, credentials and test data. I verify environment availability before execution and report configuration or connectivity issues."

**Q76. How do you handle test data dependencies?**

"I try to keep test cases independent. I use fixtures, API setup and reusable test data. If one test depends on another, I manage the required setup and cleanup carefully."

**Q77. What is the difference between functional and non-functional testing?**

- Functional testing checks whether the application works according to requirements.
- Non-functional testing checks performance, security, usability and reliability.

## **11. Final preparation priority**

These are the topics I recommend revising first for this particular Quality Engineer role.

## **Technical preparation checklist**

Your revision progress

# **0/26**

**Playwright and TypeScript**

POM and framework architecture

Fixtures and hooks

Authentication and storageState

API automation

Parallel execution and retries

Debugging and flaky tests

**API and Backend**

HTTP status codes

Authentication and rate limiting

SQL joins and aggregate functions

Database validation

Microservices testing

**Performance Testing**

JMeter and BlazeMeter

Think time and ramp-up

Load, stress and spike testing

RPS and throughput

Performance metrics

**CI/CD and AI**

Git commands and PR workflow

Jenkins and GitHub Actions

Docker basics

AI-assisted testing

Playwright test agents and Claude Code

**QA Process**

Test planning and estimation

Risk-based testing

RCA and defect management

Regression and release testing

Test execution reports

**One important suggestion:** Your strongest areas should be Playwright, TypeScript, POM, fixtures, API testing and AWS backend validation. Give extra preparation time to JMeter, GitHub Actions, SQL joins and JavaScript coding because these are important requirements in the JD.

Be honest about hands-on experience. It is better to explain one real project example clearly than to claim experience with a tool you haven't used.
