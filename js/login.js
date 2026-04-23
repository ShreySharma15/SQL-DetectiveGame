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
const email = document.getElementById("email").value.trim();

if(!teamName || !email){
alert("Please enter team name and email");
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

/* CHECK EMAIL */

const emailQuery = query(teamsRef, where("email","==",email));
const emailSnapshot = await getDocs(emailQuery);

if(!emailSnapshot.empty){

alert("Email already registered with another team!");
return;

}

/* CREATE TEAM */

await setDoc(doc(db,"teams",teamName),{

teamName:teamName,
email:email,
score:0,
currentRound:1,

/* used for leaderboard tie-break */
createdAt:Date.now()

});

/* SAVE LOCAL GAME STATE */

localStorage.setItem("teamName",teamName);
localStorage.setItem("score",0);
localStorage.setItem("round",1);

/* REDIRECT */

window.location.href="dashboard.html";

}