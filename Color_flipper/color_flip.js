let nav = document.querySelector('.col') 
let back = document.getElementById('container') 
let btn = document.getElementById('#btn') 
btn.addEventListener('click',change_bg)
let arr = [0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F']

change_bg()

function change_bg(){
    let col = "#"
    for (let i=1;i<=6;i++)
    {
        let val = random_val()
        col += val 
    }
    console.log(col)
    back.style.ba
}


function random_val(){
    let val = Math.floor(Math.random()*16)
    return arr[val]
}