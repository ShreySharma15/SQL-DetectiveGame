// Load team data
window.onload = function(){

const team = localStorage.getItem("teamName");
const score = localStorage.getItem("score") || 0;
const round = localStorage.getItem("round") || 1;

// If first login
if(!team){

window.location.href = "login.html";
return;

}

document.getElementById("teamName").innerText = team;
document.getElementById("score").innerText = score;
document.getElementById("round").innerText = round;

};

// Start investigation
function startGame(){

window.location.href = "game.html";

}

// Open leaderboard
function openLeaderboard(){

window.location.href = "leaderboard.html";

}
function updateProgressBar(){

let round=parseInt(localStorage.getItem("round")) || 1;

if(round>4) round=4;

const percent=(round/4)*100;

document.getElementById("progressBar").style.width=percent+"%";

}
updateProgressBar();

function updateRounds(){

let round = parseInt(localStorage.getItem("round")) || 1;

if(round > 4) round = 4;

for(let i=1;i<=4;i++){

let circle=document.getElementById("round"+i);

if(i <= round){

circle.classList.add("activeRound");

}else{

circle.classList.remove("activeRound");

}

}

}
updateRounds();