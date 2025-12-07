// A function is a block of code that performs a specific task.
// function make the code reusable. you can declare it once and use it multiple times.
// function make the program easier as each small task is devided into a fucntion
// fucntion increases readability
// dry - don't repeat yourself
// syntax -> fucntion function_name(parameter){}


function greet() {
  console.log("Hello Dinesh");
}
greet();
greet();

function sayHello(name) {
  console.log(`Hello ${name}`);
}

sayHello("abishek")
sayHello("Dinesh"); 

function add(x,y) {
    return x+y;
}
console.log(add(4,3)); 

//function declaration 
function sayHello(userName){
    console.log(`Hello ${userName}`)
}

//function expression 
const greeting = function(userName){
    console.log(`Hello ${userName}`); 
}
greeting("Bharath"); 
