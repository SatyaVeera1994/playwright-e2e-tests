// let value = "hello world";

// function reversedword(value) {
//   return value.split("").reverse().join("");
// }
// console.log(reversedword(value));

// // for (let i = 0; i <= value.length-1; i--) {
// //   console.log(value[[i]]);
// // }

let arr = [2, 7, 11, 15];
let target = 9;

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] + arr[j] === target) console.log(arr[i], arr[j]);
  }
}
