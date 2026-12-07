const http = require('http');
const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  const envName = process.env.APP_ENV || 'Default Environment';
  res.end(`<h1>AZ-104 Project 5</h1><p>Version: 1.0 (Production)</p><p>Slot Setting (APP_ENV): ${envName}</p>`);
});

server.listen(port);
