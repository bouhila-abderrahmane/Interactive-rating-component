//declaration//
let rate = document.querySelectorAll('.num');
let btn = document.querySelector('.btn');
let container1 = document.querySelector('.container1');
let container2 = document.querySelector('.container2');
let rated = false;
let number = document.getElementById('rating')
let rating = null;

//rating buttons//
rate.forEach(function(button){
    button.onclick = function(){
        rated = true;
        rating = button.textContent;
    }})

//submit button//
btn.onclick = function(){
    if(rated === true){
   container1.classList.add('hide');
   container2.classList.remove('hide');
   number.textContent = ` You selected ${rating} out of 5`;
}}