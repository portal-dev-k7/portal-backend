import http from 'node:http';
import { config } from './config.js';

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ service: 'portal-backend', status: 'ok', version: '2.3.1' }));
  }
  res.statusCode = 404;
  res.end('Not found\n');
});

server.listen(process.env.PORT ?? 3000, () => console.log(`portal-backend (${config.env}) listening`));
