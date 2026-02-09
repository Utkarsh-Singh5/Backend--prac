const url= require('url');
const fs= require('fs');
const http = require("http");
let server = http.createServer((request, response) => {
    console.log(request.url);
    
        switch(request.url){
            case'/':
                     fs.readFile('./components/Home.html',(err,page)=>{
            if(err){
                response.write(err);
                response.end();
            }
            else
            {
                response.write(page);
                response.end();
            }
                
        });
    // response.write("welcome to home page");
    // response.end();
    }
    
    });
server.listen(8000,'localhost',(err) => {
    if(err){
        console.log("Error in server setup");
    }
    else{
        console.log("Server is running on port http://localhost:8000");
    }
});