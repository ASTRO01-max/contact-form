"6-mashq"
// let input = document.querySelector('.input')
// let btn = document.querySelector('.btn');



// btn.addEventListener('click', function(){
//     if (input.type == "text") {
//         input.type = "password"
//     }
//     else {
//         input.type = "text"
//     }
// })

"1-mashq"
// let input = document.querySelector('.input')
// let btn = document.querySelector('.log');

// let log = input

// log.addEventListener('input', function(){
//     btn.textContent = input.value
// })

"2-mashq"
// let input = document.querySelector('.input')
// let btn = document.querySelector('.log');

// btn.addEventListener('submit', function(){
//     alert("Bo'ldi")
// })

"7-mashq"
// let input = document.querySelector('.input');
// let error = document.querySelector('.error');

// input.addEventListener('blur', function () {
//     if (input.value === '') {
//         error.textContent = "Iltimos, maydonni to'ldiring.";
//     } else {
//         error.textContent = '';
//     }
// });


let input = document.querySelector('.input')
let txt = document.querySelector('.txt')
let type = document.querySelector('.type')

let log = input

log.addEventListener('input', function(){
    if (input.value != "" && input.textContent.includes() == type.textContent.includes()){
        txt.textContent = input.value
        txt.style.color = 'green'
    }
    else if (input.textContent.includes() != type.textContent.includes()){
        txt.textContent = input.value
        txt.style.color = 'red'
    }
})

