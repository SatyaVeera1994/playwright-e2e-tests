// function reversedString(value) {
//   let reversedvalue = "";

//   for (let i = value.length - 1; i >= 0; i--) {
//     reversedvalue += value[i];
//   }

//   return reversedvalue;
// }

// console.log(reversedString("amma"));
// ```

// **Output:**

// ```
// amma
// ```

// ### **Step-by-step execution**

// Input: `"amma"`

// | Iteration | i | value[i] | reversedvalue |
// | --------- | - | -------- | ------------- |
// | 1         | 3 | a        | a             |
// | 2         | 2 | m        | am            |
// | 3         | 1 | m        | amm           |
// | 4         | 0 | a        | amma          |

// ### **Understand each line**

// - `function reversedString(value)` – Creates a reusable function.
// - `let reversedvalue = ""` – Creates an empty string.
// - `value.length - 1` – Starts from the last character.
// - `i >= 0` – Continues until the first character.
// - `i--` – Moves backwards.
// - `reversedvalue += value[i]` – Adds each character.
// - `return reversedvalue` – Returns the reversed string.

// ### **Interview follow-up question**

// How would you check whether a string is a palindrome?

// A palindrome reads the same forward and backward.

// Examples:

// - `amma` → Palindrome
// - `madam` → Palindrome
// - `hello` → Not a palindrome

// function reversedString2(str2) {
//   return str2.split("").reverse().join("");
// }

// console.log(reversedString2("SAI KETHANA"));

// Understand the logic
// Understand each line
// - function reversedString(value) – Creates a reusable function.
// - let reversedvalue = "" – Creates an empty string.
// - value.length - 1 – Starts from the last character.
// - i >= 0 – Continues until the first character.
// - i-- – Moves backwards.
// - reversedvalue += value[i] – Adds each character.
// - return reversedvalue – Returns the reversed string.
// 1. value.length - 1 → Last index (4).
// 2. i >= 0 → Continue until index 0.
// 3. i-- → Move backwards.
// 4. reversed += value[i] → Add each character to the reversed string.
// Interview answer
// "I reverse a string using a for loop. I start from the last index of the string and iterate backwards until index zero. In each iteration, I append the current character to an empty string."
