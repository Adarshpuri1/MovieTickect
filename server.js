const http=require('http');
const fs=require('fs');
http.createServer((req,resp)=>{
    fs.readFile('html/web.html','utf-8',(err,data)=>{
        if(err){
            resp.setHeader('Content-Type','text/html')
            resp.write("This file have some error")
            resp.end()
        }
        resp.setHeader('Content-Type','text/html')
        resp.write(data);
        resp.end();
    })
}).listen(3000);