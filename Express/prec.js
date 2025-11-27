import http from 'http'
import fs from 'fs'
import querystring from 'querystring'
http.createServer((req,resp)=>{
    fs.readFile('html/login.html','utf-8',(err,data)=>{
        if(err){
            resp.setHeader('content-type','text/html');
            resp.write('error')
        }
        else{
            if(req.url=='/'){
                resp.setHeader('content-type','text/html');
            resp.write(data);
            resp.end()
            }
            else if(req.url=="/submit"){
                let data=[];
                req.on('data',(chunk)=>{
                    data.push(chunk)
                })
                req.on('end',()=>{
                    let rawdata=Buffer.concat(data).toString();
                    let readdata=querystring.parse(rawdata)
                      resp.setHeader('content-type','text/html');
                    let datasave=` <html>
                    <body>
                    <head>
                    <h1>Data Submmited...</h1>
                    <h1>Name: ${readdata.name}</h1>
                    </br>
                    <h1>Email: ${readdata.email}</h1>
                    </br>
                    <h1>password: ${readdata.password}</h1>
                    </head>
                    </body>
                    </html>`
                    fs.writeFile(`html/${readdata.name}.txt`, datasave, (err) => {
    if (err) {
        console.log("Error saving file:", err);
    } else {
        console.log("File saved successfully");
    }
});
                resp.write(datasave)
                resp.end()
                })
              
            }
        }
    })
    
}).listen(3000)