const fs = require('fs');
const http = require('http');

const server = http.createServer((req, res) => {
  fs.readFile('message.txt', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Erreur serveur");
      return;
    }
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(data);
  });
});

server.listen(8080);
res.writeHead(200, { "Content-Type": "text/html" });
res.end(`
  <h1>Mon serveur Node</h1>
  <p>${data}</p>
  <footer>TP Node.js</footer>
`);
