function countVowels(str) {
  let count = 0;
  for (let char of str.toLowerCase()) {
    if ("aeious".includes(char)) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("apple"));

// తెలుగులో explanation:
// 1. count = 0తో ప్రారంభిస్తాం.
// 2. for...of ప్రతి character‌ని తీసుకుంటుంది.
// 3. includes(char) ఆ character vowel list‌లో ఉందో లేదో చూస్తుంది.
// 4. Vowel అయితే count++ ద్వారా count ఒకటి పెరుగుతుంది.
// 5. చివరగా vowel count return అవుతుంది.
// Interview English: “I iterate through each character and check whether it is a vowel. If it is, I increment the counter.”
