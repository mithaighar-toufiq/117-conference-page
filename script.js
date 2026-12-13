
"use strict";
var $=function(id){return document.getElementById(id)};
var EVENT=new Date(Date.now()+45*864e5); // always future demo date
function tick(){var d=Math.max(0,EVENT-Date.now()),s=Math.floor(d/1e3);
 var p=[[Math.floor(s/86400),"Days"],[Math.floor(s/3600)%24,"Hours"],[Math.floor(s/60)%60,"Mins"],[s%60,"Secs"]];
 $("count").innerHTML=p.map(function(x){return "<div><b>"+x[0]+"</b>"+x[1]+"</div>"}).join("");}
tick();setInterval(tick,1000);
var SCHED={"Day 1":[["09:00","Opening Keynote","Hall A"],["10:30","Modern Web APIs","Hall B"],["13:00","AI in Production","Hall A"],["15:30","Panel: Careers in Tech","Hall C"]],
"Day 2":[["09:00","Database Deep Dive","Hall B"],["11:00","Security Essentials","Hall A"],["14:00","Open Source Stories","Hall C"],["16:00","Closing + Awards","Hall A"]]};
var day="Day 1";
function renderTabs(){$("tabs").innerHTML=Object.keys(SCHED).map(function(d){return '<button data-d="'+d+'" class="'+(d===day?"on":"")+'">'+d+"</button>"}).join("");
 Array.prototype.forEach.call($("tabs").children,function(b){b.onclick=function(){day=b.dataset.d;renderTabs();renderSched();}});}
function renderSched(){$("sched").innerHTML="<table><tr><th>Time</th><th>Session (sample)</th><th>Room</th></tr>"+
 SCHED[day].map(function(r){return "<tr><td>"+r[0]+"</td><td>"+r[1]+"</td><td>"+r[2]+"</td></tr>"}).join("")+"</table>";}
renderTabs();renderSched();
var SPEAKERS=[["Ananya Rao","Staff Engineer","Web Performance"],["Vikram Mehta","AI Researcher","LLM Systems"],["Sara Khan","Security Lead","Zero Trust"],["Rohan Iyer","Product Designer","Design Systems"],["Meera Nair","Data Scientist","Analytics"],["Arjun Das","DevOps Architect","Kubernetes"]];
function renderSpeakers(q){q=(q||"").toLowerCase();
 var list=SPEAKERS.filter(function(s){return s.join(" ").toLowerCase().indexOf(q)>-1});
 $("speakers").innerHTML=list.length?list.map(function(s){
  return '<div class="card"><div class="avatar">'+s[0].split(" ").map(function(w){return w[0]}).join("")+"</div><h3>"+s[0]+"</h3><p>"+s[1]+"</p><p><b>Talk:</b> "+s[2]+"</p></div>"}).join("")
  :'<p>No speakers match your search.</p>';}
renderSpeakers("");
$("spSearch").addEventListener("input",function(){renderSpeakers(this.value)});
var FAQ=[["Is this a real conference?","No — sample demo data in a single offline file."],["Where does my registration go?","Only into this browser's localStorage. Nothing is transmitted."],["Can I cancel?","Yes, use the cancel button under your saved registration."]];
$("faq").innerHTML=FAQ.map(function(f){return "<details><summary>"+f[0]+"</summary><p>"+f[1]+"</p></details>"}).join("");
function showReg(){var r=null;try{r=JSON.parse(localStorage.getItem("p117-reg"))}catch(e){}
 $("myReg").innerHTML=r?'<div class="card" style="margin-top:16px"><h3>Your saved registration</h3><p>'+r.name+" · "+r.email+"<br>"+r.ticket+" × "+r.seats+'</p><button id="cancelReg">Cancel registration</button></div>':"";
 if(r)$("cancelReg").onclick=function(){try{localStorage.removeItem("p117-reg")}catch(e){}showReg();$("rOk").textContent="Registration cancelled.";};}
showReg();
$("reg").addEventListener("submit",function(e){e.preventDefault();
 var name=$("rName").value.trim(),email=$("rEmail").value.trim(),ticket=$("rTicket").value,seats=parseInt($("rSeats").value,10);
 var err="";
 if(name.length<2)err="Enter your full name.";
 else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))err="Enter a valid email address.";
 else if(!ticket)err="Choose a ticket type.";
 else if(!(seats>=1&&seats<=10))err="Seats must be between 1 and 10.";
 $("rErr").textContent=err;$("rOk").textContent="";
 if(err)return;
 try{localStorage.setItem("p117-reg",JSON.stringify({name:name,email:email,ticket:ticket,seats:seats}))}catch(e){}
 $("rOk").textContent="Registered locally. See you at the (sample) summit, "+name+"!";
 showReg();});
