// JSON

let jsonObject = {
  name: "Abishek",
  age: 21,
  email: "abishek60@gmail.com",
  hobbies: ["Playing", "Coding", "Cleaning"],
  address: {
    city: "Perambalur",
    pincode: 621115,
  },
};

let jsonString = JSON.stringify(jsonObject);
console.log(jsonString);
jsonObject = JSON.parse(jsonString);
console.log(jsonObject);
