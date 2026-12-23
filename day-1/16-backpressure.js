const fs=require("fs");

writestream=fs.createWriteStream("output.txt",{
    highWaterMark:1024
});


let i=0;

function writeData(){


    while(i<100000){

        const canContinue=writestream.write(`This is the ${i}th line written `);

        i++;
        if(!canContinue){
console.log("Back pressure detected");

writestream.once("drain",()=>{
    console.log("drain event fired !");
})

writeData();

        }
        return;

    }
    writestream.end();
}

writeData();


writable.on("finish", () => {
    console.log("All data written!");
});