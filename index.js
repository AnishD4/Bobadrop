const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');


//got this from the web and helped by a friend
const server = http.createServer((req, res) => {
  try {
    // Normalize URL and prevent directory traversal
    const safeSuffix = path.normalize(decodeURI(req.url)).replace(/^\.+/, '');
    let filePath = path.join(PUBLIC_DIR, safeSuffix);

    // If path is a directory, serve index.html
    if (filePath.endsWith(path.sep)) filePath = path.join(filePath, 'index.html');
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    // If request is root or points to a directory, serve index.html
    if (req.url === '/' || req.url === '') {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }

    if (!fs.existsSync(filePath)) {
      return send404(res);
    }

    const ext = path.extname(filePath).toLowerCase();
    const type = mime[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', type);

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => send404(res));
    stream.pipe(res);
  } catch (err) {
    console.error('Server error', err);
    res.statusCode = 500;
    res.end('500: Internal Server Error');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
