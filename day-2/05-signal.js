// signals.js

process.on("SIGINT", () => {
  console.log("Received SIGINT");
  process.exit(1);
});

setInterval(() => {
  console.log("Server is still running...");
}, 2000);

console.log("Application started");