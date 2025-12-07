let nav = document.querySelector('#col') 
let back = document.getElementById('container') 
let btn = document.getElementById('btn') 
btn.addEventListener('click',change_bg) 

change_bg()

function change_bg(){
    let col = '';
    let first = Math.floor(Math.random()*255);
    let second = Math.floor(Math.random()*255);
    let third = Math.floor(Math.random()*255);
    back.style.backgroundColor = `rgb(${first},${second},${third})`; 
    nav.innerHTML = `rgb(${first},${second},${third})`; 
    console.log(`rgb(${first},${second},${third})`);
}



