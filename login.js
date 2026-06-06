const form =
document.getElementById(
"loginForm"
);

form.addEventListener(
"submit",
function(e){

e.preventDefault();

const username =
document.getElementById(
"username"
).value;

const password =
document.getElementById(
"password"
).value;

if(
username === "admin" &&
password === "Raffi241"
){

localStorage.setItem(
"login",
"true"
);

localStorage.setItem(
"username",
username
);

const btn =
document.querySelector(
".login-btn"
);

btn.innerHTML =
"Loading...";

btn.disabled = true;

setTimeout(()=>{

window.location.href =
"dashboard.html";

},1500);

}else{

alert(
"Username atau Password Salah!"
);

}

});