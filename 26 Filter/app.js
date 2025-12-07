const computers = [
    {ram : 4,hdd:256},
    {ram: 8,hdd:256},
    {ram:16,hdd:512},
    {ram:32,hdd:512}
]

let filtered = computers.filter((computer)=>{
    return computer.ram>4;
})
console.log(filtered); 