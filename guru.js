let guru =
JSON.parse(
localStorage.getItem(
"guru"
)
) || [];

function render(){

const table =
document.getElementById(
"guruTable"
);

table.innerHTML = "";

guru.forEach(
(item,index)=>{

table.innerHTML += `

<tr>

<td>${item.nip}</td>

<td>${item.nama}</td>

<td>${item.mapel}</td>

<td>

<button
class="edit-btn">

Edit

</button>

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

function saveGuru(){

const nip =
document.getElementById(
"nip"
).value;

const nama =
document.getElementById(
"nama"
).value;

const mapel =
document.getElementById(
"mapel"
).value;

guru.push({

nip,
nama,
mapel

});

localStorage.setItem(
"guru",
JSON.stringify(
guru
)
);

render();

closeModal();

}

function hapus(index){

if(
confirm(
"Hapus guru?"
)
){

guru.splice(
index,
1
);

localStorage.setItem(
"guru",
JSON.stringify(
guru
)
);

render();

}

}

function searchGuru(){

const keyword =
document.getElementById(
"search"
).value
.toLowerCase();

const rows =
document.querySelectorAll(
"#guruTable tr"
);

rows.forEach(
row=>{

row.style.display =
row.innerText
.toLowerCase()
.includes(keyword)
?
""
:
"none";

});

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