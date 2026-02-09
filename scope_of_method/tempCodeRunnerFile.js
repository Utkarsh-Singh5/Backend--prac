const crypto=require("crypto");
const BeforeExe=Date.now();
crypto.pbkdf2Sync("password","salt",100000,512,"sha512");
crypto.pbkdf2Sync("password","salt",100000,512,"sha512");
crypto.pbkdf2Sync("password","salt",100000,512,"sha512");
console.log(Date.now()-BeforeExe);