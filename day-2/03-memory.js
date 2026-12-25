const buffers=[];

function showMemory(label){
const memory=process.memoryUsage();

console.log(`\n${label}`);


console.log({rss: (memory.rss / 1024 / 1024).toFixed(2) + " MB",
    heapTotal: (memory.heapTotal / 1024 / 1024).toFixed(2) + " MB",
    heapUsed: (memory.heapUsed / 1024 / 1024).toFixed(2) + " MB",
    external: (memory.external / 1024 / 1024).toFixed(2) + " MB",
    arrayBuffers: (memory.arrayBuffers / 1024 / 1024).toFixed(2) + " MB"});
}

showMemory("Before allocation");



for (let i = 0; i < 100; i++) {
  buffers.push(Buffer.alloc(1024 * 1024));
}

showMemory("After allocation");

buffers.length = 0;

showMemory("After clearing references");