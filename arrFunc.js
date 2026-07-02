let a=[1,2,3,4,5];
console.log(a);

//push
a.push(6);
console.log(a);

//pop()
a.pop();
console.log(a);

//shift()
a.shift();
console.log(a);

//unshift()
a.unshift(0);
console.log(a);

//includes()
let x=a.includes(3);
console.log(x);

//indexOf()
console.log(a.indexOf(3));

//reverse()
a.reverse();
console.log(a);

//sort()
a.sort();
console.log(a);

//concat()
let b=[7,9,8];
let c=a.concat(b);
console.log(c);

//join()
console.log(a.join(" - "));

//map()

let d=a.map((ele)=>{
    return ele*2;
});
console.log(d);

//filter()

let e=a.filter((ele)=>{
    return ele>3;
});
console.log(e);

//find()

let f=a.find((ele)=>{
    return ele>4;
});
console.log(f);


//reduce()
let g=a.reduce((acc,ele)=>{
    return acc+ele;
},0);
console.log(g);