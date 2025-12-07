for (let i = 0; i <= 5; i++) {
  console.log(i);
}
console.log(i);

for (var i = 0; i <= 5; i++) {
  console.log(i);
}
console.log(i);

for(let i=0; i<=5; i++){
    console.log("Outer Loop");
    for(let j=0;j<=5; j++){
        console.log("Inner loop"); 
    }
}

for(let ele of "Abishek"){
    console.log(ele);
}
for(let ele in "Abishek"){
    console.log("Abishek"[ele]);
}