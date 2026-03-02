function accountCreation(){
let username=document.getElementById("username").value.trim();
let password=document.getElementById("password").value;
let output=document.getElementById("output");

if(username.length<7){
output.innerText="Username must be at least 7 characters long.";
return;
}

if(password.length<10){
output.innerText="Password must be at least 10 characters long.";
return;
}

if(!/[a-zA-Z]/.test(password)){
output.innerText="Password must contain at least one letter.";
return;
}

if(!/[0-9]/.test(password)){
output.innerText="Password must contain at least one number.";
return;
}

output.innerText="Account successfully created.";
}

function teamChecker(){
let reg=document.querySelector('input[name="registration"]:checked');
let clear=document.querySelector('input[name="clearance"]:checked');
let section=document.getElementById("section").value;
let output=document.getElementById("teamOutput");

if(!reg||!clear){
output.innerText="Please answer all questions first.";
return;
}

if(reg.value!=="registered"){
output.innerText="Not eligible. Please complete registration.";
return;
}

if(clear.value!=="cleared"){
output.innerText="Medical clearance required.";
return;
}

output.innerText="Congratulations! You are part of the "+section.toUpperCase()+" team.";
}

function loadPlayers(){
let players=[
"Ana Cruz",
"Miguel Santos",
"Sasha Ignacio",
"John Reyes",
"Maria Lopez"
];

let list=document.getElementById("playerList");

for(let i=0;i<players.length;i++){
let li=document.createElement("li");
li.className="list-group-item";
li.innerText=players[i];
list.appendChild(li);
}
}