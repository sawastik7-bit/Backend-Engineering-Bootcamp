const fs=require("fs");

console.log("Script started");

setTimeout(()=>{
    console.log("Timer callback");
},0);

setImmediate(()=>{
    console.log("immediate callback");
})

fs.readFile("large-file.txt","utf-8",()=>{
    console.log("file callback");
})

console.log("script finished");