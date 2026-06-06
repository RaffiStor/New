let logs =
JSON.parse(
localStorage.getItem(
"activityLogs"
)
) || [];

function renderLogs(){

const container =
document.getElementById(
"activityContainer"
);

container.innerHTML = "";

if(
logs.length === 0
){

container.innerHTML = `

<div class="activity-card">

<div class="activity-title">

Belum ada aktivitas

</div>

</div>

`;

return;

}

logs.reverse().forEach(
(log)=>{

container.innerHTML += `

<div class="activity-card">

<div class="activity-title">

${log.action}

</div>

<div class="activity-time">

${log.time}

</div>

</div>

`;

});

}

function clearLogs(){

if(
confirm(
"Hapus semua aktivitas?"
)
){

localStorage.removeItem(
"activityLogs"
);

logs = [];

renderLogs();

}

}

renderLogs();