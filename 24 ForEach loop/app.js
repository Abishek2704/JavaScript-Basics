let arr = [3,29,97,53];

let func = (val)=>{
    console.log(val);
}
arr.forEach(func);

const words = ["abishek","giri","bharath","dinesh"];

const capital = words.forEach((word,index)=>{
    words[index] =  word[0].toUpperCase() + word.substring(1);
});
console.log(words);

let Sum = 0;
let getSum = (val)=>{
    Sum += val;
}
arr.forEach(getSum);
console.log(Sum); 