const http = require('http')
const fs = require('fs');
const querystring = require('querystring');
const { buffer } = require('stream/consumers');
http.createServer((req, resp) => {
    fs.readFile('html/form.html', 'utf-8', (err, data) => {
        if (err) {
            resp.write("Error")
            resp.end()
        }
        else {
            if (req.url =="/") {
                resp.setHeader('Content-Type', 'text/html')
                resp.write(data);
                resp.end();
            }
            else if (req.url == "/submit" && req.method=="POST") {
                const databody = [];
                req.on('data', (chunks) => {
                    databody.push(chunks);
                })
                req.on('end', () => {
                    const rawdata = Buffer.concat(databody).toString();
                    const readable = querystring.parse(rawdata);
                    const datastring=`Name ${readable.name} Age ${readable.age} Email ${readable.email} Password ${readable.password}`
                    
                    resp.setHeader('Content-Type','text/html');
                    fs.writeFileSync(`file/${readable.name}.txt`,datastring)
                    resp.write(

                        `<h1>Data Submit</h1>
                        <p><b>Name ${readable.name} </p>
                        <p><b>Age ${readable.age} </p>
                        <p><b>Email ${readable.email}</p> 
                        <p><b>Password ${readable.password} </p>`
                    )
                    resp.end()
                })
            }
        }
    })
}).listen(3000);