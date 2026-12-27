

process.on("message",(message)=>{
    console.log("Child receives : ",message);

    process.send({status:"completed"});
    
})