let s="hello";
let freq={};

for(let i=0;i<s.length;i++){
    freq[s[i]]=freq[s[i]]?freq[s[i]]+1:1;
}
console.log(freq);