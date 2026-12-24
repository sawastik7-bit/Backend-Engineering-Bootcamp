const { parentPort } = require("worker_threads");

console.log("Worker thread started");

const result = 100 + 200;

parentPort.postMessage(result);