let siswa =
JSON.parse(
localStorage.getItem(
"siswa"
)
) || [];

function render(){

const table =
document.getElementById(
"siswaTable"
);

table.innerHTML = "";

siswa.forEach(
(item,index)=>{

table.innerHTML += `
<tr>

<td>${item.nis}</td>

<td>${item.nama}</td>

<td>${item.kelas}</td>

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

function saveSiswa(){

const nis =
document.getElementById(
"nis"
).value;

const nama =
document.getElementById(
"nama"
).value;

const kelas =
document.getElementById(
"kelas"
).value;

siswa.push({

nis,
nama,
kelas

});

localStorage.setItem(
"siswa",
JSON.stringify(
siswa
)
);

render();

closeModal();

}

function hapus(index){

if(
confirm(
"Hapus siswa?"
)
){

siswa.splice(
index,
1
);

localStorage.setItem(
"siswa",
JSON.stringify(
siswa
)
);

render();

}

}

function searchSiswa(){

const keyword =
document.getElementById(
"search"
).value.toLowerCase();

const rows =
document.querySelectorAll(
"#siswaTable tr"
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