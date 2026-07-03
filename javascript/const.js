//const-can't be reassigned or redeclared-within scope

const name="Safina";

function hello(){
    const name="Safiya";
    console.log(name);
}

function hello2(){
    console.log(name);
}

hello();
hello2();
