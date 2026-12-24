const { exec } = require("child_process");
const { EventEmitter } = require("events");
const fs=require("fs");

const { Transform,pipeline } = require("stream");


const event=new EventEmitter();

event.on("starting",()=>{
    console.log("The event has started");
})

event.on("failed",()=>{
    console.log("Pipeline processing failed");
})

event.on("processing complete",()=>{
    console.log("event processing completed");
})

let file_name=process.argv[2];
if(!file_name){
    console.log("file name not found in arguments ! ");
return;
}

console.log(file_name);

const readable=fs.createReadStream(file_name.toString());
const writable=fs.createWriteStream("output.txt");

const uppercase=new Transform({
    transform(chunk,encoding,callback){

    const result=chunk.toString().toUpperCase();

    callback(null,result);


    }
})
event.emit("starting");

pipeline(readable,uppercase,writable,(err)=>{
    if(err){
        console.log("Error in the pipeline process : ", err.message);
      event.emit("failed");
        return;
    }

    console.log("Pipeline process completed");
})

event.emit("processing complete");






exec("node --version",(error,stdout,stderr)=>{
if(error){
    console.log("Some fault in process");
    return;
}

if(stderr){
    console.log("Error in output stream");
    return;
}
console.log("The version is :",stdout);

})