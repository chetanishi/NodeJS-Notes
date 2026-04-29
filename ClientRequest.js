

const http = require("http");

http.createServer((req, resp) => {
    console.log(req.method); // display o/p at vs code terminal. firstly you want to refresh webpage after you see o/p at console 
    if (req.url == "/") {
      resp.write("<h1>Home page</h1>");
    } else if (req.url == "/login") {
      resp.write("<h1>Login page</h1>");  // type login in url so you see login page like this http://localhost:5000/login
    } else {
      resp.write("<h1>Other page</h1>"); // see other page when this type of url type  http://localhost:5000/test 
    }
    resp.end(); // End the response
  })
  .listen(5000);