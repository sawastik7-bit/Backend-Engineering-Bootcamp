const EventEmitter= require("events");


const emitter=new EventEmitter();



emitter.on("schoolOpen",()=>{
    console.log("school is open and you can enjoy this ");

})

emitter.emit("schoolOpen");



