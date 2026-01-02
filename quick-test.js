import http from 'http';

const data = JSON.stringify({ gender: 'women', scentNotes: ['floral'] });

const options = {
  hostname: 'localhost',
  port: 5174,
  path: '/api/recommendations',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  let body = '';
  res.setEncoding('utf8');
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => console.log('BODY:', body));
});

req.on('error', (e) => {
  console.error('problem with request:', e, e.code);
});

req.write(data);
req.end();
