function longestword(sentence) {
  let words = sentence.split(" ");
  let longestw = "";
  for (let word of words) {
    if (word.length > longestw.length) {
      longestw = word;
    }
  }
  return longestw;
}
console.log(longestword("l love mahalakshmi"));

// Understand these 4 lines
// 1. split(" ") → Sentence ni words ga divide chestundi.
// 2. longestw = "" → Empty string create chestham.
// 3. word.length > longestw.length → Length compare chestham.
// 4. longestw = word → Biggest word ni store chestham.
// Interview answer
// "I split the sentence into words using split(). Then I iterate through each word using a for...of loop. I compare the word length with the longest word length and store the longest word. Finally, I return it."
// Next practice question
// Find the shortest word:
// let sentence = "I love JavaScript coding";

// Expected output: I

// Try writing it using a simple for...of loop.
