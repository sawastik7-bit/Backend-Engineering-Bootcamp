const fs = require("fs");

const readable=fs.ReadStream("large-file.txt");


readable.on("data",(chunk)=>{
    console.log("chunk received");
    console.log("Chunk size is : ", chunk.length);

    
})

readable.on("end",()=>{
    console.log("File reading complete");
});

readable.on("error", (err) => {
    console.log("Error:", err.message);
});

