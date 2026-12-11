# **Jenkins & CI/CD – Interview Questions and Answers**

https://chatgpt.com/g/g-p-6b1208f962a08191ae0f56b034c13dcf-jenkins/c/6ae28c51-c2c0-83e8-ab60-1115128a9c30

## 1. How do you configure and trigger builds using Jenkins?\*\*

"First, I create a new Jenkins job and select Pipeline. Then I configure the GitHub repository URL and provide the Jenkinsfile path. I configure the required Node.js environment and dependencies. Whenever code is pushed to GitHub, Jenkins can automatically trigger the build using a webhook. We can also trigger builds manually using Build Now."

**Practical steps:**

1. Open Jenkins Dashboard.
2. Click New Item.
3. Enter job name: `Playwright-Automation`.
4. Select Pipeline.
5. Configure GitHub repository URL.
6. Configure build triggers.
7. Add the Jenkinsfile.
8. Click Save.
9. Click Build Now to execute manually.
10. Check Console Output and test reports.

Checklist Breakdown

1. Create a Pipeline: Set up a new Jenkins pipeline job and configure your Git repository URL so Jenkins can pull your project code.
2. Install Plugins: Go to Manage Jenkins > Plugins and install:
   • NodeJS Plugin (to run JavaScript/TypeScript test scripts).
   • Allure Plugin (to generate and view test execution reports).
3. Configure Tools: Go to Manage Jenkins > Tools and set up automatic installations for:
   • Node.js (select the latest LTS version).
   • Allure Commandline (needed to build the HTML report after tests run).
4. Run the Pipeline: Trigger a build to pull the code, execute your tests, and generate the Allure report.
   Since your message got cut off at "i want", could you let me know what you need help with? For example:
   Step-by-step instructions on how to configure these settings in JenkinsA sample Jenkinsfile script for Node.js and AllureStudy notes explaining how Jenkins pipelines work

## 3. Final interview answer – Explain your Jenkins pipeline

Practice this answer
You can explain it like this:

"In my project, we use a Jenkins Declarative Pipeline to execute Playwright automation tests.

First, we configure the Node.js and Allure tools. We also set a 20-minute timeout to prevent long-running builds.

Next, we retrieve test credentials securely from Jenkins Credentials.

In the Build stage, we install dependencies using npm ci and install Playwright browsers.

In the Test stage, we pass the username and password as environment variables and execute our Playwright test suite using npm run test:make-apt.

Finally, we publish the Allure report in the post section, even if the tests fail, so we can analyze the execution results."

## **2. Explain your CI/CD workflow. How do you define and trigger Jenkins pipelines?**

**Interview answer:**

"In my automation workflow, developers push code to GitHub. Jenkins automatically detects the changes and starts the pipeline. It checks out the latest code, installs dependencies, executes Playwright test cases, and generates test reports. If any test fails, we analyze the failure using logs, screenshots, and traces."

**CI/CD workflow:**

1

**Developer pushes code**

GitHub repository

2

**Jenkins pipeline triggers**

Webhook or manual trigger

3

**Checkout source code**

Git checkout

4

**Install dependencies**

npm ci

5

**Execute automation tests**

npx playwright test

6

**Generate reports**

HTML / Allure reports

7

**Analyze results**

Pass / Fail and debugging

**How do you define a pipeline?**

We define the pipeline using a `Jenkinsfile`, which contains stages and steps.

Example:

```
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npx playwright test'
            }
        }
    }
}
```

Note: On Windows Jenkins agents, use `bat` instead of `sh`.

## **3. What are Jenkins Shared Libraries? How do you create and integrate them?**

**Interview answer:**

"Jenkins Shared Libraries are reusable code libraries used to share common pipeline logic across multiple Jenkins projects. Instead of writing the same pipeline code repeatedly, we create common functions and reuse them in different Jenkinsfiles. This improves code reusability and maintainability."

**Example:**

Suppose we have three automation projects:

- Project A – Playwright UI testing
- Project B – API testing
- Project C – Regression testing

All three projects need common steps like Git checkout, dependency installation, and report publishing.

Instead of writing these steps separately, we can create a Shared Library.

**How to create a Shared Library:**

1. Create a GitHub repository named `jenkins-shared-library`.
2. Create the required folder structure.
3. Add reusable Groovy functions.
4. Configure the library in Jenkins.
5. Import and call it from Jenkinsfile.

Example Shared Library function:

`vars/runPlaywright.groovy`

```
def call() {
    echo 'Installing dependencies'
    sh 'npm ci'

    echo 'Running Playwright tests'
    sh 'npx playwright test'
}
```

Use it in Jenkinsfile:

```
@Library('my-shared-library') _

pipeline {
    agent any

    stages {
        stage('Automation Tests') {
            steps {
                runPlaywright()
            }
        }
    }
}
```

## **4. What types of applications do you deploy using Jenkins? Which deployment tools do you use?**

**Interview answer:**

"Jenkins supports automated deployment of different types of applications, such as web applications, backend services, APIs, and microservices. Depending on the project, we can use Docker, Kubernetes, AWS, or Ansible for deployment."

**Common deployment tools:**

| Tool       | Purpose                                 |
| ---------- | --------------------------------------- |
| Docker     | Containerization                        |
| Kubernetes | Container orchestration                 |
| AWS        | Cloud deployment                        |
| Ansible    | Configuration management and automation |
| Terraform  | Infrastructure provisioning             |
| Helm       | Kubernetes application deployment       |

**QA Automation perspective:**

"In my project, I mainly use Jenkins to execute Playwright automation tests and generate reports. I have worked with AWS services such as S3 and DynamoDB for backend validation. I haven't independently handled production deployments."

This is an honest answer if the interviewer asks about your actual deployment experience.

## **5. A Jenkins pipeline is triggered, but the build doesn't start. How do you troubleshoot it?**

**Interview answer:**

"First, I check the Jenkins dashboard and build queue to see whether the job is waiting or stuck. Then I check whether an executor is available. I verify the Jenkins agent status, repository access, credentials, and pipeline configuration. I also check the Jenkins system logs to identify the root cause."

**Troubleshooting steps:**

| Problem                    | Solution                              |
| -------------------------- | ------------------------------------- |
| No available executor      | Check agent and executor availability |
| Agent offline              | Restart or reconnect the agent        |
| Git authentication failure | Verify Git credentials                |
| Wrong repository URL       | Correct repository URL                |
| Jenkinsfile error          | Validate pipeline syntax              |
| Missing Node.js            | Configure Node.js environment         |
| Permission issue           | Verify user permissions               |
| Build stuck in queue       | Check queue restrictions and labels   |

**Practical example:**

If Jenkins cannot find Node.js:

```
node --version
npm --version
```

If commands fail, configure Node.js in Jenkins or the agent's PATH.

## **6. What is a Webhook, and how is it used in CI/CD?**

**Interview answer:**

"A webhook is a mechanism that sends an automatic notification from one application to another when an event occurs. In CI/CD, we configure a GitHub webhook with Jenkins. Whenever a developer pushes code to GitHub, GitHub sends a notification to Jenkins, and Jenkins automatically triggers the pipeline."

**Example workflow:**

**GitHub**

Developer pushes code

Webhook notification

**Jenkins**

Receives webhook and triggers the job

**Playwright tests execute**

Reports are generated

**How to configure:**

1. Open Jenkins job configuration.
2. Enable GitHub hook trigger for GITScm polling.
3. Go to GitHub repository Settings.
4. Open Webhooks.
5. Add Jenkins webhook URL, usually:

```
http://your-jenkins-url/github-webhook/
```

6. Select Push events.
7. Save the webhook.

Note: Jenkins must be reachable from GitHub, and the GitHub integration must be configured correctly.

## **7. Explain your Jenkins pipeline stages and how you ensure quality checks.**

**Interview answer:**

"In my Jenkins pipeline, I use different stages to execute automation tests and validate application quality. First, Jenkins checks out the latest code. Then it installs dependencies, executes smoke or regression tests, and generates reports. If any critical test fails, the pipeline can be marked as failed. We analyze the failures before proceeding."

**Common pipeline stages:**

| Stage              | What happens?                       |
| ------------------ | ----------------------------------- |
| Checkout           | Get latest code from GitHub         |
| Install            | Install npm dependencies            |
| Build              | Build the application, if required  |
| Smoke Testing      | Execute basic functionality tests   |
| Regression Testing | Execute complete regression suite   |
| API Testing        | Validate API responses              |
| Report             | Generate HTML / Allure reports      |
| Quality Gate       | Check whether required tests passed |

**How do you ensure quality?**

- Validate test results.
- Check failed test cases.
- Capture screenshots and traces.
- Verify API status codes and response data.
- Execute smoke and regression suites.
- Stop the pipeline if critical quality checks fail.

## **8. Explain the folder structure of Jenkins Shared Libraries and their integration with Jenkinsfiles.**

**Interview answer:**

"Jenkins Shared Libraries follow a predefined folder structure. The vars folder contains reusable pipeline functions, the src folder contains Groovy classes, and the resources folder contains supporting files. We configure the shared library in Jenkins and import it into Jenkinsfiles using the @Library annotation."

**Folder structure:**

```
jenkins-shared-library/
│
├── vars/
│   ├── runPlaywright.groovy
│   ├── runSmokeTests.groovy
│   └── sendNotification.groovy
│
├── src/
│   └── org/
│       └── example/
│           └── TestUtils.groovy
│
├── resources/
│   └── config/
│       └── test-config.json
│
└── README.md
```

**Purpose of each folder:**

| Folder      | Purpose                           |
| ----------- | --------------------------------- |
| `vars`      | Reusable pipeline functions       |
| `src`       | Groovy classes and helper logic   |
| `resources` | Configuration files and templates |
| `README.md` | Documentation                     |

**Integration with Jenkinsfile:**

```
@Library('my-shared-library') _

pipeline {
    agent any

    stages {
        stage('Smoke Tests') {
            steps {
                runSmokeTests()
            }
        }

        stage('Regression Tests') {
            steps {
                runPlaywright()
            }
        }
    }
}
```

Jenkins loads the shared library and executes the reusable functions.

## **Quick interview revision – Remember these keywords**

| Question             | Important keywords                    |
| -------------------- | ------------------------------------- |
| Q1. Configure builds | New Item, Pipeline, GitHub, Build Now |
| Q2. CI/CD workflow   | Checkout, Install, Execute, Report    |
| Q3. Shared Libraries | Reusability, Groovy, Common functions |
| Q4. Deployment tools | Docker, Kubernetes, AWS, Ansible      |
| Q5. Troubleshooting  | Build Queue, Agent, Executor, Logs    |
| Q6. Webhook          | GitHub Push, Automatic Trigger        |
| Q7. Pipeline stages  | Smoke, Regression, API, Reports       |
| Q8. Folder structure | vars, src, resources                  |

## **Practice interview – One question at a time**

**Your Jenkins mock interview**

1 / 8

**Question 1:**\
How do you configure and trigger builds using Jenkins?

Show answer

PreviousNext question

**My suggestion:** Prepare Q1, Q2, Q5, Q6 and Q7 first. These are especially useful for a Playwright Automation Engineer interview. Be clear about what you have actually configured and used versus what you know theoretically.
