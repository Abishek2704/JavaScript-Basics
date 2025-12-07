let obj = {
    name : "Abishek",
    age: 21,
    place: "Perambalur"
}

for(let key in obj){
    console.log(key,obj[key]);
}

let arr = [32,28,927,374];
for(let i in arr){
    console.log(i,"->",arr[i]); 
}