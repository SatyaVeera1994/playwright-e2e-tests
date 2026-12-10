//1

let arr = [1, 2, 3, 6];

for (let i = 1; i <= 6; i++) {
  if (!arr.includes(i)) {
    console.log(i);
  }
}

//2

let arry = [1, 2, 3, 6];
let missingnumber = [];
for (let i = 1; i <= 10; i++) {
  if (!arry.includes(i)) {
    missingnumber.push(i);
  }
}
console.log(missingnumber);

// How it works
// Easy explanation
// 1. missing = [] → Empty array create chestham.
// 2. for loop → 1 to 6 check chestham.
// 3. includes() → Number array lo undo ledo check chestham.
// 4. missing.push(i) → Missing number ni store chestham.
// 5. console.log(missing) → Final output print chestham.
// 1. i = 1 → Check whether 1 exists.
// 2. i = 2 → Check whether 2 exists.
// 3. i = 3 → Check whether 3 exists.
// 4. i = 4 → 4 is missing.
// 5. Print 4.
// Interview explanation
// "I use a for loop from 1 to 6. I check each number using includes(). If the number is not present in the array,
//  I print the c."

// Telugu: Array lo 1 nunchi 6 varaku numbers check chestham. includes() false vasthe, aa number missing ani print chestham.
