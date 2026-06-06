let files =
JSON.parse(
localStorage.getItem(
"uploadedFiles"
)
) || [];

function render(){

const list =
document.getElementById(
"fileList"
);

list.innerHTML = "";

files.forEach(
(item,index)=>{

list.innerHTML += `

<div class="file-card">

<h3>
${item.name}
</h3>

<p>
${item.size}
</p>

<button
onclick="hapus(${index})">

Hapus

</button>

</div>

`;

});

}

function uploadFile(){

const input =
document.getElementById(
"fileInput"
);

const selected =
input.files;

if(
selected.length === 0
){

alert(
"Pilih file terlebih dahulu"
);

return;

}

for(
let file of selected
){

files.push({

name:file.name,

size:
(
file.size / 1024
).toFixed(2)
+ " KB"

});

}

localStorage.setItem(
"uploadedFiles",
JSON.stringify(
files
)
);

render();

input.value = "";

}

function hapus(index){

if(
confirm(
"Hapus file?"
)
){

files.splice(
index,
1
);

localStorage.setItem(
"uploadedFiles",
JSON.stringify(
files
)
);

render();

}

}

render();