Your answer about debugging failed test cases is correct. 👍 But the interviewer moved to JavaScript fundamentals: **HashMap and Collections**.
.

## **1. How do you debug failed test cases?**

Your answer is good. You can present it more professionally:

**Interview answer:**

"When a test case fails, first I check the error message and stack trace to understand the failure.

I use the following Playwright debugging tools:

1. **Playwright Inspector:** To inspect locators and debug test steps.
2. **Trace Viewer:** To analyze test execution step by step.
3. **Screenshots:** To identify UI failures.
4. **Video recordings:** To see what happened during execution.
5. **Debug mode:** I use `npx playwright test --debug`.
6. **Page pause:** I use `await page.pause()` to stop execution and inspect the application."

Example:

```
test('Login test', async ({ page }) => {
    await page.goto('/login');

    await page.pause();

    await page.locator('#username').fill('admin');
});
```

## **2. What is HashMap?**

**Simple English:**

HashMap is a data structure that stores data in key-value pairs.

Each key is unique, and a key is used to access its corresponding value.

**Example:**

```
const employee = {
    id: 101,
    name: "Ravi",
    role: "QA Engineer"
};

console.log(employee.name);
console.log(employee.role);
```

Output:

```
Ravi
QA Engineer
```

Telugu: HashMap ante data ni key-value pairs lo store cheyadam. Key use chesi corresponding value ni access chestham.

**Real-time QA example:**

Suppose you want to store employee test data:

```
const testData = {
    username: "admin",
    password: "Admin123",
    role: "QA"
};
```

Here:

- username → key
- admin → value
- password → key
- Admin123 → value

Note: JavaScript objects are commonly used for key-value storage. Java's HashMap and JavaScript's Map are related concepts, but they are not exactly the same.

## **3. What are Collections?**

**Interview answer:**

"Collections are data structures used to store and manage multiple values efficiently."

Examples:

- Array
- Set
- Map

| Collection | Purpose                |
| ---------- | ---------------------- |
| Array      | Stores multiple values |
| Set        | Stores unique values   |
| Map        | Stores key-value pairs |

### **Example 1: Array**

```
const browsers = ["Chrome", "Firefox", "Edge"];

console.log(browsers[0]);
```

Output: `Chrome`

### **Example 2: Set**

```
const numbers = new Set([10, 20, 20, 30]);

console.log(numbers);
```

Output: `10, 20, 30`

Set removes duplicate values.

### **Example 3: Map**

```
const employee = new Map();

employee.set("id", 101);
employee.set("name", "Ravi");

console.log(employee.get("name"));
```

Output: `Ravi`

## **4. Important interview difference**

| Array              | Set                   | Map              |
| ------------------ | --------------------- | ---------------- |
| Stores values      | Unique values         | Key-value pairs  |
| Allows duplicates  | No duplicates         | Unique keys      |
| Index-based access | No index-based access | Key-based access |

## **5. Let's practise like a real interview**

I'll ask one question at a time. You answer in your own words, and I'll correct your answer.

Interview practice

**Question 1: What is the difference between an Array and a Set in JavaScript?**

Try answering in simple English. Don't worry about mistakes.