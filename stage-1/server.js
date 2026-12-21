const http = require('http');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;

// In-memory store
const items = [];

const server = http.createServer((req, res) => {
  // Parse URL and method
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method;

  // Helper for JSON response
  const sendJSON = (statusCode, data) => {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };

  // Helper to read request body
  const getBody = (callback) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const json = body ? JSON.parse(body) : {};
        callback(null, json);
      } catch (err) {
        callback(err);
      }
    });
  };

  // GET /health
  if (pathname === '/health' && method === 'GET') {
    return sendJSON(200, { status: 'ok' });
  }

  // GET /items
  if (pathname === '/items' && method === 'GET') {
    return sendJSON(200, items);
  }

  // POST /items
  if (pathname === '/items' && method === 'POST') {
    return getBody((err, data) => {
      if (err) {
        return sendJSON(400, { error: 'Invalid JSON body' });
      }
      const newItem = {
        id: crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString('hex'),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      items.push(newItem);
      return sendJSON(201, newItem);
    });
  }

  // GET /items/{id}
  const itemMatch = pathname.match(/^\/items\/([^\/]+)$/);
  if (itemMatch && method === 'GET') {
    const id = itemMatch[1];
    const item = items.find(i => i.id === id);
    if (!item) {
      return sendJSON(404, { error: 'Item not found' });
    }
    return sendJSON(200, item);
  }

  // Not found
  return sendJSON(404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
