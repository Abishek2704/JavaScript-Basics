let arr = [1, 2, 3, 4];

let sumFunc = (p, c) => {
  return p + c;
};
let total = arr.reduce(sumFunc);
console.log(total);

let ages = [4, 25, 52, 23];
let oldestAge = ages.reduce((p, c) => {
  return c > p ? c : p;
}, 0);
console.log(oldestAge);


arr = [1,35,273,72,1,35,827,4]

let frequencyCount = arr.reduce((Count,word)=>{
    Count[word] = (Count[word] || 0) + 1;
    return Count;
},{})

console.log(frequencyCount); 