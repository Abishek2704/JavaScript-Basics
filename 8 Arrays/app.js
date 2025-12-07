let fruits = ["Apple", "Orange", "Grape", "Banana"];
console.log(fruits);

//Printing using for of loop
for (let fruit of fruits) {
  console.log(fruit);
}

//Accessing fruit item
console.log(fruits[0], fruits[3]);

//printing using for in loop
for (let i in fruits) {
  console.log(fruits[i]);
}

//Nested Array
const array = [
  1,
  "two",
  [1, 2, 3],
  { name: "Abishek", age: 21 },
  true,
  undefined,
  null,
];
console.log(array[array.length - 2]);
console.log(array[1][1]);

// 1. Concat
console.log("Concat Method");
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = arr1.concat(arr2);
console.log(arr3);

// 2. push - add element at last 
console.log("Push Method");
arr3.push(7);
console.log(arr3);

// 3. includes 
console.log("Includes Method");
console.log(arr3.includes(4)); 

// 4. unshift() - add element at first 
console.log("Unshift Method")
arr3.unshift(0);
console.log(arr3)

// 5. pop() - delete element from last 
console.log("pop Method")
console.log(arr3.pop())
console.log(arr3)

// 6. shift() - delete element from first 
console.log("Shift Method")
console.log(arr3.shift())
console.log(arr3)

// 7. slice() - return element in range 
console.log("Slice element");
console.log(arr3.slice(0,3));

// 8. splice() - return the array after changes 
// first parameter define where to start 
// second parameter define how many element to delete 
// third,fourth... parameters define the elements to be added
fruits = ["Apple", "Orange", "Grape", "Banana"];
fruits.splice(1,2,4,5)
console.log(fruits); 

// 9. sort() - return the sorted array based on alphabetically in strings and in ascending order 
let num = [5,32,84,25,100]
num.sort()
console.log(num); 

num.sort((a,b)=> a-b) // ascending order 
console.log(num)
num.sort((a,b)=> b-a) // descending order 
console.log(num) 

// 10. join() - join the into string
console.log(fruits.join("-")) 

// 11. reverse() - returns the reversed array 
console.log(fruits.reverse()) 