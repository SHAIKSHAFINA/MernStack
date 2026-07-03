let n=10;
let m=20;

console.log(n);
console.log(m);
let t=n;
n=m;
m=t;

console.log(n);
console.log(m);

(n,(m=n),m);
console.log(n);
console.log(m);