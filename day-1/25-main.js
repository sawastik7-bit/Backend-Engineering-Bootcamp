const {Worker} = require("worker_threads");


console.log("Main thread started ");

const worker= new Worker("./26-worker.js");

worker.on('message',(result)=>{
    console.log("Resulf from worker :", result);
})

worker.on("error",(error)=>{
    console.error("Worker error : ",error);
})

worker.on('exit',(code)=>{
    console.log("Worker exited with code :" , code);
})