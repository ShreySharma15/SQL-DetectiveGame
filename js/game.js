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
caseText:`Hello Detective,

Welcome to the Royal Museum Investigation Unit.

A priceless artifact known as the Golden Sun Idol has been stolen.

The idol was last confirmed safe at 9:45 PM.

Your task is to analyze visitor records and identify who stayed in the museum after 10 PM.`,

expected:["Maya Patel","John Kim"],
buttonText:"Proceed to Staff Investigation →"
},

2:{
caseText:`Good work Detective.

The suspects have been narrowed down to those who stayed late.

Now investigate museum staff access logs to determine who entered the artifact room around the time of the theft.`,

expected:["Emma Carter"],
buttonText:"Analyze Camera Logs →"
},

3:{
caseText:`Security cameras near the artifact room captured activity.

Analyze the camera logs to determine which cameras were monitoring the artifact room.`,

expected:["artifact_room"],
buttonText:"Reveal the Thief →"
},

4:{
caseText:`Final Investigation

Using all evidence gathered, determine the identity of the thief who stole the Golden Sun Idol.`,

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
sqlDB.run(`CREATE TABLE cameraLogs(camera_id INTEGER,location TEXT);`);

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
sqlDB.run(`INSERT INTO cameraLogs VALUES(${c.camera_id},'${c.location}')`);
});

renderTables();
loadCaseBrief();

}

/* ---------------- TABLE RENDER ---------------- */

function renderTables(){

const round=parseInt(localStorage.getItem("round"))||1;

const container=document.getElementById("tablesContainer");

container.innerHTML="";

if(round>=1){
renderTable("Visitors", visitors);
}

if(round>=2){
renderTable("Staff", staff);
renderTable("Access Logs", accessLogs);
}

if(round>=3){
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

document.getElementById("teamName").innerText =
localStorage.getItem("teamName") || "Detectives";

document.getElementById("score").innerText =
localStorage.getItem("score") || 0;

document.getElementById("round").innerText =
localStorage.getItem("round") || 1;

}

/* ---------------- CASE BRIEF ---------------- */

function loadCaseBrief(){

let round=parseInt(localStorage.getItem("round"))||1;

if(round>4){
round=1;
localStorage.setItem("round",1);
}

document.getElementById("caseText").innerText=rounds[round].caseText;
document.getElementById("nextLevelBtn").innerText=rounds[round].buttonText;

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

let round=parseInt(localStorage.getItem("round"))||1;

const feedback=document.getElementById("feedbackMessage");

try{

const result=sqlDB.exec(editor.getValue());

if(result.length===0){

feedback.innerHTML="✖ Query returned no results.";
feedback.className="wrong";
return;

}

const values=result[0].values.map(v=>v[0]);

const expected=rounds[round].expected;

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

let round=parseInt(localStorage.getItem("round"))||1;
let score=parseInt(localStorage.getItem("score"))||0;

const roundPoints={1:10,2:20,3:30,4:40};

score+=roundPoints[round]||0;

round++;

if(round>4){
round=4;
}

localStorage.setItem("round",round);
localStorage.setItem("score",score);

await updateLeaderboard(score);

if(round===4){

alert("🎉 Congratulations Detective! You solved the Golden Sun Heist!");
window.location.href="dashboard.html";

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

/* ---------------- START ---------------- */

loadGameStats();