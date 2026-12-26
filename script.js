function hello() {
  document.getElementById("msg").innerText = "Hello! Thanks for visiting Pk_rithu website";
}

const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

const letters = "01PKRITHUabcdefghijklmnopqrstuvwxyz$#@%";
const size = 16;
const columns = canvas.width / size;
const drops = Array(Math.floor(columns)).fill(1);

function draw() {
  ctx.fillStyle = "rgba(0,0,0,0.05)";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "#ff0033";
  ctx.font = size + "px monospace";
  for(let i=0;i<drops.length;i++){
    const text = letters[Math.floor(Math.random()*letters.length)];
    ctx.fillText(text, i*size, drops[i]*size);
    if(drops[i]*size > canvas.height && Math.random() > 0.975) drops[i]=0;
    drops[i]++;
  }
}
setInterval(draw, 35);

function prank() {
  const t = document.getElementById("terminal");
  const lines = [
    "> Connecting to friend phone...",
    "> Bypassing security...",
    "> Downloading photos... 45%",
    "> Downloading photos... 89%",
    "> Almost done...",
    "",
    "😂 PRANK! Bayandhutiya?",
    "Idhu just oru fake animation, onnum hack aagala - Pk_rithu"
  ];
  t.innerText = "";
  lines.forEach((line, i) => {
    setTimeout(() => { t.innerText += line + "\n"; }, i * 900);
  });
}

function prank() {
  const t = document.getElementById("terminal");
  t.classList.remove("shake");
  t.innerText = "";
  const lines = [
    "> Initializing attack...",
    "> IP address found: 192.168.1.***",
    "> Bypassing firewall...",
    "> Accessing camera...",
    "> Accessing gallery...",
    "> Downloading files... 23%",
    "> Downloading files... 57%",
    "> Downloading files... 84%",
    "> Downloading files... 99%",
    "> WARNING: System compromised!",
    "",
    "😂😂 PRANK DA!",
    "Onnum hack aagala, idhu Pk_rithu oda fake animation dhaan!"
  ];
  const audio = new (window.AudioContext || window.webkitAudioContext)();
  function beep() {
    const o = audio.createOscillator();
    o.frequency.value = 880;
    o.connect(audio.destination);
    o.start(); o.stop(audio.currentTime + 0.12);
  }
  lines.forEach((line, i) => {
    setTimeout(() => {
      t.innerText += line + "\n";
      beep();
      if (i === 9) t.classList.add("shake");
      if (i === lines.length - 1) t.classList.remove("shake");
    }, i * 850);
  });
}

function prank(){
  let box=document.createElement("div");
  box.style.cssText="position:fixed;inset:0;background:black;color:#ff0033;font-family:monospace;padding:25px;text-align:left;z-index:9999;font-size:15px;overflow:auto;";
  document.body.appendChild(box);
  if(box.requestFullscreen) box.requestFullscreen();
  if(navigator.vibrate) navigator.vibrate([300,100,300]);

  const lines=[
    "Pk_rithu@terminal:~$ ./start.sh",
    "[+] Connecting to target device...",
    "[+] Connection established",
    "[+] IP: 192.168.1.47  Port: 8080  Status: OPEN",
    "[+] Bypassing firewall.......... OK",
    "[+] Injecting payload........... OK",
    "[+] Accessing storage........... OK",
    "[*] Downloading files [████░░░░░░] 40%",
    "[*] Downloading files [███████░░░] 70%",
    "[*] Downloading files [██████████] 100%",
    "[!] WARNING: TRACE DETECTED",
    "[+] Erasing logs................ OK",
    "",
    "ACCESS GRANTED",
    "",
    "😂 PRANK DA! Onnum hack aagala",
    "Tap anywhere to close - Pk_rithu"
  ];
  let i=0;
  function typeLine(){
    if(i>=lines.length) return;
    let line=lines[i++], j=0, p=document.createElement("div");
    box.appendChild(p);
    let timer=setInterval(()=>{
      p.textContent+=line[j++]||"";
      if(j>line.length){clearInterval(timer);setTimeout(typeLine,350);}
    },18);
  }
  typeLine();
  box.onclick=()=>{box.remove(); if(document.fullscreenElement)document.exitFullscreen();};
}

function prank(){
  let box=document.createElement("div");
  box.style.cssText="position:fixed;inset:0;background:black;color:#ff0033;font-family:monospace;padding:25px;text-align:left;z-index:9999;font-size:15px;overflow:auto;";
  document.body.appendChild(box);
  if(box.requestFullscreen) box.requestFullscreen();
  if(navigator.vibrate) navigator.vibrate([300,100,300]);

  const lines=[
    "Pk_rithu@terminal:~$ ./start.sh",
    "[+] Connecting to target device...",
    "[+] Connection established",
    "[+] IP: 192.168.1.47  Port: 8080  Status: OPEN",
    "[+] Bypassing firewall.......... OK",
    "[+] Injecting payload........... OK",
    "[+] Accessing storage........... OK",
    "[*] Downloading files [████░░░░░░] 40%",
    "[*] Downloading files [███████░░░] 70%",
    "[*] Downloading files [██████████] 100%",
    "[!] WARNING: TRACE DETECTED",
    "[+] Erasing logs................ OK",
    "",
    "ACCESS GRANTED",
    "",];
  let i=0;
  function typeLine(){
    if(i>=lines.length) return;
    let line=lines[i++], j=0, p=document.createElement("div");
    box.appendChild(p);
    let timer=setInterval(()=>{
      p.textContent+=line[j++]||"";
      if(j>line.length){clearInterval(timer);setTimeout(typeLine,350);}
    },18);
  }
  typeLine();
  box.onclick=()=>{box.remove(); if(document.fullscreenElement)document.exitFullscreen();};
}

function genPass(){
  const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$%&*!?";
  let pass="";
  const arr=new Uint32Array(16);
  crypto.getRandomValues(arr);
  arr.forEach(n=>pass+=chars[n%chars.length]);
  document.getElementById("passBox").innerText=pass;
  document.getElementById("copyMsg").innerText="";
}
function copyPass(){
  const pass=document.getElementById("passBox").innerText;
  if(pass==="Click Generate") return;
  navigator.clipboard.writeText(pass);
  document.getElementById("copyMsg").innerText="Copied!";
}

function genPass(){
  const len=+document.getElementById("passLen").value;
  const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$%&*!?";
  let pass="";
  const arr=new Uint32Array(len);
  crypto.getRandomValues(arr);
  arr.forEach(n=>pass+=chars[n%chars.length]);
  document.getElementById("passBox").innerText=pass;
  const bar=document.getElementById("strength");
  const txt=document.getElementById("strengthText");
  if(len<12){bar.style.width="35%";txt.innerText="Strength: Medium";}
  else if(len<20){bar.style.width="70%";txt.innerText="Strength: Strong";}
  else{bar.style.width="100%";txt.innerText="Strength: Very Strong 🔥";}
}

function genQR(){
  const text=document.getElementById("qrText").value.trim();
  if(!text){alert("First edhavadhu type please");return;}
  const img=document.getElementById("qrImg");
  img.src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&color=ff0033&bgcolor=000000&data="+encodeURIComponent(text);
  img.style.display="inline-block";
}

function genFF(){
  const name=document.getElementById("ffName").value.trim()||"Rithu";
  const styles=[
    "Pk乂"+name,
    "『"+name+"』",
    "꧁"+name+"꧂",
    name+"᭄",
    "×͜×"+name,
    "亗"+name+"亗",
    "⚡"+name+"⚡",
    "ᴮᴼˢˢ"+name,
    name+"乂OP",
    "☠"+name+"☠",
    "★"+name+"★",
    "乂"+name+"乂"
  ];
  let html="";
  styles.forEach(s=>{
    html+='<div onclick="copyFF(this)" style="background:black;border:1px solid #ff0033;color:white;padding:14px;margin:10px;border-radius:10px;font-size:19px;cursor:pointer;">'+s+'</div>';
  });
  document.getElementById("ffList").innerHTML=html;
  document.getElementById("ffMsg").innerText="Name-a click to copy aayidum";
}
function copyFF(el){
  navigator.clipboard.writeText(el.innerText);
  document.getElementById("ffMsg").innerText="Copied: "+el.innerText;
}

function genFF(){
  const raw=document.getElementById("ffName").value.trim()||"Pk Rithu";
  const parts=raw.split(/\s+/);
  const name=parts.join(" ");
  const ffSpace=parts.join("ㅤ");
  const joiner=(s)=>parts.join(s);
  const styles=[
    "Pk乂 "+name,
    "『 "+name+" 』",
    "꧁ "+name+" ꧂",
    "⚡ "+name+" ⚡",
    "☠ "+name+" ☠",
    "★ "+name+" ★",
    "亗 "+name+" 亗",
    "×͜× "+name,
    name+" ᭄",
    name+" 乂OP",
    joiner("乂"),
    joiner("ㅤ"),
    "『"+ffSpace+"』",
    "꧁"+ffSpace+"꧂",
    "⚡"+ffSpace+"⚡",
    joiner("★"),
    joiner("⚡"),
    joiner("☠")
  ];
  let html="";
  styles.forEach(s=>{
    html+='<div onclick="copyFF(this)" style="background:black;border:1px solid #ff0033;color:white;padding:14px;margin:10px;border-radius:10px;font-size:19px;cursor:pointer;">'+s+'</div>';
  });
  document.getElementById("ffList").innerHTML=html;
  document.getElementById("ffMsg").innerText="Name-a click to copy aayidum";
}

function genFF(){
  const raw=document.getElementById("ffName").value.trim()||"Pk Rithu";
  const parts=raw.split(/\s+/);
  const name=parts.join(" ");
  const ffName=parts.join("ㅤ");
  const pre=["♛","👑","","♛","♛","꧁♛","『♛","『","⚡♛","☠♛","★♛","亗♛","༒♛","♜","♚","♔","♕","⚜♛","✪♛","꧁","⚡","★","亗","☠"];
  const post=["♛","👑","","♛","♛","♛꧂","♛』","』","♛⚡","♛☠","♛★","♛亗","♛༒","♜","♚","♔","♕","♛⚜","♛✪","꧂","⚡","★","亗","☠"];
  const mid=[" ","ㅤ","乂","♛","","★","⚡","☠","亗","•","|"];
  let styles=new Set();
  styles.add("♛ "+name+" ♛");
  styles.add(" "+name+" ");
  styles.add("♛ "+name+" ♛");
  styles.add("👑 "+name+" 👑");
  styles.add("꧁♛ "+ffName+" ♛꧂");
  styles.add("『 "+ffName+" 』");
  while(styles.size<30){
    const p=pre[Math.floor(Math.random()*pre.length)];
    const q=post[Math.floor(Math.random()*post.length)];
    const m=mid[Math.floor(Math.random()*mid.length)];
    const base=Math.random()<0.5?parts.join(m):(Math.random()<0.5?name:ffName);
    styles.add(p+" "+base+" "+q);
  }
  let html="";
  styles.forEach(s=>{
    html+='<div onclick="copyFF(this)" style="background:black;border:1px solid #ff0033;color:white;padding:14px;margin:10px;border-radius:10px;font-size:20px;cursor:pointer;">'+s+'</div>';
  });
  document.getElementById("ffList").innerHTML=html;
  document.getElementById("ffMsg").innerText="Crown + Apple designs ready! Click to copy aagum";
}
var allSymbols=["፝֟","፝֟፝֟፝֟፝֟","♛","♕","👑","","ᥫ᭡","ꨄ︎","モ","!!","✌︎","࿐","꧁","꧂","亗","᭄","〆","⚡","☠","★","⚜","♜","♞"];
window.addEventListener("load",()=>{
  const box=document.getElementById("symbolBox");
  if(!box||box.children.length)return;
  allSymbols.forEach(s=>{
    const b=document.createElement("button");
    b.innerText=s;
    b.style.cssText="font-size:24px;margin:5px;padding:12px 16px;";
    b.onclick=()=>{navigator.clipboard.writeText(s);document.getElementById("symMsg").innerText="Copied: "+s;};
    box.appendChild(b);
  });
});
function genSensi(){
let m=document.getElementById("mobileName").value.trim();
if(!m){alert("Mobile type your name please");return;}
let l=m.toLowerCase(),s=[95,90,85,80,70,75],d="Default";
if(l.includes("iphone")){s=[92,88,82,78,65,72];d="iPhone DPI illa";}
else if(l.includes("samsung")){s=[98,94,90,85,72,80];d="450-520";}
else if(l.includes("redmi")||l.includes("poco")||l.includes("mi")){s=[100,96,92,88,75,82];d="480-560";}
else if(l.includes("realme")){s=[97,93,89,84,70,78];d="460-540";}
else if(l.includes("vivo")||l.includes("oppo")){s=[96,92,88,82,68,76];d="440-520";}
else if(l.includes("infinix")||l.includes("tecno")){s=[99,95,91,86,73,81];d="500-580";}
let n=["General","Red Dot","2x Scope","4x Scope","Sniper","Free Look"],h="<h3 style='text-align:center;color:#ff0033'>"+m+"</h3>";
n.forEach((x,i)=>{h+="<div style='background:black;border:1px solid #ff0033;padding:13px;margin:9px;border-radius:10px'>"+x+" <b style='float:right;color:#ff0033'>"+s[i]+"</b></div>";});
h+="<p style='text-align:center'>DPI: <b style='color:#ff0033'>"+d+"</b></p>";
document.getElementById("sensiBox").innerHTML=h;
}
function genFont(){
let n=document.getElementById("fontName").value||"Rithu";
let map=s=>[...n].map(c=>s[c]||c).join("");
let small={},bold={},mono={};
"abcdefghijklmnopqrstuvwxyz".split("").forEach((c,i)=>{
small[c]="ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᵠʳˢᵗᵘᵛʷˣʸᶻ"[i];
small[c.toUpperCase()]=small[c];
bold[c]=String.fromCodePoint(0x1D41A+i);
bold[c.toUpperCase()]=String.fromCodePoint(0x1D400+i);
mono[c]=String.fromCodePoint(0x1D68A+i);
mono[c.toUpperCase()]=String.fromCodePoint(0x1D670+i);
});
let a=[map(small),map(bold),map(mono),"꧁"+map(bold)+"꧂","♛ "+map(small)+" ♛","፝֟ "+map(bold)+" ፝֟"];
document.getElementById("fontBox").innerHTML=a.map(x=>"<div onclick='navigator.clipboard.writeText(this.innerText);this.innerText=\"Copied!\"' style='background:black;border:1px solid #ff0033;padding:14px;margin:9px;border-radius:10px;font-size:20px'>"+x+"</div>").join("");
}
function genPro(){
let m=document.getElementById("proMobile").value||"Mobile";
let f=+document.getElementById("finger").value;
let s=[95,90,85,80,70,75].map(x=>Math.min(100,x+f));
let n=["General","Red Dot","2x","4x","Sniper","Free Look"];
document.getElementById("proBox").innerHTML="<h3 style='color:#ff0033'>"+m+"</h3>"+
n.map((x,i)=>"<div style='background:black;border:1px solid #ff0033;padding:12px;margin:8px;border-radius:10px'>"+x+" <b style='float:right;color:#ff0033'>"+s[i]+"</b></div>").join("");
}
function genDP(){
let n=document.getElementById("dpName").value||"Rithu";
document.getElementById("dpBox").innerHTML=
"<div style='background:linear-gradient(180deg,#33000d,#000);border:3px solid #ff0033;border-radius:22px;padding:35px;box-shadow:0 0 35px #ff0033'>"+
"<div style='font-size:60px'>👑</div><h2 style='color:#ffcc00;font-size:42px;margin:5px'>BOOYAH!</h2>"+
"<h3 style='font-size:28px'>፝֟ "+n+" ፝֟</h3><p>🇱🇰 Sri Lanka Player</p><p style='color:#ff0033'>Rithu-FF All in One</p></div>"+
"<p>Take a screenshot, your DP is ready!</p>";
}
function genBio(){
let n=document.getElementById("bioName").value||"Rithu";
let a=[
"♛ "+n+" ♛\n☠ Don't test my patience\n⚡ Headshot is my answer",
"🇱🇰 "+n+" 🇱🇰\n♛ Sri Lanka Player\n🔥 Born to Booyah",
"፝֟ "+n+" ፝֟\n👑 King never quits\n🎯 Headshot Machine",
"『"+n+"』\n⚔ 1 vs 4? Come on\n☠ No fear, only fire"
];
document.getElementById("bioBox").innerHTML=a.map(x=>"<div onclick='navigator.clipboard.writeText(this.innerText);alert(1)' style='background:black;border:1px solid #ff0033;padding:15px;margin:10px;border-radius:12px;white-space:pre-line'>"+x+"</div>").join("");
}
var bioRaw=[];
function genBio(){
let n=document.getElementById("bioName").value||"Rithu";
bioRaw=[
"[FF0033]♛ "+n+" ♛\n[FFFFFF]☠ Don't test my patience\n[FFCC00]⚡ Headshot is my answer",
"[00FF66]🇱🇰 "+n+" 🇱🇰\n[FFCC00]♛ Sri Lanka Player\n[FF0033]🔥 Born to Booyah",
"[FF00FF]፝֟ "+n+" ፝֟\n[00CCFF]👑 King never quits\n[FFFFFF]🎯 Headshot Machine",
"[FF6600]『"+n+"』\n[FF0033]⚔ 1 vs 4? Come on\n[FFCC00]☠ No fear, only fire",
"[00FFFF]♡ "+n+" ♡\n[FF66CC]✿ Smile is my style\n[FFFFFF]💖 Heart of a gamer"
];
let html="";
bioRaw.forEach((x,i)=>{
let preview=x.replace(/\[([0-9A-F]{6})\]/g,"</span><span style='color:#$1'>");
html+="<div onclick='copyBio("+i+")' style='background:black;border:1px solid #ff0033;padding:15px;margin:10px;border-radius:12px;white-space:pre-line;font-size:18px;cursor:pointer'><span>"+preview+"</span></div>";
});
document.getElementById("bioBox").innerHTML=html+"<p>Click a bio to copy with colour codes</p>";
}
function copyBio(i){
navigator.clipboard.writeText(bioRaw[i]);
alert("Colour bio copied!");
}
window.addEventListener("load",()=>{
let box=document.getElementById("colorBox");
if(!box||box.children.length)return;
let colors=[
["Red","FF0000"],["Dark Red","8B0000"],["Pink","FF66CC"],["Hot Pink","FF1493"],
["Orange","FF6600"],["Gold","FFCC00"],["Yellow","FFFF00"],["Lime","00FF00"],
["Green","00CC44"],["Mint","00FF99"],["Cyan","00FFFF"],["Sky Blue","00CCFF"],
["Blue","0066FF"],["Dark Blue","0000FF"],["Purple","9900FF"],["Magenta","FF00FF"],
["White","FFFFFF"],["Silver","CCCCCC"],["Grey","888888"],["Black","000000"],
["Brown","8B4513"],["Peach","FFCC99"],["Lavender","CC99FF"],["Turquoise","40E0D0"]
];
colors.forEach(c=>{
let b=document.createElement("button");
b.innerHTML=c[0]+"<br>["+c[1]+"]";
b.style.cssText="background:#"+c[1]+";color:"+(["FFFFFF","FFFF00","FFCC00","00FFFF","CCCCCC","FFCC99"].includes(c[1])?"black":"white")+";margin:6px;padding:13px;border-radius:12px;font-weight:bold;";
b.onclick=()=>{
navigator.clipboard.writeText("["+c[1]+"]");
document.getElementById("colorMsg").innerText="Copied: ["+c[1]+"] "+c[0];
};
box.appendChild(b);
});
});
function showRegion(){
let r=document.getElementById("regionSel").value;
document.getElementById("regionBox").innerHTML=
"<div style='background:black;border:2px solid #ff0033;border-radius:16px;padding:20px'>"+
"<h3 style='color:#ffcc00'>"+r+"</h3><p>Region selected successfully</p>"+
"<p>Use this region in your UID profile card</p></div>";
}
function showCopyName(){
let u=document.getElementById("copyUid").value.trim();
let n=document.getElementById("copyName").value.trim();
if(!u||!n){alert("Enter UID and name");return;}
let a=[n,"♛ "+n+" ♛","፝֟ "+n+" ፝֟","『"+n+"』","🇱🇰 "+n];
document.getElementById("copyBox").innerHTML=
"<p>UID: <b>"+u+"</b></p>"+
a.map(x=>"<div onclick='navigator.clipboard.writeText(this.innerText);alert(\"Name copied!\")' style='background:black;border:1px solid #ff0033;padding:15px;margin:9px;border-radius:12px;font-size:20px;cursor:pointer'>"+x+"</div>").join("")+
"<p>Click any name to copy</p>";
}
