const {exec} = require("child_process");

console.log("Parent process started");

exec("node --version",(err,stdout,stderr)=>{
    if(err){
        console.err("Execution error :",err.message);
        return;
    }
    if(stderr){
        console.error("Command stderr: ",stderr);
    }

    console.log("Child process output: ",stdout);
})

console.log("Parent process continues");



