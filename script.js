"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString
    .trim()
    .split("\n")
    .map((str) => str.trim());

  main();
});

function readLine() {
  return inputString[currentLine++];
}

function main() {
  let myArray = JSON.parse(readLine().replace(/'/g, '"'));

  /* Please do not modify anything above this line */

  /* Write your code here */
  
  let typeCounts = {
      number: 0,
      object: 0,
      string: 0,
      boolean: 0
  };
  
  myArray.forEach(item => {
      if(typeof item === 'number') {
         typeCounts.number++;
        
      } else if (typeof item === 'object' ) {
          typeCounts.object++;
      } else if (typeof item === 'string') {
          typeCounts.string++;
      } else if (typeof item === 'boolean') {
          typeCounts.boolean++;
      }
  });
  console.log(typeCounts);
}