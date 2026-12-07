Playwright లో **Strict Mode Violation** అనేది చాలా common interview question.

## 1. What is Strict Mode in Playwright?\*\*

Whenever I get a strict mode violation, first I check how many elements are matching the locator. Then I make the locator unique using getByRole, filter(), first(), last(), or nth(), depending on the requirement."

**తెలుగులో అర్థం:**

ఒక locator తో multiple elements match అయినప్పుడు, మనం `click()`, `fill()` లాంటి single-element action perform చేస్తే Playwright strict mode violation error ఇస్తుంది.

అంటే Playwright కి ఏ element మీద action perform చేయాలో స్పష్టంగా తెలియదు.

**Interview Answer:**

"Playwright strict mode means that when we perform an action like click or fill, the locator should identify exactly one element. If multiple elements match the locator, Playwright throws a strict mode violation error."

## **2. Example**

Suppose webpage లో రెండు Login buttons ఉన్నాయి.

```
await page.getByText('Login').click();
```

ఇక్కడ రెండు Login buttons match అయితే strict mode violation వస్తుంది.

## **3. How to handle Strict Mode?**

**Method 1: Using nth()**

```
await page.getByText('Login').nth(0).click();
```

మొదటి Login button ని click చేస్తుంది.

**Method 2: Using first()**

```
await page.getByText('Login').first().click();
```

మొదటి matching element ని select చేస్తుంది.

**Method 3: Using last()**

```
await page.getByText('Login').last().click();
```

చివరి matching element ని select చేస్తుంది.

**Method 4: Using a specific locator (Recommended)**

```
await page.getByRole('button', {
    name: 'Login'
}).click();
```

ఇది కూడా unique element ని match చేయాలి. Multiple buttons ఉంటే మరింత specific locator ఇవ్వాలి.

## **4. Interview లో ఇలా చెప్పండి**

"Whenever I get a strict mode violation, first I check how many elements are matching the locator. Then I make the locator unique using getByRole, filter(), first(), last(), or nth(), depending on the requirement."

## **Easy Memory Trick**

| Method     | Meaning                  |
| ---------- | ------------------------ |
| `first()`  | First element            |
| `last()`   | Last element             |
| `nth(0)`   | First element            |
| `nth(1)`   | Second element           |
| `filter()` | Filter matching elements |

Interview Tip

ఎప్పుడూ `first()` లేదా `nth()` blindly use చేయకూడదు. ముందుగా correct element ఏదో identify చేసి, దానికి unique locator ఇవ్వడం best practice.

### **Next interview question**

**Interviewer:** What is the difference between `locator()` and `getByRole()` in Playwright?
