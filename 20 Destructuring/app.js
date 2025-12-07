//Destructuring allows us to "Unpack" values from data-structurs (Arrays,Objects
//into separate distinct variables.

//Array Destructuring
const arr = ["one", "two", "three", "four"];

const [one, two] = arr;
console.log(one, two);

let a, b;
[a = 5, b = 2] = [];
console.log(a, b); //default value will be printed
[a = 5, b = 2] = ["one", "Hello"];
console.log(a, b);

let func = () => {
  return [1, 2, 3];
};
let c;
[a, , c] = func();
console.log(a, c);

//Object Destructuring 
let obj = {
    name: "Abishek",
    age: 21,
    place: "Perambalur",
    work: "Programmer",
}
let {name,place,work} = obj; 
console.log(name,place,work); 


let obj2 = {x:100,y:200};
let {x:new1,y:new2} = obj2;
console.log(new1,new2);

let {age,...details} = obj;
console.log(age);
console.log(details); 

let func2 = ({name,age,place})=>{
    console.log(`Name :${name}`);
    console.log(`Age : ${age}`);
    console.log(`Place : ${place}`);
}
func2(obj);



const data = {
  user: {
    id: 123,
    Name: "John Doe",
    Age: 30,
    email: "john.doe@example.com",
    address: {
      city: "New York",
      country: "USA",
    },
    hobbies: ["Reading", "Painting", "Cooking"],
    scores: {
      math: 95,
      science: 88,
      history: 75,
    },
  },
  products: [
    { id: 1, Name: "Laptop", price: 1000 },
    { id: 2, Name: "Phone", price: 800 },
    { id: 3, Name: "Tablet", price: 500 },
  ],
  settings: {
    darkMode: true,
    notifications: {
      email: true,
      sms: false,
      push: true,
    },
    language: "English",
  },
};

// Extracting data using object destructuring
const {
  user: {
    Name,
    Age,
    address: { city, country },
    hobbies,
    scores: { math, science, history },
    email,
  },
  products: [product1, product2, product3],
  settings: {
    darkMode,
    notifications: {
      email: emailNotifications,
      sms: smsNotifications,
      push: pushNotifications,
    },
    language,
  },
} = data;

// Logging the extracted data using template literals
console.log(`Name: ${Name}`);
console.log(`Age: ${age}`);
console.log(`Address: ${city}, ${country}`);
console.log(`Hobbies: ${hobbies.join(", ")}`);
console.log(`Math Score: ${math}`);
console.log(`Science Score: ${science}`);
console.log(`History Score: ${history}`);
console.log(`Product 1: ${product1.Name} - $${product1.price}`);
console.log(`Product 2: ${product2.Name} - $${product2.price}`);
console.log(`Product 3: ${product3.Name} - $${product3.price}`);
console.log(`Dark Mode: ${darkMode}`);
console.log(`Email Notifications: ${emailNotifications}`);
console.log(`SMS Notifications: ${smsNotifications}`);
console.log(`Push Notifications: ${pushNotifications}`);
console.log(`Language: ${language}`);