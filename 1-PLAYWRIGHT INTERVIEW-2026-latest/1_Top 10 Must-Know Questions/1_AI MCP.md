https://chatgpt.com/c/6b1bc17e-6fe8-83ec-bfae-6cd50d154495

## How do you generate automation test cases using AI and Playwright MCP?

"First, I create a Playwright TypeScript project. Then I configure GitHub Copilot Agent mode and install Playwright MCP.

I create a context.md file containing project rules, locator strategies, and POM guidelines.

Next, I provide manual test scenarios in simple English. The AI agent uses Playwright MCP to inspect the live application, identify locators, and generate automation scripts.

Finally, it executes the tests, investigates failures, updates the code, and reruns the tests."
Finally, I review the generated code, verify the locators and assertions, make necessary changes, and ensure the tests are working as expected.

"First, I create a context file with project rules. Then I switch GitHub Copilot to Agent mode, attach the context file, and provide manual test scenarios. The agent uses Playwright MCP to inspect the browser, generate test scripts, execute them, and investigate failures. Finally, I review the generated code, verify the locators and assertions, make necessary changes, and ensure the tests are working as expected."

Interview Answer

## "OpenAI Platform is a developer platform where we can create API keys, access AI models, monitor API usage, and integrate AI capabilities into our applications."

తెలుగులో: OpenAI Platform అనేది API keys create చేసి, AI models ని మన applications మరియు automation frameworks లో integrate చేయడానికి ఉపయోగించే developer platform.

# **1. Core AI Concepts**

### 1. LLM (Large Language Model)\*\*

### "LLM is the brain of AI. It understands user prompts and generates code or responses based on the given instructions."

### 2. AI Agent\*\*

### "An AI Agent executes tasks based on instructions. It can create files, run commands, and interact with browsers."

### 3. MCP (Model Context Protocol)\*\*

### "Playwright MCP connects AI agents with the browser. It helps AI inspect webpage elements and perform browser automation."

### 4. Instruction vs Prompt

### "An instruction is a simple command, whereas a prompt provides detailed information about the task and expected output."

### 5. Context

## "Context provides project-specific information and rules to AI so it can generate code according to our framework standards.

## 6. Skill

Simple English:

A Skill is a reusable capability that helps an AI agent perform a specific task.

For example, Playwright provides three AI Test Agents:

- Planner: Identifies what to test.
- Generator: Creates automation test scripts.
- Healer: Investigates failures and helps fix broken tests.
  Interview Answer:

## "A Skill is a reusable capability that helps an AI agent perform specific tasks. For example, Playwright has Planner, Generator, and Healer agents."

LLM is the brain of AI. It understands our English questions and generates code or answers. But it cannot directly open a browser or access local files by itself.

**Telugu:**

LLM అనేది AI కి brain లాంటిది.

మన English questions అర్థం చేసుకొని code లేదా answers generate చేస్తుంది.

కానీ స్వయంగా browser open చేయలేదు, local files access చేయలేదు.

**Examples:** GPT, Claude, Gemini, DeepSeek.

**Interview Answer:**

"LLM is the brain of AI. It understands user prompts and generates code or responses based on the given instructions."

### 2. AI Agent\*\*

### "An AI Agent executes tasks based on instructions. It can create files, run commands, and interact with browsers."

An AI Agent is an executor. It takes instructions from the LLM and performs actual tasks like creating files, running commands, and interacting with browsers.

**Telugu:**

AI Agent అనేది executor లేదా worker లాంటిది.

LLM ఇచ్చిన instructions ఆధారంగా actual పనులు చేస్తుంది.

ఉదాహరణకు:

- Files create చేస్తుంది.
- Code generate చేస్తుంది.
- Commands execute చేస్తుంది.
- Browser interact చేస్తుంది.
- Tests run చేస్తుంది.

**Example:** GitHub Copilot Agent Mode, Claude Code.

**Interview Answer:**

"An AI Agent executes tasks based on instructions. It can create files, run commands, and interact with browsers."

### 3. MCP (Model Context Protocol)\*\*

### "Playwright MCP connects AI agents with the browser. It helps AI inspect webpage elements and perform browser automation."

**Simple English:**

MCP is a bridge between AI agents and external tools. Playwright MCP connects AI agents with the browser so they can inspect webpages and perform browser actions.

**Telugu:**

MCP అనేది AI Agent కి external tools కి మధ్య bridge లాగా పనిచేస్తుంది.

Playwright MCP ద్వారా AI Agent browser తో connect అవుతుంది.

దీని ద్వారా:

- Browser open చేయవచ్చు.
- Webpage inspect చేయవచ్చు.
- Elements identify చేయవచ్చు.
- Browser actions perform చేయవచ్చు.

**Interview Answer:**

"Playwright MCP connects AI agents with the browser. It helps AI inspect webpage elements and perform browser automation."

## **Easy Difference – LLM vs Agent vs MCP**

**LLM**

Brain

Understands the prompt and generates instructions.

Telugu: ఏం చేయాలో అర్థం చేసుకుంటుంది.

**Agent**

Worker

Executes tasks and creates files.

Telugu: పనులు చేస్తుంది.

**MCP**

Connector

Connects the agent to external tools.

Telugu: Tools తో connect చేస్తుంది.

# **2. Project & Environment Setup**

ఈ section లో Playwright MCP project ఎలా setup చేయాలో చూద్దాం.

### **Step 1. Create a Fresh Project**

**Simple English:**

Create a new folder called `playwright_mcp` and open it in VS Code.

**Telugu:**

మొదట `playwright_mcp` అనే కొత్త folder create చేసి VS Code లో open చేయాలి.

### **Step 2. Connect GitHub Copilot**

**Simple English:**

Sign in to GitHub Copilot using your GitHub account. Activate Copilot and use Agent mode.

**Telugu:**

GitHub account తో Copilot కి sign in అవ్వాలి. తర్వాత Agent mode activate చేయాలి.

### **Step 3. Install Playwright**

**Simple English:**

Open the VS Code terminal and run the following command to initialize a Playwright project.

**Telugu:**

VS Code terminal open చేసి Playwright project initialize చేయాలి.

```
npm init playwright@latest
```

Select:

- TypeScript
- Tests folder

### **Step 4. Install Playwright MCP Server**

**Simple English:**

Install the Playwright MCP server in VS Code. It allows AI agents to interact with the browser.

**Telugu:**

VS Code లో Playwright MCP server install చేయాలి. దీని ద్వారా AI Agent browser తో interact అవుతుంది.

### **Step 5. Verify MCP**

**Simple English:**

Check the `mcp.json` file or open Configure Tools in Copilot Chat to verify the MCP server configuration.

**Telugu:**

MCP సరిగ్గా configure అయిందో లేదో `mcp.json` లేదా Copilot Chat లో Configure Tools ద్వారా check చేయవచ్చు.

# **3. How the Workflow Operates**

ఈ section చాలా important. AI తో automation test ఎలా create చేయాలో చూద్దాం.

[Zero-Friction Test Automation: AI + Playwright + MCP + Copilot in VS Code | by Nipuni Dinushika | Medium](https://images.openai.com/static-rsc-4/9pp2IBQ0I-zXu2GatYYhbf6C3zTGuCQqwl0rG9t5wyMbjhfrhEkxG84vNYZKetF4lNgKrDnvPqMBNrjd7vRlGHJ0f8dcmyC_vs1VfW8Eg-pl7VpqvLd65HJ_RcByqvs-dw0_Xqy-vf8N7bisINlyJpnlx5ePsSHIn2rKOFjJmU8?purpose=inline)

[medium.com](https://medium.com/%40nipunidinushika980/zero-friction-test-automation-ai-playwright-mcp-copilot-in-vs-code-8a6358249207?utm_source=chatgpt.com)

### **Step 1. Create a Context File**

**Simple English:**

Create a `context.md` file. It contains project rules and instructions for the AI agent.

**Telugu:**

మొదట `context.md` అనే file create చేయాలి.

ఈ file లో AI కి project rules and coding instructions ఇస్తాం.

**Context file contains:**

1. Always open the real browser first.
2. Identify actual webpage locators.
3. Prefer `getByRole()` and `getByText()`.
4. Avoid unnecessary XPath and hard-coded waits.
5. Follow project coding standards.
6. Run tests and investigate failures.

**Example context.md:**

```

# Playwright Automation Rules

1. Use TypeScript.
2. Follow Page Object Model.
3. Use Playwright built-in locators.
4. Prefer getByRole() and getByText().
5. Avoid hard-coded waits.
6. Inspect the real browser before selecting locators.
7. Execute the generated test.
8. Investigate failures and fix the issues.
9. Rerun the test after fixing.

```

### **Step 2. Configure Copilot Chat**

**Simple English:**

Open GitHub Copilot Chat. Change the mode from Ask to Agent and select the model from the model dropdown.

**Telugu:**

GitHub Copilot Chat open చేయాలి.

- Ask mode బదులుగా Agent mode select చేయాలి.
- Model dropdown లో available model select చేయాలి.

### **Step 3. Attach Context & Provide Test Steps**

**Simple English:**

Attach the `context.md` file and provide manual test steps with the application URL and expected results.

**Telugu:**

`context.md` file ని Copilot Chat లో attach చేయాలి.

తర్వాత మన manual test steps, application URL, expected results ఇవ్వాలి.

**Example Prompt:**

```

Open the application:
https://example.com

Create a Playwright login test.

Test scenarios:
1. Verify valid login.
2. Verify invalid login.
3. Verify error message for invalid credentials.

Follow context.md rules.
Use TypeScript and Playwright.
Execute the tests and investigate failures.

```

### **Step 4. Execution & Auto-Healing**

**Simple English:**

The AI Agent opens the browser, inspects the application, creates the `.spec.ts` file, executes the test, and investigates failures. It can update the code and rerun the test.

**Telugu:**

AI Agent ఈ steps follow అవుతుంది:

1. Browser open చేస్తుంది.
2. Application navigate చేస్తుంది.
3. Elements inspect చేస్తుంది.
4. `.spec.ts` file create చేస్తుంది.
5. Test execute చేస్తుంది.
6. Failure వస్తే investigate చేస్తుంది.
7. Code update చేసి మళ్లీ run చేస్తుంది.

**Interview Answer:**

"First, I create a context file with project rules. Then I switch GitHub Copilot to Agent mode, attach the context file, and provide manual test scenarios. The agent uses Playwright MCP to inspect the browser, generate test scripts, execute them, and investigate failures."

# **4. Advanced Test Patterns**

### **1. Page Object Model (POM)**

[Optimizing End-to-End Testing with Playwright: A Practical Guide](https://images.openai.com/static-rsc-4/Qe9LTbsDrzrvxZAeklwZt9qLv5nqStvoAhBk5J5zpjP35tAuf0gsaIhPAN6EyV3AanRx-7RUVPCG7C5spekV2P-zajN-e0O0HBLWvrvRi500RS5uEEAS0eSo38GtPvReQZ5lHq1hEHTjA-Qn9-p40DclvXCaqeWACeu6cSNpIp4?purpose=inline)

[dsheiko.com](https://dsheiko.com/weblog/optimizing-end-to-end-testing-with-playwright/?utm_source=chatgpt.com)

**Simple English:**

POM is a design pattern where we separate page locators and methods into different classes.

The AI Agent can automatically create a `pages/` folder and generate page classes.

**Telugu:**

POM అంటే locators మరియు methods ని separate page classes లో maintain చేయడం.

AI Agent automatically:

- `pages/` folder create చేస్తుంది.
- `LoginPage.ts` create చేస్తుంది.
- `PimPage.ts` create చేస్తుంది.
- Test file లో page classes import చేస్తుంది.

**Example folder structure:**

```
playwright_mcp/
│
├── pages/
│   ├── LoginPage.ts
│   └── PimPage.ts
│
├── tests/
│   └── login.spec.ts
│
└── playwright.config.ts
```

**Interview Answer:**

"Using POM, we separate locators and page methods into individual page classes. AI agents can generate this structure based on context file instructions."

### **2. Data-Driven Testing (DDT)**

**Simple English:**

Data-Driven Testing means executing the same test with multiple sets of test data from external files like CSV, JSON, or Excel.

**Telugu:**

ఒకే test ని different test data తో execute చేయడాన్ని Data-Driven Testing అంటారు.

ఉదాహరణకు:

- Valid username and password.
- Invalid username and password.
- Empty username and password.

ఈ data ని CSV file లో maintain చేయవచ్చు.

**Example CSV:**

```
username,password,expected
admin,admin123,success
wrong,wrong123,failure
,admin123,failure
```

**Example Playwright Code:**

```

import { test, expect } from '@playwright/test';

const loginData = [
  { username: 'admin', password: 'admin123' },
  { username: 'wrong', password: 'wrong123' }
];

for (const data of loginData) {
  test(`Login test for ${data.username}`, async ({ page }) => {
    await page.goto('https://example.com/login');

    await page.getByLabel('Username').fill(data.username);
    await page.getByLabel('Password').fill(data.password);
    await page.getByRole('button', { name: 'Login' }).click();
  });
}

```

_Note: This code illustrates data-driven execution using an array. The video demonstrates reading external CSV data using the `csv-parse` package._

**Interview Answer:**

"Data-Driven Testing allows us to execute the same test with multiple data sets. We can store test data in CSV, JSON, or Excel files and reuse it in our Playwright tests."

# **5. Important Comparison Table**

| Component    | Role                   | Example        |
| ------------ | ---------------------- | -------------- |
| LLM          | Understands prompts    | GPT, Claude    |
| Agent        | Executes tasks         | Copilot Agent  |
| MCP          | Connects AI to browser | Playwright MCP |
| Context File | Defines project rules  | context.md     |

# **6. Real-Time Example – Remember This**

Suppose interviewer asks:

**How do you generate automation test cases using AI and Playwright MCP?**

You can explain like this:

"First, I create a Playwright TypeScript project. Then I configure GitHub Copilot Agent mode and install Playwright MCP.

I create a context.md file containing project rules, locator strategies, and POM guidelines.

Next, I provide manual test scenarios in simple English. The AI agent uses Playwright MCP to inspect the live application, identify locators, and generate automation scripts.

Finally, it executes the tests, investigates failures, updates the code, and reruns the tests."

# **7. Interview Practice – Test Your Understanding**

Try answering these five questions. Don't worry about mistakes.

**Mini Interview Quiz**

5/5 answered

**Q1. What is the role of LLM?**

Executes browser actions

Understands prompts and generates responses

Connects browser to AI

**Correct**

LLM is the brain. It understands prompts and generates responses.

**Q2. What is the role of an AI Agent?**

Only generates text

Stores test data

Executes tasks like creating files and running tests

**Correct**

Agent is the executor. It performs actual tasks.

**Q3. What is Playwright MCP?**

A database

A bridge between AI agent and browser

A reporting tool

**Correct**

MCP connects the AI agent to the browser.

**Q4. Why do we create context.md?**

To store screenshots

To store project rules and instructions

To execute Jenkins

**Correct**

Context file tells AI how to follow our project standards.

**Q5. What is Data-Driven Testing?**

Running tests with multiple data sets

Testing only one username

Creating browser windows

**Correct**

DDT executes the same test using different sets of data.

# **Score: 5/5**

Try Again

**My recommendation:** ఈ topic లో ముఖ్యంగా LLM vs Agent vs MCP difference, context.md, Agent Mode workflow, POM, DDT బాగా practice చేయండి. ఇవి practical interview questions కి ఉపయోగపడతాయి.
