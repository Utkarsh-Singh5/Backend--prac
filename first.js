//Modules:-
/*function printmsg(){
    console.log("Utkarsh Singh");
};
module.exports=printmsg;
*/

//2. two types to export the func.:-
//1.default,2. named

/*function utk(){
    console.log("hritu");
};
function hritu(){
    console.log("tera baap aaya");
};
// use of named module:-for sending more than one function:=(use {} to send more than one func.)
module.exports={utk,hritu};*/

//3. use of simple export func.:=
//a.
//exports.add=(a,b)=>{console.log(a+b);}

//b.
module.exports=function add(a,b){
    console.log(a+b);
}


//4. name export without{}:=

