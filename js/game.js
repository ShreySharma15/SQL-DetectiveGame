import { visitors, staff, accessLogs, cameraLogs } from "../data/tables.js";
import { db } from "./firebase-config.js";

import {
doc,
setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let editor;
let sqlDB;


/* ---------------- ROUND CONFIG ---------------- */

const rounds = {

1:{
caseText:`Welcome Detectives,

A priceless artifact known as the Golden Sun Idol has been stolen from the Royal Museum.

The idol was confirmed safe at 9:45 PM, but investigators believe the thief stayed inside the museum after closing hours.

Your first task is to examine the visitor logs and identify who remained in the museum after 10 PM.

Start by finding which visitors stayed late.`,

expected:["Maya Patel","John Kim"],
buttonText:"Investigate Staff Access →"
},

2:{
caseText:`Excellent work Detectives.

You've narrowed the suspects down to those who stayed late.

However, visitors alone cannot access the secured artifact room. Only authorized museum staff have access to that area.

Check the staff access logs and determine which staff member entered the artifact room around the time of the theft.`,

expected:["Emma Carter"],
buttonText:"Analyze Camera Evidence →"
},

3:{
caseText:`Good thinking Detectives.

Security cameras were active in several areas of the museum during the night of the theft.

Your next step is to examine the camera logs to determine which cameras were monitoring the artifact room.

This will confirm which locations were under surveillance.`,

expected:[102],
buttonText:"Identify the Thief →"
},

4:{
caseText:`Impressive investigation Detectives.

You now have three crucial pieces of evidence:

• Visitors who stayed late  
• Staff who accessed the artifact room  
• Camera surveillance records  

Using this evidence, determine which staff member accessed the artifact room during the suspicious time window after 9:45 PM.

Identify the thief.`,

expected:["Emma Carter"],
buttonText:"Close the Case →"
}

};


/* ---------------- MONACO EDITOR ---------------- */

require.config({
paths:{vs:'https://unpkg.com/monaco-editor@0.43.0/min/vs'}
});

require(['vs/editor/editor.main'],function(){

editor = monaco.editor.create(document.getElementById("editor"),{
value:"SELECT * FROM visitors;",
language:"sql",
theme:"vs-dark"
});

});


/* ---------------- SQLITE INIT ---------------- */

initSqlJs({
locateFile:file=>'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/'+file
}).then(SQL=>{

sqlDB = new SQL.Database();
createTables();

});


/* ---------------- CREATE TABLES ---------------- */

function createTables(){

sqlDB.run(`CREATE TABLE visitors(id INTEGER,name TEXT,entry_time TEXT,exit_time TEXT);`);
sqlDB.run(`CREATE TABLE staff(id INTEGER,name TEXT,role TEXT);`);
sqlDB.run(`CREATE TABLE accessLogs(staff_id INTEGER,room TEXT,time TEXT);`);
sqlDB.run(`CREATE TABLE cameraLogs(camera_id INTEGER,location TEXT,status TEXT);`);

visitors.forEach(v=>{
sqlDB.run(`INSERT INTO visitors VALUES(${v.id},'${v.name}','${v.entry_time}','${v.exit_time}')`);
});

staff.forEach(s=>{
sqlDB.run(`INSERT INTO staff VALUES(${s.id},'${s.name}','${s.role}')`);
});

accessLogs.forEach(a=>{
sqlDB.run(`INSERT INTO accessLogs VALUES(${a.staff_id},'${a.room}','${a.time}')`);
});

cameraLogs.forEach(c=>{
sqlDB.run(`INSERT INTO cameraLogs VALUES(${c.camera_id},'${c.location}','${c.status}')`);
});

renderTables();
loadCaseBrief();
loadGameStats();

}


/* ---------------- TABLE RENDER ---------------- */

function renderTables(){

const completedRounds = parseInt(localStorage.getItem("round")) || 0;
const currentLevel = completedRounds + 1;

const container=document.getElementById("tablesContainer");
container.innerHTML="";

renderTable("Visitors", visitors);

if(currentLevel>=2){
renderTable("Staff", staff);
renderTable("Access Logs", accessLogs);
}

if(currentLevel>=3){
renderTable("Camera Logs", cameraLogs);
}

}


function renderTable(title,data){

const container=document.getElementById("tablesContainer");
const tableDiv=document.createElement("div");

tableDiv.classList.add("table-block");

let html=`<h3>${title}</h3><table><tr>`;

Object.keys(data[0]).forEach(col=>{
html+=`<th>${col}</th>`;
});

html+="</tr>";

data.forEach(row=>{
html+="<tr>";

Object.values(row).forEach(val=>{
html+=`<td>${val}</td>`;
});

html+="</tr>";
});

html+="</table>";

tableDiv.innerHTML=html;
container.appendChild(tableDiv);

}


/* ---------------- GAME STATS ---------------- */

function loadGameStats(){

const team = localStorage.getItem("teamName");
const score = localStorage.getItem("score") || 0;
const round = parseInt(localStorage.getItem("round")) || 0;

document.getElementById("teamName").innerText = team;
document.getElementById("score").innerText = score;
document.getElementById("round").innerText = round + 1;

}


/* ---------------- CASE BRIEF ---------------- */

function loadCaseBrief(){

let completedRounds=parseInt(localStorage.getItem("round")) || 0;
const level = completedRounds + 1;

document.getElementById("caseText").innerText = rounds[level].caseText;
document.getElementById("nextLevelBtn").innerText = rounds[level].buttonText;

}


/* ---------------- RUN QUERY ---------------- */

window.runQuery=function(){

const query=editor.getValue();
const resultTable=document.getElementById("resultTable");

resultTable.innerHTML="";

try{

const result=sqlDB.exec(query);

if(result.length===0){
resultTable.innerHTML="<tr><td>No results</td></tr>";
return;
}

const columns=result[0].columns;
const values=result[0].values;

let header="<tr>";

columns.forEach(col=>{
header+=`<th>${col}</th>`;
});

header+="</tr>";

let rows="";

values.forEach(row=>{
rows+="<tr>";

row.forEach(cell=>{
rows+=`<td>${cell}</td>`;
});

rows+="</tr>";
});

resultTable.innerHTML=header+rows;

}catch(err){

resultTable.innerHTML=`<tr><td>${err.message}</td></tr>`;

}

}


/* ---------------- SUBMIT QUERY ---------------- */

window.submitQuery=function(){

let completedRounds=parseInt(localStorage.getItem("round")) || 0;
const level = completedRounds + 1;

const feedback=document.getElementById("feedbackMessage");

try{

const result=sqlDB.exec(editor.getValue());

const values=result[0].values.map(v=>v[0]);
const expected=rounds[level].expected;

const correct =
JSON.stringify(values.sort())===JSON.stringify(expected.sort());

if(correct){

feedback.innerHTML="✔ Correct! Evidence confirmed.";
feedback.className="correct";

document.getElementById("nextLevelBtn").style.display="inline-block";

}else{

feedback.innerHTML="✖ Incorrect result. Re-examine the data.";
feedback.className="wrong";

}

}catch(err){

feedback.innerHTML="SQL Error: "+err.message;
feedback.className="wrong";

}

}


/* ---------------- NEXT ROUND ---------------- */

window.goToNextRound = async function(){

let completedRounds=parseInt(localStorage.getItem("round")) || 0;
let score=parseInt(localStorage.getItem("score")) || 0;

const roundPoints=[10,20,30,40];

score += roundPoints[completedRounds];

completedRounds++;

localStorage.setItem("round",completedRounds);
localStorage.setItem("score",score);

await updateLeaderboard(score);


/* GAME COMPLETE */

if(completedRounds>=4){

document.getElementById("victoryPopup").style.display="flex";

}else{

window.location.reload();

}

};


/* ---------------- FIREBASE UPDATE ---------------- */

async function updateLeaderboard(score){

const teamName=localStorage.getItem("teamName");

await setDoc(doc(db,"teams",teamName),{
teamName:teamName,
score:score
},{merge:true});

}
/* ---------------- HINT SYSTEM ---------------- */

const hintBtn = document.getElementById("hintBtn");
const hintModal = document.getElementById("hintModal");
const hintText = document.getElementById("hintText");

const hints = {

1: `Detectives, start by narrowing down the suspects. Look at the visitor logs and focus on the exit_time column. You need to filter the records to find visitors who stayed after the museum closed.`,

2: `Visitors alone cannot access the artifact room. The answer lies in connecting two pieces of information: staff identities and their access records. You may need to combine the staff and accessLogs tables using a JOIN to see which staff member entered the artifact_room.`,

3: `The security system recorded camera activity across different locations. Focus on the cameraLogs table and identify which camera was monitoring the artifact_room. A filtering condition on the location field should help you narrow it down.`,

4: `Now you must combine the staff information with their access logs and examine the time of entry. Think about joining the staff and accessLogs tables and applying conditions for both the artifact_room and the suspicious time window after the theft.`

};

hintBtn.addEventListener("click", function(){

let completedRounds = parseInt(localStorage.getItem("round")) || 0;
const level = completedRounds + 1;

let hintAlreadyUsed = localStorage.getItem("hintUsedRound"+level);

/* deduct points only first time */

if(!hintAlreadyUsed){

let score = parseInt(localStorage.getItem("score")) || 0;

score -= 5;

localStorage.setItem("score",score);

document.getElementById("score").innerText = score;

localStorage.setItem("hintUsedRound"+level,true);

}

/* always show hint */

hintText.innerText = hints[level];
hintModal.style.display = "flex";

});

/* close popup */

window.closeHint = function(){
hintModal.style.display = "none";
};