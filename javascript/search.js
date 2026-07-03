let arr=[5, 2, 8, 1, 9];
let target=19;
let found=false;

for(let i=0;i<arr.length;i++){
    if(arr[i]==target){
        console.log("found");
        found=true;
        break;
    }
}

if(!found){
    console.log("not found");
}
