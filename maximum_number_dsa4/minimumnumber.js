let a = [20, 30, 40, 50, 80];
let b=a[0];
for(let num of a)
    {
        if (num > b){
            b=num;
        }
    }
    console.log(b);