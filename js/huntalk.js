/* 카카오톡: 친구/채팅 목록, 채팅방 */
addViews(`
<!-- 카카오톡 -->
<section class="view" id="talk" style="top:34px">
  <div class="hdr"><span id="ttitle">친구</span><button onclick="toast('설정은 사용할 수 없습니다')">${ic('gear',22)}</button></div>
  <div class="body" id="tbody"></div>
  <div class="tabs"><div id="tab-f" class="on" onclick="talkTab('f')"><span>${ic('user',22)}</span>친구</div><div id="tab-c" onclick="talkTab('c')"><span>${ic('chat',22)}</span>채팅</div></div>
</section>
<section class="view" id="room" style="top:34px">
  <div class="rh"><button onclick="closeRoom()">${ic('back',22)}</button><span id="rname"></span></div>
  <div class="msgs" id="msgs"></div>
  <div class="rin"><input id="min" placeholder="메시지 입력" onkeydown="if(event.key==='Enter')sendMsg()"><button onclick="sendMsg()">전송</button></div>
</section>
`);

/* ---- 카카오톡 ---- */
let curTab="f", curRoom=null;
function talkTab(t){
  curTab=t; $("tab-f").classList.toggle("on",t==="f"); $("tab-c").classList.toggle("on",t==="c");
  $("ttitle").textContent=t==="f"?"친구":"채팅";
  let h="";
  if(t==="f"){
    h+=`<div class="ppl"><div class="av">${AV}</div><div><div class="n">${esc(ME.name)}</div></div></div><div class="sec">친구 ${S.chats.filter(c=>!c.name.includes("(")).length}</div>`;
    S.chats.filter(c=>!c.name.includes("(")).forEach(c=>{
      h+=`<div class="ppl" onclick="openRoom('${c.id}')"><div class="av">${AV}</div><div><div class="n">${esc(c.name)}</div><div class="s">${esc(c.status)}</div></div></div>`;
    });
  } else {
    S.chats.forEach(c=>{
      const last=c.msgs[c.msgs.length-1]||{text:"",time:""};
      h+=`<div class="ppl" onclick="openRoom('${c.id}')"><div class="av">${AV}</div>
        <div><div class="n">${esc(c.name)}</div><div class="s">${esc(last.text)}</div></div>
        <div class="e">${esc(last.time)}<br>${c.unread?`<span class="badge">${c.unread}</span>`:""}</div></div>`;
    });
  }
  $("tbody").innerHTML=h;
}
function openRoom(id){
  curRoom=S.chats.find(c=>c.id===id); curRoom.unread=0; save();
  $("rname").textContent=curRoom.name; show("room"); renderMsgs();
}
function closeRoom(){ show("talk"); talkTab(curTab); }
function renderMsgs(){
  let h='<div class="day">오늘</div>';
  curRoom.msgs.forEach(m=>{
    const me=m.from==="me";
    h+=`<div class="m ${me?'me':''}">${me?'':`<div class="av">${AV}</div>`}
      <div>${!me&&m.who?`<div class="who">${esc(m.who)}</div>`:''}<div class="bub">${esc(m.text)}</div></div>
      <span class="tm">${esc(m.time)}</span></div>`;
  });
  const b=$("msgs"); b.innerHTML=h; b.scrollTop=b.scrollHeight;
}
function sendMsg(){
  const i=$("min"), t=i.value.trim(); if(!t) return;
  const d=new Date(), h=d.getHours();
  curRoom.msgs.push({ from:"me", text:t, time:(h<12?"오전 ":"오후 ")+(h%12||12)+":"+String(d.getMinutes()).padStart(2,"0") });
  i.value=""; save(); renderMsgs();
}

/* ---- 화면 등록 ---- */
Object.assign(BACK,{ talk:"home", room:"talk" });
VIEW_STYLE.room = { status:"#b2c7da" };
ON_OPEN.talk = ON_BACK.talk = ()=>talkTab(curTab);
