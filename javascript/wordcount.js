let s="hello world , welcome to dynamic programming";
let words=s.split(" ");
let count={};

for(let i=0;i<words.length;i++){
    count[words[i]]=count[words[i]]?count[words[i]]+1:1;
}

console.log(count);
console.log(words.length);