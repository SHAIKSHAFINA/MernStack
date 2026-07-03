//print arr ele
let arr=[3,2,1,4,5];

for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}

//sum of arr ele
let sum=0;
for(let i=0;i<arr.length;i++){
    sum+=arr[i];
}
console.log(sum);

//largest ele in arr
let largest=arr[0];

for(let i=1;i<arr.length;i++){
    if(arr[i]>largest){
        largest=arr[i];
    }
}

console.log(largest);

//smallest ele in arr
let smallest=arr[0];

for(let i=1;i<arr.length;i++){
    if(arr[i]<smallest){
        smallest=arr[i];
    }
}
console.log(smallest);