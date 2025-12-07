let firstName = "   Dinesh  ";
let lastName = "Kumar";
console.log(firstName);
console.log(lastName);
console.log(firstName + lastName);

// 1. Concatenation
let fullName = firstName + lastName;
console.log(fullName);
fullName = firstName.concat(lastName);
console.log(fullName);

// 2. Append
firstName += " " + lastName;
console.log(firstName);

// 3. length
console.log(fullName.length);

// 4. Cases
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());

// 5. Slicing
console.log(fullName.slice(0, 6));

// 6. Split & join
console.log(fullName.split(""));
let arr = fullName.split("");
console.log(arr);
console.log(arr.join(""));

// 7. Includes 
console.log(firstName.includes("n")); 

// 8. Trim 
firstName = "   Dinesh  ";
console.log(firstName.trim())

// template literals 
let Str = `Hello 
    text 
    1
    2
`;
console.log(Str); 

fullName = `${firstName} ${lastName}`; 
console.log(fullName); 


//Type Conversion 
console.log("Type Conversion"); 
let money = 50;
console.log(typeof money); 
money = "50";
console.log(typeof money); 

// String to number 
console.log("String to Number")
money = parseInt(money)
money = +money;
money = Number(money);
console.log(typeof money); 


//Number to String 
money = money.toString();
money = String(money); 
money = ""+ money; 
console.log(typeof money);

//String to Decimal 
money = "50.23"; 
money = parseFloat(money); 
console.log(money);
console.log(typeof money); 