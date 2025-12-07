//Scope in JavaScript refers to the current context of code, which determines the accessibility
// variables to JavaScript.

// There are two types of scopes in JavaScript.

// Global Scope variables are those declared outside of a block.

// Local Scope variable are those declared inside of a block.

let Str1 = "Hello"; // Global variable
{
  let Str = "hi"; // Local variable
  console.log(Str1);
  console.log(Str);
}

//console.log(Str) // Error Str not defined

let intro = function (name) {
  console.log(`My name is ${name}`);
};

let person = {
  name: "Abishek",
  age: 21,
  intro,
  greet: function () {
    console.log(`My name is ${this.name} and I am ${this.age} years old`);
  },
};
console.log(person.intro("Dinesh"));  
console.log(person.greet());  
