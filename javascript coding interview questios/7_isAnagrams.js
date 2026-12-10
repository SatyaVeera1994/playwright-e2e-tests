function isAnagrams(str1, str2) {
  let a = str1.toLowerCase().split("").sort().join("");
  let b = str2.toLowerCase().split("").sort().join("");
  return a === b;
}
console.log(isAnagrams("silent", "listen"));
console.log(isAnagrams("cat", "bat"));

// తెలుగులో explanation:
// - toLowerCase() — capital letters‌ని small letters‌గా మారుస్తుంది.
// - split("") — characters‌ని array‌గా మారుస్తుంది.
// - sort() — characters‌ని alphabetical order‌లో arrange చేస్తుంది.
// - join("") — వాటిని తిరిగి string‌గా మారుస్తుంది.
// - రెండు sorted strings సమానమైతే అవి anagrams.
// Interview English: “I convert both strings to lowercase, sort their characters, and compare the results.”
