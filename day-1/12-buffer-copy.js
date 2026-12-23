const original = Buffer.from("WORLD");

const copied = Buffer.alloc(5);
original.copy(copied);

const sliced = original.subarray(0, 2);

sliced[0] = 72;

console.log(original.toString());
console.log(copied.toString());
console.log(sliced.toString());