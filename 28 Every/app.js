let arr = [4,6,2,9];

let flag = arr.every((ele)=>{
    return ele>3;
})
console.log(flag);
flag = arr.every((ele)=>{
    return ele>1;
})
console.log(flag); 