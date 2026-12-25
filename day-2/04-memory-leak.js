const cache=[];


setInterval(()=>{

     for (let i = 0; i < 10000; i++) {
    cache.push({
      id: i,
      name: "Backend Engineer",
      data: "Learning memory profiling"
    });
  }

  const memory = process.memoryUsage();

  console.log({
    cacheSize: cache.length,
    heapUsed: (memory.heapUsed / 1024 / 1024).toFixed(2) + " MB",
    rss: (memory.rss / 1024 / 1024).toFixed(2) + " MB"
  });

},2000);