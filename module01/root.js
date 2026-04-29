let http=require('http');
let userForm=require('./userForm');
let userDataSubmit=require('./userDataSubmit');

http.createServer((req,resp) => {
     resp.writeHead(200,{'Content-Type' : "text/html"});
     if(req.url === '/')
     {
         userForm(req,resp);
     }
     else if(req.url === '/submit')
     {
        userDataSubmit(req,resp);
     }
       resp.end();
}).listen(3200);