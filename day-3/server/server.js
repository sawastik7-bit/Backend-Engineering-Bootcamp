const http = require("node:http");

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/users") {
    let body = "";

    for await (const chunk of req) {
      body += chunk;
    }

    res.write(body);

    
    res.end("req received");
  }
});

server.listen(5000, () => {
  console.log("server is live");
});