//Serving HTML File Read and serve an HTML file using fs and http modules.
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    // Define the path to the HTML file
    const filePath = path.join(__dirname, 'index.html');

    // Read the HTML file asynchronously
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Error loading HTML file');
            return;
        }
        
        // Serve the HTML with a 200 OK status
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});