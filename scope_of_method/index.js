// require("./m1");
// require("./m2");

// (function(){
//     let name="utk";
//     console.log(name);
// })();

// (function(){
//     let name="Singh";
//     console.log(name);
// })();


/*Sync:-
const crypto=require("crypto");
const BeforeExe=Date.now();
crypto.pbkdf2Sync("password","salt",100000,512,"sha512");
crypto.pbkdf2Sync("password","salt",100000,512,"sha512");
crypto.pbkdf2Sync("password","salt",100000,512,"sha512");
console.log(Date.now()-BeforeExe);
*/


// Async:-
const crypto=require("crypto");
const BeforeExe=Date.now();
let c=0;
for(let i=0;i<100;i++)
{
    crypto.pbkdf2("password","salt",100000,512,"sha512",() =>{
        c++;
        if(c===100) {
            console.log("Time:",Date.now()-BeforeExe,"ms");
        }
    });
}