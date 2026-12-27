const { fork } = require("node:child_process");

const child = fork("./worker.js");

child.send({ task: "generate-report" });

child.on("message", (message) => {
  console.log("Parent received:", message);

  if (message.status === "completed") {
    child.disconnect();
  }
});

child.on("exit", (code) => {
  console.log("Child exited with code:", code);
});w