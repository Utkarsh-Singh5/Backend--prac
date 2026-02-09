const http = require("http");
let server = http.createServer((request, response) => {
});
server.listen(8000,'localhost',(err) => {
    if(err){
        console.log("Error in server setup");
    }
    else{
        console.log("Server is running on port 8000");
    }
});