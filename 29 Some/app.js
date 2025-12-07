let arr = [3,8,29,58];

let flag = arr.some((ele)=>{
    return ele<5;
})
console.log(flag);

flag = arr.some((ele)=>{
    return ele>70;
})
console.log(flag);

