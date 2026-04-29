

const http = require("http");
const arg = process.argv;
const port = arg[2];

http.createServer((req, resp) => {
    resp.write("test input from cmd");
    resp.end();
  })
  .listen(port);


            // process.argv is an array:
            // Index 0 → Node path
            // Index 1 → File path
            // Index 2 onwards → Actual input values
            // nodemon command-line-input.js 4100   when we type port number in terminal so server are start that port number
            // nodemon command-line-input.js 4200  whenever run file that time give port number