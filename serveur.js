const http = require('http');

const PORT = process.argv[2] || 4000;

const server = http.createServer((req, res) => {
  res.end("Serveur dynamique");
});

server.listen(PORT, () => {
  console.log(`Serveur sur le port ${PORT}`);
});
