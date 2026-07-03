//anonymuous function
 function(a,b){
    console.log("Hello");
 }

 ()=> {};

//func exp
const add=function(){
    console.log("Add");
}

// arrow function
const add2=()=>{
    console.log("Add");
}

//callback function

function greet(name){
    console.log(`Hello, ${name}!`);
}

function processUserInput(callback){
    const name="Safina";
    callback(name);
}

processUserInput(greet);