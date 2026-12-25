let cache=[];

function addData(){

    for(let i=0;i<100000;i++){

        cache.push({
            id:1,
            data:"Node.js memory management"
        })

    }
}

addData();


console.log("Object stored :", cache.length);

cache=[];

console.log("After dereferencing");
console.log(cache.length);
