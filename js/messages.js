/* 메시지(문자) 앱 */
addViews(`
<!-- 메시지(문자) -->
<section class="view" id="smsl" style="top:34px;background:#fff">
  <div class="hdr"><span>메시지</span><button onclick="toast('검색은 사용할 수 없습니다')">${ic('search',22)}</button></div>
  <div class="body" id="slbody"></div>
</section>
<section class="view sms" id="smst" style="top:34px;background:#fff">
  <div class="rh"><button onclick="show('smsl');renderSmsList()">${ic('back',22)}</button><span id="stname"></span></div>
  <div class="msgs" id="stmsgs" style="background:#fff"></div>
  <div class="rin"><input id="sin" placeholder="문자 메시지" onkeydown="if(event.key==='Enter')sendSms()"><button onclick="sendSms()">전송</button></div>
</section>
`);

/* ---- 메시지(문자) ---- */
let curSms=null;
const HIDDEN_THREADS=new Set();   // 목록에서 숨길 대화 id (재난문자는 팝업이 뜬 뒤에 나타남: js/alert.js)
function renderSmsList(){
  $("slbody").innerHTML=S.sms.filter(c=>!HIDDEN_THREADS.has(c.id)).map(c=>{ const l=c.msgs[c.msgs.length-1]||{text:"",time:""};
    return `<div class="ppl" onclick="openSms('${c.id}')"><div class="av">${AV}</div><div><div class="n">${esc(c.name)}</div><div class="s">${esc(l.text)}</div></div><div class="e">${esc(l.time)}</div></div>`; }).join("");
}
function openSms(id){ curSms=S.sms.find(c=>c.id===id); $("stname").textContent=curSms.name; show("smst"); renderSmsMsgs(); }
function renderSmsMsgs(){
  let h='<div class="day" style="background:#bbb">오늘</div>';
  curSms.msgs.forEach(m=>{ const me=m.from==="me";
    h+=`<div class="m ${me?'me':''}"><div class="bub">${esc(m.text)}</div><span class="tm">${esc(m.time)}</span></div>`; });
  const b=$("stmsgs"); b.innerHTML=h; b.scrollTop=b.scrollHeight;
}
function sendSms(){
  const i=$("sin"), t=i.value.trim(); if(!t) return;
  curSms.msgs.push({ from:"me", text:t, time:tm() }); i.value=""; save(); renderSmsMsgs();
}


/* ---- 화면 등록 ---- */
Object.assign(BACK,{ smsl:"home", smst:"smsl" });
ON_OPEN.smsl = ON_BACK.smsl = renderSmsList;
