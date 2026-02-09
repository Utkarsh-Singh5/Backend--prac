// 29-01-26

const url= require('url');
const fs= require('fs');
const http = require("http");
let server = http.createServer((request, response) => {
    //4.const da= Date.now();
    // const da= new Date();
    // console.log(da);
    fs.appendFile('serverlog.txt,`${da} ${request.url}:new -request`')
    // //1.console.log(request);
    3.// console.log(request.url);// we get the path...
    2.// response.write("<h1> welcome to server</h1>");
    // response.end();
});
server.listen(3000,'localhost',(err) => {
    if(err){
        console.log("Error in server setup");
    }
    else{
        console.log("Server is running on port http://localhost:3000/about");
    }
});