//The find() method is another built-in-array helper in JavaScript 
// that allows you to find the first element in an array that matches a 
// specific condition. It returns the value of the first element 
// that satisfies the given testing function, or undefined if no element is found.

const computers = [
    {ram : 4,hdd:256},
    {ram: 8,hdd:256},
    {ram:16,hdd:512},
    {ram:32,hdd:512}
]

let filtered = computers.find((computer)=>{
    return computer.ram===8;
})
console.log(filtered); 