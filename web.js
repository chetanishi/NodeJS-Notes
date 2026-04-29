

let http=require('http');
let fs=require('fs')
let querystring=require('querystring');


 http.createServer((req,resp) => {
    if(req.url== '/' && req.method == 'GET')
    {
      fs.readFile('HTML/web.html', 'utf-8', (error,data)=> {
         if(error)
         {
           resp.writeHead(500 , {'content-type': 'text/plain'})
           resp.end('Internal server error');
           return
         }

           resp.writeHead(200,{'content-type': 'text/html'});
           resp.end(data)

      })
    }

      if(req.url == '/submit' && req.method == 'POST')
      {
         let dataBody=[];
         req.on('data', (chunk) => {
            dataBody.push(chunk);
         } )

         req.on('end', () => {
            let concatdata=Buffer.concat(dataBody).toString();
            let redableData=querystring.parse(concatdata);
            console.log(redableData);

             resp.writeHead(200, {'content-type':'text/html'});
         
             resp.end(` 
            <h1>Data Submitted</h1>
            <p>Name: ${redableData.name}</p>
            <p>Email: ${redableData.email}</p>
          `)
         })

        
      }

    //  resp.end();
 }).listen(3200)