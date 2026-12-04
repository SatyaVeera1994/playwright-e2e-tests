https://chatgpt.com/g/g-p-6afe2d45dc688191b501e8df3b4d5fe8-interview/c/6ae28c51-c2c0-83e8-ab60-1115128a9c30

## Q5. How do you run automation in CI/CD using Jenkins?\*\*

### **1. Simple English interview answer**

“In my project, we use Jenkins to execute Playwright automation tests automatically. First, we push the automation code to GitHub. Jenkins pulls the latest code, installs the dependencies, and runs the Playwright tests. After execution, it generates an HTML report. If any test fails, we analyze the failure and share the results with the team.”

## **2. Step-by-step process**

**Step 1: Write Playwright tests**

Create UI and API automation tests using TypeScript.

**Step 2: Push code to GitHub**

Commit and push the latest automation code.

**Step 3: Jenkins pipeline starts**

A webhook or scheduled trigger starts the build.

**Step 4: Install dependencies**

Run npm ci and install Playwright browsers if needed.

**Step 5: Execute tests**

Run npx playwright test.

**Step 6: Publish reports**

Review the HTML report, screenshots, traces, and failures.

## **3. Practical implementation**

### **Step 1: Push code to GitHub**

```
git add .
git commit -m "Add Playwright automation tests"
git push origin main
```
