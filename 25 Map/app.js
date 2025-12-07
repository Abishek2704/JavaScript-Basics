

let arr = [2, 35, 68, 23];
let double = arr.map((val) => val * 2);

let persons = [
  { firstName: "Dinesh", lastName: "kumar" },
  { firstName: "Ajith", lastName: "kumar" },
  { firstName: "Dhoni", lastName: "Karthick" },
];

let result = persons.map(({firstName,lastName}) => {
  return [firstName, lastName];
});
console.log(result); 

let arr2 = [];
for(let i=0;i<5;i++){
    arr2.push(Math.round(Math.random()*10));
}
console.log(arr2)

let multiply = (val)=>{
    return val*10;
}
let result2 = arr2.map(multiply) 
console.log(result2);

