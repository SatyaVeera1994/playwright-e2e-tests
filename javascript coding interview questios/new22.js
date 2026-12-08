function reversedString1(str1) {
  let reversedStringvalue = "";
  for (let i = str1.length - 1; i >= 0; i--) {
    reversedStringvalue += str1[i];
  }
  return reversedStringvalue;
}

console.log(reversedString1("kethana"));
