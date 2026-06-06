if(
!localStorage.getItem(
"login"
)
){

window.location.href =
"index.html";

}

document.getElementById(
"username"
).innerText =
localStorage.getItem(
"username"
) || "Admin";

function logout(){

localStorage.clear();

window.location.href =
"index.html";

}