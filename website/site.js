const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

http.createServer((req, resp) => {
    if (req.url.endsWith('.css')) {
        fs.readFile('.' + req.url, (err, data) => {
            if (err) {
                resp.write('Error loading CSS');
            } else {
                resp.setHeader('Content-Type', 'text/css');
                resp.write(data);
            }
            resp.end();
        });
    }

    else if (req.url == "/index.html" || req.url == "/") {
        fs.readFile('home.html', 'utf-8', (err, data) => {
            if (err) {
                resp.write('err');
            } else {
                resp.setHeader('Content-Type', 'text/html');
                resp.write(data);
            }
            resp.end();
        });
    }

    else if (req.url == "/movies.html") {
        fs.readFile('movies.html', 'utf-8', (err, data) => {
            if (err) {
                resp.write('err');
            } else {
                resp.setHeader('Content-Type', 'text/html');
                resp.write(data);
            }
            resp.end();
        });
    }

    else if (req.url == "/about.html") {
        fs.readFile('about.html', 'utf-8', (err, data) => {
            if (err) {
                resp.write('err');
            } else {
                resp.setHeader('Content-Type', 'text/html');
                resp.write(data);
            }
            resp.end();
        });
    }

    else if (req.url == "/contact.html") {
        fs.readFile('contact.html', 'utf-8', (err, data) => {
            if (err) {
                resp.write('err');
            } else {
                resp.setHeader('Content-Type', 'text/html');
                resp.write(data);
            }
            resp.end();
        });
    }

    else if (req.url == "/submit" && req.method == "POST") {
        let databody = [];
        req.on('data', (chunk) => {
            databody.push(chunk);
        });
        req.on('end', () => {
            let rawdata = Buffer.concat(databody).toString();
            let readabledata = querystring.parse(rawdata);
            let data =
                `
        name: ${readabledata.name}
        Email: ${readabledata.email}
        Message: ${readabledata.message}
      
      `
            resp.setHeader('Content-Type', 'text/html');

            fs.writeFile(`htmlfile/${readabledata.name}.txt`, data, (err) => {
                if (err) {
                    resp.write("Error saving data");
                } else {
                    resp.write("<h2>Form submitted successfully!</h2>");
                }
                resp.end();
            });
        });
    }

    else {
        resp.writeHead(404, { 'Content-Type': 'text/html' });
        resp.write('<h1>404 Page Not Found</h1>');
        resp.end();
    }

}).listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
