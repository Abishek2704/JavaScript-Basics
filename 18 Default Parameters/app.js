const func = (flag=false)=>{
    if(flag==true){
        for(let i=0;i<=5;i++){
            console.log(`Count ${i}`);
        }
    }
}
func()

const func2 = (rate=0)=>{
    if(rate<3){
        console.log("Low Rating :(");
    }
    else{
        console.log("High Rating :)");
    }
}
func2(5)

const mul = (a,b=1)=>{
    return a*b;
}
console.log(mul(4))