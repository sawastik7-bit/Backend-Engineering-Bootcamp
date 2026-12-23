const fs = require("fs");

const writable = fs.createWriteStream("output.txt");

writable.write("Hello ");
writable.write("Node.js ");
writable.write("Streams!");

writable.end();

writable.on("finish", () => {
    console.log("Writing completed!");
});

writable.on("error", (err) => {
    console.log(err.message);
});