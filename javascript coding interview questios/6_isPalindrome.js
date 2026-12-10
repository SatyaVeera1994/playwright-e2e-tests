function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));

//2

let str = "madam";

let reversed = str.split("").reverse().join("");

let value = reversed === str;

console.log(value);

// తెలుగులో explanation:
// - ముందుగా string‌ని reverse చేస్తాం.
// - Original string‌తో reversed string‌ని === ద్వారా compare చేస్తాం.
// - రెండు strings సమానమైతే true, లేకపోతే false.
// Interview English: “I reverse the string and compare it with the original string. If both are equal, it is a palindrome.”
