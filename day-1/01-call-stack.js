console.log("Program started");

function first() {
    console.log("Inside first");

    second();

    console.log("First completed");
}

function second() {
    console.log("Inside second");

    third();

    console.log("Second completed");
}

function third() {
    console.log("Inside third");
}

first();

console.log("Program finished");