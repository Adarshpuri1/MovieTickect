const http=require('http');
const file=require('./from1');//path
http.createServer((req,resp)=>{
    resp.setHeader('Content-Type','text/html')
    file(req,resp);
    resp.end();
}).listen(3000);