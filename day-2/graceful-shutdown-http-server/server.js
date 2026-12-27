const http = require("http");

const server = http.createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/plain" });
  console.log("A new visitor");

  setTimeout(() => {
    response.end("Hello, GeeksforGeeks!\n");
  }, 7000);
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

let shuttingDown = false;

process.on("SIGINT", () => {
  if (shuttingDown) return;

  shuttingDown = true;
  console.log("Graceful shutdown initiated...");

  server.close((err) => {
    if (err) {
      console.error(err);
      process.exitCode = 1;
      return;
    }

    console.log("Server closed successfully.");
  });

  server.closeIdleConnections();
});