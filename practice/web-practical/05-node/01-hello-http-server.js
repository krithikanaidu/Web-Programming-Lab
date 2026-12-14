// EXPERIMENT 9: simple HTTP server on a specified port that responds "Hello, World!".
// FILES: only this one.  RUN:  node 01-hello-http-server.js   then open http://localhost:3000
// STOP: Ctrl + C in the terminal.
const http = require('http');
const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World!');
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
