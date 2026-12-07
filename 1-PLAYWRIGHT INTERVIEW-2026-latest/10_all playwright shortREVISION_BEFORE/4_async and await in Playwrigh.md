https://chatgpt.com/c/6add5f85-f6d4-83e8-8a1f-a40ed90e93a2

## 1 Why do we use async and await in Playwright?

## “We use async and await in Playwright to handle asynchronous operations. The async keyword allows us to write asynchronous test functions, and await waits for an operation to complete before executing the next statement.”

## Corrected Interview Answer

## "We use async and await in Playwright to handle asynchronous operations. Playwright actions return Promises, which represent the result of an asynchronous operation. The async keyword allows us to write asynchronous test functions, and await waits for a Promise to complete before executing the next statement. This makes our code easier to read and manage."

## "Promise: Represents the result of an operation that will be completed in the future.

## async: Used to create an asynchronous function.

## await: Waits for a Promise to settle before moving to the next statement."

Promise – Represents an asynchronous operation.
async – Defines an asynchronous function.
await – Waits for the Promise to complete.

## 2 What is async and await in JavaScript?

"Async and await are used to handle asynchronous operations in JavaScript. The async keyword makes a function return a Promise, and the await keyword waits for the operation to complete before moving to the next line of code."

తెలుగు అర్థం: Playwright‌లో asynchronous operations‌ను handle చేయడానికి async మరియు await ఉపయోగిస్తాము. async test function ముందు రాస్తాము. await ఒక operation పూర్తయ్యాక తదుపరి statement execute అయ్యేలా చేస్తుంది.

గుర్తుంచుకోండి: async function‌ను asynchronous style‌లో రాయడానికి; await operation పూర్తయ్యే వరకు వేచి ఉండడానికి.
async ({ page }) => — test function‌లో asynchronous operations ఉపయోగించడానికి.
await page.goto() — page navigation కోసం వేచి ఉండటానికి.
await fill() — text enter చేసే operation పూర్తయ్యే వరకు వేచి ఉండటానికి.
await click() — click operation పూర్తయ్యే వరకు వేచి ఉండటానికి
