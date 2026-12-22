console.log("1. Start");

process.nextTick(() => {
    console.log("2. NextTick");
});

Promise.resolve().then(() => {
    console.log("3. Promise");
});

queueMicrotask(() => {
    console.log("4. QueueMicrotask");
});

console.log("5. End");

//5 appears before next tick because its synchronous js ops 

