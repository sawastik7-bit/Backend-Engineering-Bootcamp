console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

setImmediate(() => {
    console.log("Immediate");
});

console.log("End");