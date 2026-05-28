function scrollLogin(){
document.getElementById("login").scrollIntoView({behavior:"smooth"});
}

function login(){

let id=document.getElementById("id").value;
let pass=document.getElementById("pass").value;

if(id==="ST123" && pass==="1234"){

localStorage.setItem("login","true");

window.location="dashboard.html";

}
else{
document.getElementById("msg").innerText="Invalid Login";
}

}

function logout(){
localStorage.removeItem("login");
window.location="index.html";
}

function show(id){

document.querySelectorAll(".panel").forEach(p=>{
p.classList.add("hidden");
});

document.getElementById(id).classList.remove("hidden");

}

function markAttendance(){

document.getElementById("attendMsg").innerText="Attendance Marked ✔";

}

function submitComplaint(){

document.getElementById("complaintMsg").innerText="Complaint Submitted";

}

if(document.getElementById("chart")){

new Chart(document.getElementById("chart"),{

type:"line",

data:{
labels:["Jan","Feb","Mar","Apr","May"],
datasets:[{
label:"Performance",
data:[60,70,75,80,90]
}]
}

});

}