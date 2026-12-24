

const myPromise = new Promise((resolve, reject) => {

    console.log("Preparing pizza...");

    reject("Pizza delivered!");

});


myPromise.then((result)=>{
    console.log(result);
})

myPromise.catch((error)=>{
    console.log(error);
})