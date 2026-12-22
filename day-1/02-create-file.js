const fs = require("fs");

const data = "Node.js backend engineering\n".repeat(1000000);

fs.writeFileSync("large-file.txt", data);

console.log("File created successfully");