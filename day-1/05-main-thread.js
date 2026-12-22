const fs = require("fs");
const { threadId } = require("worker_threads");

console.log("Main thread ID:", threadId);

console.log("Starting file operation");

fs.readFile("large-file.txt", "utf8", (err, data) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log("File completed");
    console.log("Callback thread ID:", threadId);
});

setTimeout(() => {
    console.log("Timer executed");
}, 0);

console.log("Main JavaScript finished");