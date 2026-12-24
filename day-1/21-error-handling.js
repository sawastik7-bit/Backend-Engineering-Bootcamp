// console.log("Program started");

// try{
//     const result=10/0;

//     console.log(result);
  

// }catch(error){
//     console.log("Error caught :", error.message);
// }

// console.log("Program continues");


// Promise.reject(new Error("Database unavailable"))
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log("Caught:", error.message);
//     });
    async function fetchData() {
    try {
        const result = await Promise.reject(
            new Error("Request failed")
        );

        console.log(result);

    } catch (error) {
        console.log("Caught:", error.message);
    }
}

fetchData();