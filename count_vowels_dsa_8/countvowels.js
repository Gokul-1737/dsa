let a = "gokul";
let b = 0;
for (let c of a){
    if("aeiouAEIOU".includes(c)){
        b++;
    }
}
console.log(b);
