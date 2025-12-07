item = {
    device : 'Phone',
    make : 'Redmi',
    price : 20000,
    specs : {
        processor : 'Snapdragon 720G',
        RAM : '6GB',
        ROM : '64GB',
        Camera : '64mp quad cammera'
    },
    cameras : [64,12,5,2]
}

//Accessing nested object 
console.log(item.specs)

//Accessing Property elements of nested object
console.log(item.specs.processor)

//Accessing array inside objects 
console.log(item.cameras)

//Accessing inner array elements inside objects 
console.log(item.cameras[0])


