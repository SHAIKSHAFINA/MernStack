let s="madam";
let reverse="";

for(let i=s.length-1;i>=0;i--){
    reverse+=s[i];
}

if(s==reverse){
    console.log("palindrome");
}
else{
    console.log("not a palindrome");
}