const fs=require("fs");
const { Transform, pipeline } = require("stream");



const readable=fs.createReadStream("input.txt");

const uppercase= new Transform({
    transform(chunk,encoding,callback){
        const result=chunk.toString().toUpperCase();

        callback(null,result);
    }
})


const writable=fs.createWriteStream("output.txt");

pipeline(
    readable,uppercase,writable,(err)=>{
        if(err){
            console.log("Pipeline failed : ", err.message);
            return;
        }
         console.log("Pipeline completed successfully");

    }
)


// here we didnt did pipe chaining , we just passed everything to one function 
