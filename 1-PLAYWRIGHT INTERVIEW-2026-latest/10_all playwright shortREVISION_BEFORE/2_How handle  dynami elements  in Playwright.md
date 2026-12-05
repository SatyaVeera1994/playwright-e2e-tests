Dynamic elements in Playwright is an important client-round interview question.

## How handle dynami elements in Playwright

## 1. What are dynamic elements?\*\*

I handle dynamic elements using stable locators instead of depending on changing IDs or classes. I prefer role-based locators, text locators, and CSS attributes. If multiple elements are present, I use filter or nth() to identify the correct element. I also use auto-waiting and assertions to handle elements that load dynamically."

"Dynamic elements are elements whose properties, IDs, classes, or positions change during runtime.

In Playwright, I handle dynamic elements using reliable locators like `getByRole()`, `getByText()`, `getByLabel()`, and locator methods such as `filter()`, `hasText()`, and `nth()`."

## **2. Practical examples**

**Example 1: Dynamic ID**

Suppose the ID changes every time:

```
// Avoid depending on the complete dynamic ID
await page.locator('[id^="user_"]').click();
```

**Example 2: Dynamic text**

```
await page.getByText('Welcome').click();
```

**Example 3: Using hasText()**

```
await page.locator('.user-row')
    .filter({ hasText: 'John' })
    .getByRole('button', { name: 'Edit' })
    .click();
```

**Example 4: Using nth()**

```
await page.getByRole('button', {
    name: 'Edit'
}).nth(1).click();
```

## **3. How do you handle elements that load dynamically?**

"I use Playwright's auto-waiting and web-first assertions to wait until the element is available."

```
await expect(
    page.getByText('Dashboard')
).toBeVisible();
```

## **4. Interview answer to remember**

"I handle dynamic elements using stable locators instead of depending on changing IDs or classes. I prefer role-based locators, text locators, and CSS attributes. If multiple elements are present, I use filter or nth() to identify the correct element. I also use auto-waiting and assertions to handle elements that load dynamically."

## **Practice question**

**Interviewer:** Suppose a table contains 100 user records. You need to find a user named John and click the Edit button in the same row. How will you handle it in Playwright?

Try writing the code. I'll review it like a client interviewer.
Playwright లో **Dynamic Elements ఎలా handle చేస్తాము?** అనేది చాలా ముఖ్యమైన interview question.

## **1. Dynamic Elements అంటే ఏమిటి?**

ఒక application లో elements యొక్క ID, class, text లేదా position ప్రతి సారి మారుతూ ఉంటే వాటిని Dynamic Elements అంటాము.

**Interview Answer (Simple English):**

"Dynamic elements are elements whose IDs, classes, or properties change during runtime. In Playwright, I handle them using reliable locators like getByRole, getByText, and CSS selectors."

## **2. Dynamic Elements ఎలా handle చేయాలి?**

**Example 1: Dynamic ID**

ఒక element ID ప్రతి సారి మారుతుంది అనుకోండి.

```
await page.locator('[id^="user_"]').click();
```

ఇక్కడ `^=` అంటే `user_` తో ప్రారంభమయ్యే ID ని గుర్తిస్తుంది.

**Example 2: Dynamic Text**

```
await page.getByText('Welcome').click();
```

పేజీలో Welcome అనే text ఉన్న element ని click చేస్తుంది.

**Example 3: Filter ఉపయోగించడం**

ఒక table లో John అనే user ఉన్న row లో Edit button click చేయాలి అనుకోండి.

```
await page.locator('.user-row')
    .filter({ hasText: 'John' })
    .getByRole('button', { name: 'Edit' })
    .click();
```

ఇది ఎలా పనిచేస్తుంది?

1. `.user-row` ద్వారా అన్ని user rows తీసుకుంటుంది.
2. `filter({ hasText: 'John' })` ద్వారా John ఉన్న row ని గుర్తిస్తుంది.
3. ఆ row లో ఉన్న Edit button ని click చేస్తుంది.

## **3. Interview లో ఇలా చెప్పండి**

"I handle dynamic elements using stable locators instead of depending on changing IDs or classes. I prefer getByRole, getByText, and CSS selectors. If multiple elements are present, I use filter() or nth() to identify the correct element."

తెలుగులో అర్థం:

మారిపోయే ID లేదా class మీద ఆధారపడకుండా, stable locators ఉపయోగిస్తాను. ఒకే రకమైన elements ఎక్కువగా ఉంటే `filter()` లేదా `nth()` ఉపయోగించి సరైన element ని గుర్తిస్తాను.

## **ఇప్పుడు ఒక Interview Practice Question**

ఒక table లో 100 users ఉన్నారు. అందులో John అనే user ని గుర్తించి, అదే row లో ఉన్న Edit button ని click చేయాలి.

మీరు ఎలా code రాస్తారు?

మీరు ప్రయత్నించండి. నేను మీ answer ని correct చేస్తాను.
