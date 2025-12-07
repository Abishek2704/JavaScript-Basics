let person = {
  firstName: "Dinesh",
  lastName: "Kumar",
  age: 20,
  isProgrammer: true,
  location: ["Krishnagiri", "Hosur"],
};

console.log(person);
let arr = [1, 3];
console.log(typeof arr);
console.log(typeof person);

//Accessing items from object
let firstName = "firstName";
console.log(person.firstName);
console.log(person.lastName);
console.log(person[firstName]);

//Chaning items in object
person.firstName = "Saran";
console.log(person);

//Deleting items in object
delete person.firstName;
console.log(person);

//Updating items in object
person.age = person.age + 1;
console.log(person);

//add new Property
person.weight = 82;
console.log(person);
