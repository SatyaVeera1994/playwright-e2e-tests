// // array=[1,2,3,2,4,5, 1]

// function removeDuplicates(arry) {
//   return [...new Set(arry)];
// }
// console.log(removeDuplicates([1, 2, 3, 2, 4, 5, 1]));

// function findDuplicates(arry) {
//   let duplicates = [];
//   for (let num of arry) {
//     if (arry.indexOf(num) !== arry.lastIndexOf(num)) {
//       if (!duplicates.includes(num)) {
//         duplicates.push(num);
//       }
//     }
//   }
//   return duplicates;
// }
// console.log(findDuplicates([1, 2, 3, 2, 4, 5, 1]));

// function removeDuplicates(arry1) {
//   newarry = [];
//   for (let i = 0; i < arry1.length; i++) {
//     if (!newarry.includes(arry1[i])) {
//       newarry.push(arry1[i]);
//     }
//   }
//   return newarry;
// }
// console.log(removeDuplicates([1, 2, 1, 1, 3, 8, 8, 6, 7]));

function removeDuplucates(arry) {
  let newsetarry = [];
  for (let i = 0; i < arry.length; i++) {
    if (!newsetarry.includes(arry[i])) {
      newsetarry.push(arry[i]);
    }
  }
  return newsetarry;
}
console.log(removeDuplucates([1, 2, 1, 2, 5, 5, 6, 8, 7]));
