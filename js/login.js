import { db } from "./firebase-config.js";

import {
collection,
query,
where,
getDocs,
doc,
setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

window.loginTeam = async function(){

const teamName = document.getElementById("teamName").value.trim();

const student1Name = document.getElementById("student1Name").value.trim();
const student2Name = document.getElementById("student2Name").value.trim();

const email1Prefix = document.getElementById("email1").value.trim();
const email2Prefix = document.getElementById("email2").value.trim();

const student1Email = email1Prefix + "@srmist.edu.in";
const student2Email = email2Prefix + "@srmist.edu.in";

if(!teamName || !student1Name || !student2Name || !email1Prefix || !email2Prefix){

alert("Please fill all fields");
return;

}

const teamsRef = collection(db,"teams");

/* CHECK TEAM NAME */

const nameQuery = query(teamsRef, where("teamName","==",teamName));
const nameSnapshot = await getDocs(nameQuery);

if(!nameSnapshot.empty){

alert("Team name already exists! Choose another name.");
return;

}


/* CREATE TEAM */

await setDoc(doc(db,"teams",teamName),{

teamName:teamName,

student1Name:student1Name,
student1Email:student1Email,

student2Name:student2Name,
student2Email:student2Email,

score:0,

createdAt:Date.now()

});

/* SAVE LOCAL GAME STATE */

/* SAVE LOCAL GAME STATE */

localStorage.setItem("teamName",teamName);
localStorage.setItem("score",0);
localStorage.setItem("round",0);
localStorage.removeItem("hintUsedRound1");
localStorage.removeItem("hintUsedRound2");
localStorage.removeItem("hintUsedRound3");
localStorage.removeItem("hintUsedRound4");

/* REDIRECT */

window.location.href="dashboard.html";

}