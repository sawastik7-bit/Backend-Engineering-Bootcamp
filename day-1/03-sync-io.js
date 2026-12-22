const fs=require("fs");


console.log("reading of file started");
const time=Date.now();

fs.readFileSync("large-file.txt","utf-8");

console.log("reading completed");

console.log("time taken",Date.now()-time + "miliseconds");

console.log("program finished");

