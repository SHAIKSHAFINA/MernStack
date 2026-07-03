//== equal
//=== equal value and equal type
//&& - If the first value is falsy (e.g., 0, "", null, undefined, NaN), JavaScript stops immediately 
// and returns that falsy value.
// If the first value is truthy, JavaScript moves on and returns the second value

console.log(5==5);
console.log(5===5);
console.log(5==6);

console.log(5=="5");
console.log(5==="5");

console.log(10&& 20);
console.log(20&& 17 &&6);
console.log(20&& 17 &&!6);


console.log(10 || 20 || (12&&34) || !false);
console.log((10&&20&&34) || !false);