const http = require('http');
const fs = require('fs');
const path = require('path');

const host = '127.0.0.1';
const port = process.env.PORT || 3000;
const dataFile = path.join(__dirname, 'data', 'users.json');
const publicDir = path.join(__dirname, 'public');

function readUsers() {
  const raw = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(raw);
}

function writeUsers(users) {
  fs.writeFileSync(dataFile, JSON.stringify(users, null, 2));
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

function serveFile(res, filePath, contentType) {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && url.pathname === '/api/users') {
    sendJson(res, 200, readUsers());
    return;
  }

  const availabilityMatch = url.pathname.match(/^\/api\/users\/([^/]+)\/availability$/);
  if (req.method === 'PATCH' && availabilityMatch) {
    const id = availabilityMatch[1];
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const payload = JSON.parse(body);
        const users = readUsers();
        const user = users.find(entry => entry.id === id);

        if (!user) {
          sendJson(res, 404, { error: 'User not found' });
          return;
        }

        user.available = Boolean(payload.available);
        writeUsers(users);
        sendJson(res, 200, user);
      } catch (error) {
        sendJson(res, 400, { error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  let filePath = publicDir + url.pathname;
  if (filePath.endsWith('/')) {
    filePath += 'index.html';
  }

  const extension = path.extname(filePath);
  const contentType = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8'
  }[extension] || 'application/octet-stream';

  if (url.pathname === '/' || url.pathname.startsWith('/')) {
    serveFile(res, filePath, contentType);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
});

server.listen(port, host, () => {
  console.log(`Availability dashboard running at http://${host}:${port}`);
});
