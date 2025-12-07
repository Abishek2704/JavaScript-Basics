//Spread Operator
const numbers = [1, 2, 3, 4, 5, 6];
let func = (a, b, c, d) => {
  console.log(a, b, c, d);
};
func(...numbers);

const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];
const totalNums = [...nums1, ...nums2];
console.log(totalNums);

console.log(0, ...totalNums,8,9);

const obj1 = {
    name : "Abishek",
    age: 21,
}
const obj2 = {
    place: "Perambalur",
}
const person = {...obj1,...obj2,work:"Programmer"};
console.log(person);


// Rest Operator 
func = (name,age,...rem)=>{
  console.log(name);
  console.log(age)
  console.log(rem)
}

func("Abishek",21,"Perambalur","Programmer"); 