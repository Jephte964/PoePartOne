console.log("Bigen website loaded");

const form =
document.querySelector(".contact-form");

if(form){

form.addEventListener(

"submit",

function(e){

e.preventDefault();

const inputs =
form.querySelectorAll("input");

const message =
form.querySelector("textarea");

let valid = true;

inputs.forEach(input=>{

if(!input.value){

valid = false;

}

});

if(!message.value){

valid = false;

}

if(!valid){

alert(
"Please complete all fields."
);

return;

}

alert(
"Thank you! Your message has been sent."
);

form.reset();

}

);

}