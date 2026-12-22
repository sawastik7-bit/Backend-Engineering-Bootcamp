console.log("Start");

process.nextTick(() => {
    console.log("NextTick 1");

    process.nextTick(() => {
        console.log("NextTick 2");
    });
});

Promise.resolve().then(() => {
    console.log("Promise 1");

    process.nextTick(() => {
        console.log("NextTick inside Promise");
    });

    Promise.resolve().then(() => {
        console.log("Promise 2");
    });
});

console.log("End");