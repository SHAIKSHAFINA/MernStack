function calculate(a,b,op){
    if(op=="+"){
        return a+b;
    }
    else if(op=="-"){
        return a-b;
    }
    else if(op=="*"){
        return a*b;
    }
    else if(op=="/"){
        return a/b;
    }
    else if(op=="%"){
        return a%b;
    }
}

console.log(calculate(10,20,"+"));
console.log(calculate(10,20,"-"));
console.log(calculate(10,20,"*"));
console.log(calculate(10,20,"/"));
console.log(calculate(10,20,"%"));