//Date:-16-1-26
const fs= require("fs");
//const fh= fs.writeFileSync("abcd","utf-8");
//console.log(fh);

//rename:=
//const data=fs.renameSync("abcd","efgh");

// append:=only to append and read...
const data1=fs.appendFileSync("efgh","wwwwwwwwwwwwwjsjdkm");

// copy:=
const data2=fs.cpSync("efgh","copy");