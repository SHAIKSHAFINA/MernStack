let s="Javascript";
let vowels="aeiouAEIOU";

let c=0;

for(let i=0;i<s.length;i++){
    if(vowels.includes(s[i])){
        c++;
    }
}
console.log(c);
