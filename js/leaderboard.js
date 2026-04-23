import { db } from "./firebase-config.js";

import {
collection,
query,
orderBy,
onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const teamsRef = collection(db,"teams");

const q = query(
collection(db,"teams"),
orderBy("score","desc"),
orderBy("createdAt","asc")
);

onSnapshot(q,(snapshot)=>{

const teams=[];

snapshot.forEach(doc=>{
teams.push(doc.data());
});

renderLeaderboard(teams);

});


function renderLeaderboard(teams){

/* PODIUM */

if(teams.length>=1){

document.getElementById("firstTeam").innerText = teams[0].teamName;
document.getElementById("firstScore").innerText = "Score: " + teams[0].score;

}

if(teams.length>=2){

document.getElementById("secondTeam").innerText = teams[1].teamName;
document.getElementById("secondScore").innerText = "Score: " + teams[1].score;

}

if(teams.length>=3){

document.getElementById("thirdTeam").innerText = teams[2].teamName;
document.getElementById("thirdScore").innerText = "Score: " + teams[2].score;

}


/* TABLE */

const table = document.getElementById("leaderboardTable");

table.innerHTML="";

let rank = 4;

for(let i=3;i<teams.length;i++){

table.innerHTML += `
<tr>
<td>${rank}</td>
<td>${teams[i].teamName}</td>
<td>${teams[i].score}</td>
</tr>
`;

rank++;

}

}