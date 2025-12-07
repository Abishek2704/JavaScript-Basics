// First Method 
let item1 = {
    device:'Phone',
    make:'Redmi',
    model:'Note 9 pro max',
    price:18500,
    quantity:1
}

console.log(item1) 

//Second Method

let item2 = new Object()
item2.device = 'Laptop'
item2.make = 'Lenova',
item2.model = 'LOQ',
item2.price = 57000,
item2.quantity = 1 


//Accessing individual proprerty inside objects

console.log(item1.device)
console.log(item2.make)

//Changing values inside objects 

console.log(item1.make)
item1.make = 'Oneplus'
console.log(item1.make)

//Adding New elements inside objects 
item1.year = 2020
console.log(item1)


//Another method to access elements 
console.log(item1['price'])

//Another method to change element value 
item1['price'] = 20000 
console.log(item1)

//This method is useful in some scenarios 
//Example 

let key = 'quantity'
item1[key] = 2
console.log(item1)           



