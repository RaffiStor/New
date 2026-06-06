function saveProfile(){

const name =
document.getElementById(
"adminName"
).value;

const email =
document.getElementById(
"adminEmail"
).value;

localStorage.setItem(
"adminName",
name
);

localStorage.setItem(
"adminEmail",
email
);

alert(
"Profil berhasil disimpan"
);

}

function changePassword(){

const oldPass =
document.getElementById(
"oldPassword"
).value;

const newPass =
document.getElementById(
"newPassword"
).value;

if(
oldPass === "Raffi241"
){

localStorage.setItem(
"password",
newPass
);

alert(
"Password berhasil diganti"
);

}else{

alert(
"Password lama salah"
);

}

}

function toggleDarkMode(){

document.body.classList.toggle(
"dark-mode"
);

localStorage.setItem(
"darkmode",
document.body.classList.contains(
"dark-mode"
)
);

}

function backupData(){

const data = {

siswa:
JSON.parse(
localStorage.getItem(
"siswa"
) || "[]"),

guru:
JSON.parse(
localStorage.getItem(
"guru"
) || "[]"),

pengumuman:
JSON.parse(
localStorage.getItem(
"pengumuman"
) || "[]"),

users:
JSON.parse(
localStorage.getItem(
"users"
) || "[]")

};

const blob =
new Blob(
[
JSON.stringify(
data,
null,
2
)
],
{
type:"application/json"
}
);

const a =
document.createElement(
"a"
);

a.href =
URL.createObjectURL(
blob
);

a.download =
"backup-sekolah.json";

a.click();

}