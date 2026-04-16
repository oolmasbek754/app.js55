const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/") {
    res.end(JSON.stringify({ message: "Home page ishlayapti " }));
  }

  else if (req.method === "GET" && req.url === "/api") {
    res.end(JSON.stringify({ status: "success", data: "API ishlayapti" }));
  }

  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not found " }));
  }
});

server.listen(PORT, () => {
  console.log(`Server ishlayapti: http://localhost:${PORT}`);
});
