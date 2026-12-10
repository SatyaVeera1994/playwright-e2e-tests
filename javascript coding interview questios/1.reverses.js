function reversedString(value) {
  let reversedvalue = "";

  for (let i = value.length - 1; i >= 0; i--) {
    reversedvalue += value[i];
  }

  return reversedvalue;
}

console.log(reversedString("amma"));
