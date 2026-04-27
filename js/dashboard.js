window.onload = function(){

const team = localStorage.getItem("teamName");
const score = localStorage.getItem("score") || 0;
let round = parseInt(localStorage.getItem("round")) || 0;

if(!team){
window.location.href = "login.html";
return;
}

document.getElementById("teamName").innerText = team;
document.getElementById("score").innerText = score;

/* show completed round */
document.getElementById("round").innerText = round === 0 ? "-" : round;

updateProgressBar();
updateRounds();

/* disable play button after game finished */

if(round >= 4){
const playBtn = document.getElementById("playBtn");
if(playBtn){
playBtn.disabled = true;
playBtn.innerText = "Investigation Completed";
}
}

};


/* start game */

function startGame(){

let round = parseInt(localStorage.getItem("round")) || 0;

if(round >= 4){
return;
}

window.location.href = "game.html";

}


/* leaderboard */

function openLeaderboard(){

window.location.href = "leaderboard.html";

}


/* progress bar */

function updateProgressBar(){

let round=parseInt(localStorage.getItem("round")) || 0;

if(round>4) round=4;

const percent=(round/4)*100;

document.getElementById("progressBar").style.width=percent+"%";

}


/* round timeline */

function updateRounds(){

let round = parseInt(localStorage.getItem("round")) || 0;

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