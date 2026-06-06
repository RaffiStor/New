let users =
JSON.parse(
localStorage.getItem(
"users"
)
) || [];

function render(){

const table =
document.getElementById(
"userTable"
);

table.innerHTML = "";

users.forEach(
(item,index)=>{

table.innerHTML += `

<tr>

<td>${item.username}</td>

<td>${item.role}</td>

<td class="${
item.status === 'Aktif'
?
'status-active'
:
'status-off'
}">

${item.status}

</td>

<td>

<button
class="delete-btn"
onclick="hapus(${index})">

Hapus

</button>

</td>

</tr>

`;

});

}

function saveUser(){

const username =
document.getElementById(
"username"
).value;

const role =
document.getElementById(
"role"
).value;

const status =
document.getElementById(
"status"
).value;

users.push({

username,
role,
status

});

localStorage.setItem(
"users",
JSON.stringify(
users
)
);

render();

closeModal();

}

function hapus(index){

if(confirm(
"Hapus user?"
)){

users.splice(
index,
1
);

localStorage.setItem(
"users",
JSON.stringify(
users
)
);

render();

}

}

function openModal(){

document.getElementById(
"modal"
).style.display =
"flex";

}

function closeModal(){

document.getElementById(
"modal"
).style.display =
"none";

}

render();