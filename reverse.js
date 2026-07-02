let n=123;
let reverse=0;

while(n>0){
    let d=n%10;
    reverse=reverse*10+d;
    n=parseInt(n/10);
}
console.log(reverse);