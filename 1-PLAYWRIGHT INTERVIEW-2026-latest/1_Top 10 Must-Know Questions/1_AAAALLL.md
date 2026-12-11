# Q1. What is Playwright and how does it fundamentally differ from Selenium?

Playwright is a modern end-to-end automation framework developed by Microsoft. It supports Chromium, Firefox, and WebKit using a single API.

“Playwright uses a persistent WebSocket connection for continuous communication with the browser, whereas Selenium uses HTTP requests for each command.

Because of this persistent connection, Playwright can listen to browser events in real time and provide advanced capabilities such as:

Auto Waiting
Network Interception
Trace Viewer
Video Recording
Faster Test Execution
Browser Event Monitoring

These features make Playwright faster, more reliable, and easier to use for modern web application testing compared to traditional automation tools.

# Q2. Auto-Waiting

## Auto Waiting is a built-in synchronization feature in Playwright. Before performing actions like click, fill, or selectOption, Playwright automatically waits until the element attached, visible, enabled, stable, and ready for interaction. This removes the need for most explicit waits and reduces test flakiness caused by timing issues, making tests more reliable and stable.

Auto-waiting reduces flaky tests and eliminates many unnecessary explicit waits.

```
await page.getByRole("button", { name: "Login" }).click();
```

# Q3. Network Interception

# Q3. How does Network Interception work in Playwright?

## Intercept - to stop or catch somebody/something that is moving from one place to another.

Network Interception in Playwright means capturing and controlling HTTP network requests and responses made by your application.
This is especially useful for API mocking, negative testing, modifying API responses, and testing UI behavior without depending on the real backend.I use page.route() to intercept network requests
page.route()
Whenever a request is made, intercept it.
route.fulfill(); = Don't call the real server. Return my own response
route.continue() = Let the original request go to the server.
route.abort(); = Sometimes we don't want a request to go to the server at all.
✅ page.route() → Intercepts Network Requests
✅ route.continue() → Send Original Request
✅ route.fulfill() → Return Mock Response
✅ route.abort() → Block Request
✅ route.fetch() → Modify Original Response
✅ Used for API Mocking and Error Testing

## import { test, expect } from "@playwright/test";

test("network interception", async ({ page }) => {

await page.route("\*\*/api/v1/fruits", async (route) => {

    await route.fulfill({
      status: 200,
      contentType: "application/json",

      body: JSON.stringify([
        {
          name: "Strawberry",
          id: 3,
        },
        {
          name: "Banana",
          id: 1,
        },
      ]),
    });

});

await page.goto("https://demo.playwright.dev/api-mocking/");

await expect(page.getByText("Strawberry")).toBeVisible();
await expect(page.getByText("Banana")).toBeVisible();

Real-time example: Backend API unavailable అయినప్పుడు mock data ఉపయోగించి UI testing చేయవచ్చు.

# Q4 Trace Viewer

Trace Viewer helps debug failed tests by showing actions, screenshots, DOM snapshots, and network activity.

Telugu: Test fail అయినప్పుడు ఏ step దగ్గర error వచ్చింది, ఆ సమయంలో page ఎలా ఉంది అనేది Trace Viewer ద్వారా తెలుసుకోవచ్చు.

```
npx playwright test --trace on
```

Real-time example: CI pipeline లో test fail అయితే trace open చేసి failure reason తెలుసుకోవచ్చు.

# Q5. Video Recording

Playwright can record videos of test execution, which helps us investigate failures.

Telugu: Test execution సమయంలో browser actions ని video రూపంలో record చేసి, failures ని analyze చేయవచ్చు.

```
// playwright.config.ts
use: {
  video: "retain-on-failure",
},
```

Real-time example: Login test CI లో fail అయితే recorded video చూసి problem identify చేయవచ్చు.

# Q6. Faster Test Execution:

### Playwright improves execution speed through parallel execution, reusable authentication state, and avoiding unnecessary waits.

Telugu: Parallel execution, authentication state reuse, unnecessary waits తొలగించడం ద్వారా test execution time తగ్గించవచ్చు.

```
// playwright.config.ts
export default defineConfig({
  workers: 4,
  fullyParallel: true,
});
```

Real-time example: 400 tests ని multiple workers లేదా CI shards లో run చేసి regression execution time తగ్గించవచ్చు. Actual time tests మీద ఆధారపడి ఉంటుంది.

# Q7. Browser Event Monitoring;

## Playwright allows us to listen to browser events such as console messages, failed requests, dialogs, and page errors.

Telugu: Browser లో console errors, failed requests, alerts వంటి events ని monitor చేయవచ్చు.

```
page.on("console", (msg) => {
  console.log("Console:", msg.text());
});

page.on("requestfailed", (request) => {
  console.log("Failed request:", request.url());
});

page.on("pageerror", (error) => {
  console.log("Page error:", error.message);
});
```

Real-time example: Application లో API request fail అయినా లేదా JavaScript error వచ్చినా, దాన్ని identify చేసి debugging చేయవచ్చు.

### Quick interview revision

| Topic                    | Remember this                             |
| ------------------------ | ----------------------------------------- |
| Auto-Waiting             | Automatically waits for actionability     |
| Network Interception     | Mock or control API requests              |
| Trace Viewer             | Debug failed tests                        |
| Video Recording          | Review test execution                     |
| Faster Execution         | Parallel workers and sharding             |
| Browser Event Monitoring | Monitor console, network, and page errors |

# Q8. How do you run Playwright tests in parallel?

Playwright to execute multiple tests simultaneously using worker processes by default. We can control the number of workers using the workers option in the configuration file or the --workers command-line option. Parallel execution can reduce test execution time, provided the tests are independent. This helps reduce execution time.

# Q10. What is Sharding in Playwright?

Sharding means dividing the complete test suite into multiple groups. Each group is called a shard. We can run these shards independently on different machines or CI/CD pipeline jobs to reduce overall execution time.

# Q11. What is the difference between Parallel Execution and Sharding?

Parallel execution runs multiple tests simultaneously using workers within a test run. Sharding divides the complete test suite into separate groups and runs them independently. We can also combine both to improve execution speed.

7. Quick Memory Trick

- Workers = Parallel Execution
- Shards = Divide Test Suite
- Workers + Shards = Faster CI/CD execution

Example: we have 100 test cases

We divide them into 4 shards:
Explanation:

- 1/4 – Run first shard out of 4.
- 2/4 – Run second shard out of 4.
- 3/4 – Run third shard out of 4.
- 4/4 – Run fourth shard out of 4.
  Sharding – 4 independent groups
  Separate run
  Shard 1--->Tests 1–25
  Separate run
  Shard 2--->Tests 26–50
  Separate run
  Shard 3--->Tests 51–75
  Separate run
  Shard 4--->Tests 76–100

# Q12 How do you handle tests that pass locally but fail in CI/CD?

## How I troubleshoot

1. Check Logs: I check the Jenkins console logs to identify the exact error.

2. Environment: I compare the local and CI environments, including Node.js versions, browser versions, and dependencies.

3. Timeout Issues: CI servers may be slower, so I use proper timeouts and Playwright auto-waiting.

4. Headless Mode: Tests usually run in headless mode in CI, so I check for any headless-related issues.

5. Test Data: I check for test data conflicts or issues caused by sharing the same test data.

6. Parallel Execution: I check whether running multiple tests simultaneously causes any conflicts.

7. Trace Viewer: I use screenshots, videos, and Trace Viewer to identify the root cause of failures.

## "I identify the root cause, fix the issue, and rerun the CI pipeline to make sure the test passes successfully.

## If a test passes locally but fails in CI, I first check the Jenkins console logs to identify the exact error. Then I compare the local and CI environments, including Node.js versions, browser versions, dependencies, and test data. I also check timeout issues, headless execution, and parallel execution conflicts. Finally, I use screenshots, videos, and Trace Viewer to identify the root cause and fix it. I don't depend only on retries.

1. Check Logs: Jenkins console logs check chesi exact error identify chestanu.
2. Environment: Local and CI environment differences check chestanu, like Node.js version, browser version and dependencies.
3. Timeout Issues: CI server slow ga undochu, so proper timeouts and Playwright auto-waiting use chestanu.
4. Headless Mode: CI lo tests usually headless mode lo run avutayi. Headless-related issues check chestanu.
5. Test Data: Test data conflicts or shared test data issues unnayo check chestanu.
6. Parallel Execution: Multiple tests simultaneously run avvadam valla conflicts vastunnaya check chestanu.
7. Trace Viewer: Screenshots, videos and traces use chesi failure reason identify chestanu.

## Answer:

"For example, if a test fails in Jenkins because an element takes more time to load, I check the failure logs and trace. Then I use proper Playwright locators and auto-waiting instead of fixed waits. After fixing the issue, I rerun the pipeline and verify the result.

# Q3. What are Playwright Fixtures and why are they better than beforeEach()?

Playwright fixtures provide reusable setup and dependencies to tests. Playwright has built-in fixtures like page, context, and request, and we can create custom fixtures using base.extend(). Fixtures are useful for common setup such as authentication, page objects, and API clients. They also support different scopes like test and worker.

page
context
browser
browserName
request

# import { test as base, expect, Page } from '@playwright/test';

type MyFixtures = {
loggedInPage: Page;
};

export const test = base.extend<MyFixtures>({
loggedInPage: async ({ page }, use) => {

    await page.goto('https://example.com/login');

    await page.fill('#username', 'admin');

    await page.fill('#password', 'admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    await use(page);

}
});

export { expect };

# dashboard.spec.ts

import { test, expect } from './fixtures';

test('Dashboard Test', async ({ loggedInPage }) => {

await expect(
loggedInPage.getByText('Dashboard')
).toBeVisible();

});

---

# Q4. What is the difference between Browser, Context, and Page?

## . Simple English Answer

Browser is the actual browser instance.

BrowserContext is an isolated session with separate cookies and local storage like an Incognito window.

Page is a browser tab where we perform actions.

One browser can contain multiple contexts, and one context can contain multiple pages.

This helps us test multiple users with separate sessions.

Interview English answer:
Browser is the running browser instance. BrowserContext provides an isolated session with separate cookies and local storage. Page represents a single tab inside a context. Playwright reuses the browser while keeping test sessions isolated.

# Q5.. What is storageState() in Playwright?

👨‍💼 Interview Question
What is storageState()? Why do we use it?
✅ Interview Answer (English)
storageState() is a Playwright feature used to save the browser's authenticated session into a JSON file. It stores cookies, local storage, and other session information. Instead of logging in before every test, we log in once, save the storage state, and reuse it across multiple tests. This significantly reduces test execution time.

✅ Interview Answer (Telugu)
storageState() అనేది Playwright లో Browser Login Session ని JSON file లో save చేసే feature.
ఇందులో Cookies, Local Storage మరియు Authentication details save అవుతాయి.
ప్రతి test లో login చేయకుండా, ఒకసారి login చేసి session ని save చేసి, అన్ని tests లో అదే session ని reuse చేస్తాం.
దీని వల్ల execution time తగ్గుతుంది మరియు tests వేగంగా run అవుతాయి.

# Q6. How does Global Setup work and what should you put in it?

## 4. Simple English Answer

Global Setup runs once before all tests.

It is mainly used for:

- Login
- Storage State Creation
- Environment Checks
- Test Data Setup

Instead of performing these actions in every test, we do them once and reuse the results.

This makes execution faster and more efficient.

## 5. English Interview Answer

Global Setup is a Playwright feature that runs once before the entire test suite starts.

It is commonly used for suite-level initialization tasks such as authentication, environment validation, test data creation, and health checks.

One of the most common use cases is generating storage state files. Instead of logging in before every test, we perform login once in Global Setup and reuse the saved authentication state across all tests.

In my project, I implemented Global Setup to generate authentication states for multiple user roles and perform environment health checks before test execution. This reduced execution time significantly and prevented unnecessary test failures when environments were unavailable.

Global Setup should contain only shared initialization logic and should not contain test-specific validations or assertions

## code

## const { chromium } = require("@playwright/test");

async function globalSetup() {
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page = await context.newPage();

const platform = process.env.PLATFORM;
let tld = "net";

let email;
let password;
if (platform === "yotta-qqa") {
email = "yotta-qa@gmail";
password = "jikmkii";
} else if (platform === "priya-qa") {
email = "priya-qa@gmail.com";
password = "5mijijijt";

}

try {
await page.goto(`https://portal.${platform}.yottacloud.${tld}/login`, {
timeout: 60000,
});
await page.getByLabel("Enter your email").fill(email);
await page.getByLabel("Enter your password").fill(password);
await page.getByRole("button", { name: "SIGN IN" }).click();

    // Wait until the home page loads successfully
    await page.waitForURL(`https://portal.${platform}.yottacloud.${tld}/home`, {
      timeout: 60000,
    });
    await page.context().storageState({ path: "./LoginAuth.json" });

} catch (error) {
console.error("Error during global setup:", error);
} finally {
await browser.close();
}
}

module.exports = globalSetup;

## playwright.config.js

## export default defineConfig({

timeout: 900000,
globalSetup: "./global-setup.js",

use: {
baseURL: config.endpoints.portal,
trace: "on-first-retry",
storageState: "./LoginAuth.json",
},
)}

# Playwright Interview Questions — తెలుగులో

## Q8. What is the difference between Browser, Context, and Page?

Browser is the actual browser instance.

BrowserContext is an isolated session with separate cookies and local storage like an Incognito window.

Page is a browser tab where we perform actions.

One browser can contain multiple contexts, and one context can contain multiple pages.

This helps us test multiple users with separate sessions.

## Q9. What are the different timeout types in Playwright, and how are they configured?

Interview English answer:

Playwright has five timeout types: test timeout, action timeout, navigation timeout, assertion timeout, and global timeout. We can configure them in the Playwright configuration file or set a timeout for a specific operation. They help control how long tests wait before failing.

తెలుగులో ప్రశ్న: Playwrightలో ఎన్ని రకాల timeouts ఉంటాయి? వాటిని ఎలా configure చేస్తాము?

Timeout అంటే ఒక పని పూర్తవడానికి ఎంత సమయం వరకు వేచి ఉండాలో నిర్ణయించే గడువు.

| Timeout            | తెలుగులో అర్థం                                    |
| ------------------ | ------------------------------------------------- |
| Test timeout       | ఒక test మొత్తం పూర్తవడానికి సమయం                  |
| Action timeout     | Click, fill వంటి ఒక్క action కోసం వేచి ఉండే సమయం  |
| Navigation timeout | ఒక page load లేదా navigation కోసం వేచి ఉండే సమయం  |
| Assertion timeout  | Expected condition నిజమవుతుందా అని వేచి ఉండే సమయం |
| Global timeout     | మొత్తం test suite run కోసం గరిష్ఠ సమయం            |

Example:

```
import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 30000,

  expect: {
    timeout: 5000
  },

  use: {
    actionTimeout: 10000,
    navigationTimeout: 30000
  },

  globalTimeout: 3600000
});
```

- `30000` = 30 seconds
- `5000` = 5 seconds
- `3600000` = 1 hour

Real-time example: Login button click చేసినప్పుడు 10 secondsలో action పూర్తి కాకపోతే, action timeout error రావచ్చు.

## Q10. How does Playwright achieve auto-waiting, and what makes locators resilient?

## Interview English answer:

Playwright provides auto-waiting before actions. It checks whether an element is attached, visible, stable, enabled, and able to receive events. Locators are resilient because they locate elements when actions are performed .
and can handle DOM re-renders more reliably.

తెలుగులో ప్రశ్న: Playwrightలో Auto-waiting ఎలా పనిచేస్తుంది? Locators ఎందుకు reliableగా ఉంటాయి?

Auto-waiting అంటే: ప్రతి action ముందు element ఉపయోగించడానికి సిద్ధంగా ఉందో Playwright స్వయంగా వేచి చూస్తుంది.

ఉదాహరణకు, button:

- DOMలో ఉండాలి.
- Visibleగా ఉండాలి.
- కదలకుండా stableగా ఉండాలి.
- Enabledగా ఉండాలి.
- Click eventను స్వీకరించగలగాలి.

```
await page.getByRole('button', { name: 'Submit' }).click();
```

ఇక్కడ button click చేయడానికి సిద్ధంగా లేకపోతే Playwright తగినంత సమయం వేచి చూస్తుంది. కాబట్టి ప్రతి చోట `waitForTimeout()` పెట్టాల్సిన అవసరం ఉండదు.

Resilient locator అంటే: UI మళ్లీ render అయినప్పుడు locator elementను తిరిగి కనుగొనడానికి ప్రయత్నిస్తుంది. పాత element referenceపై ఆధారపడటం తగ్గుతుంది.

Real-time example: React applicationలో Submit button మళ్లీ render అయినా, సరైన locator ద్వారా Playwright buttonను మళ్లీ గుర్తించగలదు.

## Q11 . How do you run tests in parallel, and how do you control the number of workers?

Interview English answer:

Playwright runs test files in parallel using worker processes by default. We can control the number of workers using the workers option in the configuration file or the --workers command-line option. Parallel execution can reduce test execution time, provided the tests are independent.

## npx playwright test --workers=4

Real-time example: 20 independent test files ఉంటే, 4 workers వాటిని విభజించుకుని run చేయగలవు. అయితే ఒకేసారి ఎన్ని files run అవుతాయో workers సంఖ్యపై ఆధారపడి ఉంటుంది.

తెలుగులో ప్రశ్న: Testsను parallelగా ఎలా run చేస్తాము? Workers సంఖ్యను ఎలా control చేస్తాము?

Parallel execution అంటే: అనేక test filesను ఒకేసారి run చేయడం.

Worker అంటే: Testsను execute చేసే ప్రత్యేక Node.js process.

```
import { defineConfig } from '@playwright/test';

export default defineConfig({
  workers: 4
});
```

Terminalలో:

```
npx playwright test --workers=4
```

- `--workers=4` — గరిష్ఠంగా 4 workersతో run చేస్తుంది.
- `--workers=1` — ఒక్క workerతో run చేస్తుంది.
- `--workers=50%` — అందుబాటులో ఉన్న logical CPU coresలో 50% ఆధారంగా workersను నిర్ణయిస్తుంది.

Default configurationలో సాధారణంగా వేర్వేరు test files వేర్వేరు workersలో run అవుతాయి. ఒకే fileలో tests సాధారణంగా వరుసగా run అవుతాయి, `fullyParallel` లేదా ప్రత్యేక parallel mode configure చేయకపోతే.

Real-time example: 20 independent test files ఉంటే, 4 workers వాటిని విభజించుకుని run చేయగలవు. అయితే ఒకేసారి ఎన్ని files run అవుతాయో workers సంఖ్యపై ఆధారపడి ఉంటుంది.

## Q11. How do you handle multiple tabs or popup windows?

Interview English Answer:

“I handle multiple tabs using the page event on the BrowserContext and popup windows using the popup event on the current page. I wait for the event and capture the new Page object, then perform actions and assertions on the new page.”

## interview point

Multiple tabs కోసం:
const newPagePromise = context.waitForEvent("page");
await page1.getByText("Blogs").first().click();
const newPage = await newPagePromise;

Popup కోసం:
const popupPromise = page1.waitForEvent("popup");
await page1.getByText("Blogs").first().click();
const popup = await popupPromise;

## test.only("handle multiplle windows2", async ({}) => {

const browser = await chromium.launch();
const context = await browser.newContext();
const page1 = await context.newPage();

await page1.goto("https://www.hdfc.com/");

const pagePromise = context.waitForEvent("page");
await page1.getByText("Blogs").first().click();
const newpage = await pagePromise;
await newpage.getByRole("button", { name: "CONTINUE" }).click();
//<button class="btn btn-default disclaimer-btn" id="close-disclaimer" type="button"> CONTINUE </button>
//<a href="/blog" target="_blank">Blogs</a>
await page1.close();
await context.close();
await browser.close();
});

తెలుగులో ప్రశ్న: ఒకేసారి అనేక browser tabs లేదా popup windowsను ఎలా handle చేస్తాము?

ఒక applicationలో button click చేసినప్పుడు కొత్త tab open అయితే, ఆ tabను Playwrightలో capture చేయాలి.

Code:

```
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.click('#open-new-tab')
]);

await newPage.waitForLoadState();
```

Code అర్థం:

- `context.waitForEvent('page')` — కొత్త tab కోసం వేచి ఉంటుంది.
- `page.click()` — కొత్త tab open చేసే buttonను click చేస్తుంది.
- `Promise.all()` — రెండింటినీ కలిపి నిర్వహిస్తుంది.
- `newPage` — కొత్త tabకు సంబంధించిన Page object.

Real-time example: మీ applicationలో “View Invoice” button click చేస్తే invoice కొత్త tabలో open అవుతుంది. ఆ tabలో invoice details verify చేయవచ్చు.

Interview English answer:

I handle multiple tabs using the page event on BrowserContext and popup windows using the popup event on the current page. I wait for the event and capture the new Page object, then perform actions and assertions on the new page.

## Q6. How do you interact with elements inside an iframe?

How do you handle iframes in Playwright?

“In Playwright, I handle iframes using `frameLocator()`, `page.frame()`, and `contentFrame()`. These methods help us locate and interact with elements inside an iframe.”

### 1. Using `frameLocator()` (Most commonly used)

```
await page.frameLocator('iframe#myframe')
    .locator('button').click();
```

- It locates the iframe using its selector.
- It finds the button inside the iframe and clicks it.
- It automatically handles waiting for the element.

### 2. Using `page.frame()`

```
const frame = page.frame({ name: 'frameName' });
await frame.locator('button').click();
```

- It locates a frame using its name.
- We can interact with elements inside that frame.

### 3. Using `contentFrame()`

```
const iframeElement = page.locator('iframe#myframe');
const frame = await iframeElement.contentFrame();

await frame.locator('button').click();
```

- It gets the frame associated with an iframe element.
- We can then locate and interact with elements inside it.

Interview tip: I generally prefer `frameLocator()` because it is simple, readable, and supports Playwright's auto-waiting.

తెలుగులో ప్రశ్న: Iframe లోపల ఉన్న elementsతో ఎలా interact చేస్తాము?

Iframe అంటే ఒక webpageలో మరో webpageను చూపించే ప్రాంతం.

ఉదాహరణకు, payment gateway లేదా embedded login form iframeలో ఉండవచ్చు.

Code:

```
await page
  .frameLocator('#paymentFrame')
  .getByRole('button', { name: 'Pay Now' })
  .click();
```

సులభమైన వివరణ:

- `frameLocator('#paymentFrame')` — iframeను గుర్తిస్తుంది.
- `getByRole()` — iframeలోని buttonను గుర్తిస్తుంది.
- `click()` — ఆ buttonను click చేస్తుంది.

Interview English answer:

I use frameLocator() to interact with elements inside an iframe. It allows me to locate and perform actions on elements within the frame without manually switching the frame context.

## Q7. What is the difference between `toBeAttached()` and `toBeVisible()`?

Interview English answer:

## toBeAttached() checks whether an element exists in the DOM. toBeVisible() checks whether the element is visible to the user. An element can be attached to the DOM but still be hidden.

తెలుగులో ప్రశ్న: `toBeAttached()` మరియు `toBeVisible()` మధ్య తేడా ఏమిటి?

| `toBeAttached()`                     | `toBeVisible()`                            |
| ------------------------------------ | ------------------------------------------ |
| Element DOMలో ఉందో చూస్తుంది.        | Element కనిపిస్తోందో చూస్తుంది.            |
| Element hiddenగా ఉన్నా pass కావచ్చు. | Element visibleగా ఉండాలి.                  |
| DOM presenceను verify చేస్తుంది.     | Userకు కనిపించే స్థితిని verify చేస్తుంది. |

Code:

```
await expect(locator).toBeAttached();

await expect(locator).toBeVisible();
```

Real-time example: ఒక accordion panel DOMలో ఉంది కానీ ప్రస్తుతం closedగా ఉంది అనుకుందాం.

- `toBeAttached()` pass కావచ్చు.
- `toBeVisible()` fail అవుతుంది, ఎందుకంటే panel కనిపించడం లేదు.

Interview English answer:

toBeAttached() checks whether an element exists in the DOM. toBeVisible() checks whether the element is visible to the user. An element can be attached to the DOM but still be hidden.

## Q9. What is the Page Object Model (POM), and why is it recommended?

### "Page Object Model is a design pattern where each web page is created as a separate class. The page class contains locators and reusable methods. Test cases call these methods instead of directly using locators. This improves readability, reusability, and maintenance. If a locator changes, I update it only in the page class, making the framework easy to maintain."

## Q10. How do you run a specific test file, test, or tag from the command line?

## I use command-line options to execute specific tests. I can specify a test file, use -g to filter by test name, use --grep to run tagged tests, and use --project to run tests on a specific browser.

తెలుగులో ప్రశ్న: ఒక నిర్దిష్ట test file, test name లేదా tagను మాత్రమే ఎలా run చేస్తాము?

Playwrightలో command line options ద్వారా కావలసిన testsను మాత్రమే run చేయవచ్చు.

| అవసరం                                | Command                                              |
| ------------------------------------ | ---------------------------------------------------- |
| ఒక test file run చేయడం               | `npx playwright test tests/login.spec.js`            |
| Test name ఆధారంగా run చేయడం          | `npx playwright test -g "should login successfully"` |
| `@smoke` tag ఉన్న tests              | `npx playwright test --grep @smoke`                  |
| `@slow` tag ఉన్న testsను మినహాయించడం | `npx playwright test --grep-invert @slow`            |
| Chromiumలో మాత్రమే run చేయడం         | `npx playwright test --project=chromium`             |

Tag example:

```
import { test } from '@playwright/test';

test('login works @smoke', async ({ page }) => {
  await page.goto('/login');
});
```

ఇక్కడ `@smoke` అనేది test titleలో పెట్టిన tag. `--grep @smoke` ఉపయోగించినప్పుడు ఆ tagకు match అయ్యే testsను run చేయవచ్చు.

Interview English answer:

I use command-line options to execute specific tests. I can specify a test file, use -g to filter by test name, use --grep to run tagged tests, and use --project to run tests on a specific browser.

## ఈ రోజు నేర్చుకున్న ముఖ్యమైన points

మీరు స్వయంగా గుర్తు చేసుకుంటున్నప్పుడు సమాధానాలను తెరవండి.

Q1. Browser, Context, Page

Q2. Timeouts

Q3. Auto-waiting

Q4. Workers

Q5. Multiple tabs

Q6. Iframe

Q7. Attached vs Visible

Q8. API testing

Q9. POM

Q10. Specific tests

## Q8. How does Playwright support API testing and network interception?

Playwright supports API testing through APIRequestContext, which allows us to send HTTP requests and validate responses without opening a browser. We use page.route() to intercept, modify, or mock network requests during UI testing.
