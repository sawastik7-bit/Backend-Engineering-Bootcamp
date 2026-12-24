const {spawn} = require("child_process");


const child=spawn("node", ["--version"]);

child.stdout.on('data',(data)=>{
    console.log("Output : ",data.toString());

})

child.on("close",(code)=>{
    console.log("Child exited with code :", code);

})


