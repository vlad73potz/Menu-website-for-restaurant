// let empty_ct = '';
const ct = document.getElementById('p-ct');
const btn = document.getElementById('btn');
let counter = 0; 

btn.addEventListener('click', function(){
    counter++;
    ct.innerText = counter;
});



const btn2 = document.getElementById('btn2');


btn2.addEventListener('click', function(){
    document.body.classList.toggle('darktheme');
});


const btn3 = document.getElementById('btn3');
const input = document.getElementById('placeHolder');
const empty_ct = document.getElementById('empthy_ct');

btn3.addEventListener('click', function(){
    const text = input.value;
    if(text !== ""){
        const newItem = document.createElement('li');
        newItem.innerText = text;
        empty_ct.appendChild(newItem);
        input.value = '';
    }

});
