const fs = require("fs");

console.log("1. Program started");

const start = Date.now();

fs.readFile("large-file.txt", "utf8", (err, data) => {
    if (err) {
        console.error("File reading failed:", err);
        return;
    }

    console.log("3. File reading completed");

    console.log("4. File size:", data.length);

    console.log("5. Time:", Date.now() - start, "ms");
});

console.log("2. Reading requested");

console.log("6. Program finished");