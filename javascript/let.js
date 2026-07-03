//let-reassign, redeclare-but not in same scope

function hello(){
    let x=20;
    //let x=22; gives error Identifier 'x' has already been declared
}

function helo(){
    let x=24;
}

let name=23;
name=25;
console.log(name);
