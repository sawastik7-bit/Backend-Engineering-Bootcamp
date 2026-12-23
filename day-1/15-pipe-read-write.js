const fs = require("fs");

const readable = fs.createReadStream("large-file.txt");

const writable = fs.createWriteStream("copied-file.txt");

readable.pipe(writable);

writable.on("finish", () => {
    console.log("File copied successfully!");
});

readable.on("error", (err) => {
    console.log("Read error:", err.message);
});

writable.on("error", (err) => {
    console.log("Write error:", err.message);
});