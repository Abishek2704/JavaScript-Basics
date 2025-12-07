// The ternary operator in js is a concise way of writing conditional 
//expressions. It is the only JavaScript operator that takes three operands:
// a condition followed by a question mark (?), an expression to excuse if the condition is true, 
// followed by a colon (:), and an expression to execute if the condition is false.

//syntax condtion ? expression if true : expression if false 

let password = "abcd@12345";

let checkPassword = (password)=>{
    return password.length >=8 ? "Strong Password" : "Weak Password";
}

console.log(checkPassword(password));