let pengumuman =
JSON.parse(
localStorage.getItem(
"pengumuman"
)
) || [];

function render(){

const grid =
document.getElementById(
"announcementGrid"
);

grid.innerHTML = "";

pengumuman.forEach(
(item,index)=>{

grid.innerHTML += `

<div class="card">

<h3>
${item.judul}
</h3>

<p>
${item.isi}
</p>

<button
class="delete-btn"
onclick="hapus(${index})">

Hapus

</button>

</div>

`;

});

}

function savePengumuman(){

const judul =
document.getElementById(
"judul"
).value;

const isi =
document.getElementById(
"isi"
).value;

pengumuman.push({

judul,
isi

});

localStorage.setItem(
"pengumuman",
JSON.stringify(
pengumuman
)
);

render();

closeModal();

}

function hapus(index){

if(
confirm(
"Hapus pengumuman?"
)
){

pengumuman.splice(
index,
1
);

localStorage.setItem(
"pengumuman",
JSON.stringify(
pengumuman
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