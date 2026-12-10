//1 code

function findLargest(arr) {
  let largest = arr[0];

  for (let num of arr) {
    if (num > largest) {
      largest = num;
    }
  }

  return largest;
}

console.log(findLargest([10, 25, 5, 40, 15]));

//2 code

function findLargest1(arry) {
  let largestValue = arry[0];
  let minimumValue = arry[0];
  for (let num of arry) {
    if (num > largestValue) {
      largestValue = num;
    }
    if (num < minimumValue) {
      minimumValue = num;
    }
  }
  return [largestValue, minimumValue];
}

console.log(findLargest1([40, 103, 402, 500]));

// తెలుగులో explanation:
// - arr[0] అంటే array‌లోని మొదటి number.
// - మొదటి number‌ని largestగా తీసుకుంటాం.
// - ప్రతి number‌ని current largestతో compare చేస్తాం.
// - అంతకంటే పెద్ద number కనిపిస్తే largestని update చేస్తాం.
// - చివరికి largest number return అవుతుంది.
// Interview English: “I initialize the largest variable with the first element and
//  compare it with every element in the array.”
