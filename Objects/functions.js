let item1 = {
    device:'Phone',
    make:'Redmi',
    model:'Note 9 pro max',
    price:18500,
    quantity:1,
    call : function(){
        console.log("India's No:1 brand")
    },
    //Another way to create function() 
    print(){
        console.log("Most Sold SmartPhone of the Year") 
    }
}

//Accessing function inside objects 
//We need to include  curly brackets ()
item1.call() 

item1.print() 





