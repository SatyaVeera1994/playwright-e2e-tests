# **How do you handle tests that pass locally but fail in CI/CD?**

## If a test passes locally but fails in CI, I first check the Jenkins console logs to identify the exact error. Then I compare the local and CI environments, including Node.js versions, browser versions, dependencies, and test data. I also check timeout issues, headless execution, and parallel execution conflicts. Finally, I use screenshots, videos, and Trace Viewer to identify the root cause and fix it. I don't depend only on retries.

How I Troubleshoot

1. Check Logs: I check the Jenkins console logs to identify the exact error.

2. Environment: I compare the local and CI environments, including Node.js versions, browser versions, and dependencies.

3. Timeout Issues: CI servers may be slower, so I use proper timeouts and Playwright auto-waiting.

4. Headless Mode: Tests usually run in headless mode in CI, so I check for any headless-related issues.

5. Test Data: I check for test data conflicts or issues caused by sharing the same test data.

6. Parallel Execution: I check whether running multiple tests simultaneously causes any conflicts.

7. Trace Viewer: I use screenshots, videos, and Trace Viewer to identify the root cause of failures.

Interview tip: Remember this closing line:

"I identify the root cause, fix the issue, and rerun the CI pipeline to make sure the test passes successfully."

## **1. How I troubleshoot**

1. **Check Logs:** Jenkins console logs check chesi exact error identify chestanu.
2. **Environment:** Local and CI environment differences check chestanu, like Node.js version, browser version and dependencies.
3. **Timeout Issues:** CI server slow ga undochu, so proper timeouts and Playwright auto-waiting use chestanu.
4. **Headless Mode:** CI lo tests usually headless mode lo run avutayi. Headless-related issues check chestanu.
5. **Test Data:** Test data conflicts or shared test data issues unnayo check chestanu.
6. **Parallel Execution:** Multiple tests simultaneously run avvadam valla conflicts vastunnaya check chestanu.
7. **Trace Viewer:** Screenshots, videos and traces use chesi failure reason identify chestanu.

## **2. Practical Playwright Configuration**

```
import { defineConfig } from '@playwright/test';

export default defineConfig({
  retries: 2,
  workers: process.env.CI ? 2 : undefined,

  use: {
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
```

**Explanation:**

- `retries: 2` – Failed tests ki maximum 2 retries.
- `workers: 2` – CI lo 2 workers use chestundi.
- `headless: true` – Browser UI lekunda run chestundi.
- `trace` – Failure debugging kosam trace save chestundi.
- `screenshot` – Failed test screenshot save chestundi.
- `video` – Failed test video retain chestundi.

## **3. Interview Answer – Simple English**

If a test passes locally but fails in CI, I first check the Jenkins console logs to identify the exact error. Then I compare the local and CI environments, including Node.js versions, browser versions, dependencies, and test data. I also check timeout issues, headless execution, and parallel execution conflicts. Finally, I use screenshots, videos, and Trace Viewer to identify the root cause and fix it. I don't depend only on retries.

## **4. Real-Time Example**

**Interviewer:** Your test is passing locally but failing in Jenkins. What will you do?

**Answer:**

"For example, if a test fails in Jenkins because an element takes more time to load, I check the failure logs and trace. Then I use proper Playwright locators and auto-waiting instead of fixed waits. After fixing the issue, I rerun the pipeline and verify the result."

## **5. Remember These 7 Points**

| Check        | What to verify               |
| ------------ | ---------------------------- |
| Logs         | Exact error                  |
| Environment  | Node.js and browser versions |
| Dependencies | Packages installed           |
| Timeout      | Slow loading                 |
| Headless     | Browser execution            |
| Parallel     | Test data conflicts          |
| Trace        | Screenshot, video, trace     |

**Important interview line:** "I identify the root cause first, fix it, and then rerun the CI pipeline to confirm the issue is resolved."
