/* 메시지(문자) 앱: 삼성 메시지 스타일의 대화 목록과 대화방 */
const NA="toast('접근할 수 없습니다')";
addViews(`
<!-- 메시지(문자) -->
<section class="view" id="smsl" style="top:34px;background:#f2f2f4">
  <div class="sm-top"><div class="sm-title">채팅<sup>+</sup></div><span class="sm-ic" onclick="${NA}">${ic('search',26)}</span><span class="sm-ic" onclick="${NA}">${ic('more',26)}</span></div>
  <div class="sm-tabs"><span class="on">전체</span><span>개인</span><span>프로모션</span><span class="pl">${ic('plus',20)}</span></div>
  <div class="sm-list" id="slbody"></div>
  <button class="sm-fab" onclick="${NA}">${ic('chatplus',26)}</button>
</section>
<section class="view" id="smst" style="top:34px;background:#fafafc">
  <div class="sm-th"><button class="sm-back" onclick="show('smsl');renderSmsList()">${ic('back',24)}</button><div id="stav"></div><span id="stname"></span><span class="sm-dn">${ic('down',18)}</span><span class="sm-ic more" onclick="${NA}">${ic('more',24)}</span></div>
  <div class="sm-msgs" id="stmsgs"></div>
  <div class="sm-in" id="stin"><span class="sm-ic" onclick="$('smfile').click()">${ic('image',27)}</span><span class="sm-ic" onclick="$('smcam').click()">${ic('camera',27)}</span><span class="sm-ic">${ic('plus',27)}</span>
    <div class="sm-pill"><input id="sin" autocomplete="off" oninput="smIn()" onkeydown="if(event.key==='Enter')sendSms()"><span class="sm-ic">${ic('smile',23)}</span></div>
    <span class="sm-ic" id="smsend" onclick="sendSms()">${ic('wave',27)}</span>
    <input type="file" id="smfile" accept="image/*" multiple hidden onchange="sendImg(this)"><input type="file" id="smcam" accept="image/*" capture="environment" hidden onchange="sendImg(this)"></div>
</section>
`);

let curSms=null;
const HIDDEN_THREADS=new Set();   // 목록에서 숨길 대화 id (재난문자는 팝업이 뜬 뒤에 나타남: js/alert.js)
/* 재난문자 대화: 이름에 '재난'이 들어간 대화 / id가 disaster / DISASTER.threadId → 답장 입력칸 없음 */
const isAlertThread=c=>!!(c.id==="disaster"||(typeof DISASTER!=="undefined"&&DISASTER.threadId&&c.id===DISASTER.threadId)||/재난/.test(c.name||""));
const isReadOnly=c=>!!c.readOnly||isAlertThread(c);
const stripDay=d=>String(d).replace(/\s*[월화수목금토일]요일\s*$/,"");     // "12월 3일 수요일" → "12월 3일"
const listDate=c=>{ const l=(c.msgs||[])[(c.msgs||[]).length-1]||{}; return l.date?stripDay(l.date):(l.time||""); };

/* 프로필: 사진 / 사람 아이콘 / 이름 첫 글자 / 재난문자는 빨간 경고 아이콘 */
function smAvatar(c,size){
  const a=c.avatar, st=`width:${size}px;height:${size}px`;
  if(a&&a!=="person"&&a!=="initial") return `<div class="sm-av" style="${st};background:#fff url('${imgSrc(a)}') center/cover"></div>`;
  if(!a&&isAlertThread(c)) return `<div class="sm-av alert" style="${st}">${warnIcon(size*0.6)}</div>`;
  const name=String(c.name||"?");
  if(a==="initial"||(!a&&!/^[\d+*#]/.test(name))) return `<div class="sm-av ini" style="${st};font-size:${size*0.42}px">${esc(name[0])}</div>`;
  return `<div class="sm-av" style="${st}">${AV}</div>`;
}
function renderSmsList(){
  const list=S.sms.filter(c=>!HIDDEN_THREADS.has(c.id));
  $("slbody").innerHTML=list.map(c=>{
    const l=(c.msgs||[])[(c.msgs||[]).length-1]||{text:""}, un=c.unread>0&&!S.smsRead[c.id]?c.unread:0;
    return `<div class="sm-row" onclick="openSms('${c.id}')"><div class="sm-avw">${smAvatar(c,50)}${c.badge?'<i class="sm-dot"></i>':''}</div>
      <div class="sm-bd"><div class="sm-l1"><b>${esc(c.name)}</b><span class="sm-dt">${esc(listDate(c))}</span></div>
        <div class="sm-l2"><div class="sm-pv">${l.img&&!l.text?`<span class="sm-pi">${ic('image',15)}</span> 이미지`:esc(l.text)}</div><span class="sm-st">${c.muted?ic('bellx',17):''}${un?`<i class="sm-un">${un}</i>`:''}</span></div></div></div>`; }).join("");
}
function openSms(id){
  curSms=S.sms.find(c=>c.id===id); curSms.unread=0; S.smsRead[id]=true; save();
  $("stname").textContent=curSms.name; $("stav").innerHTML=smAvatar(curSms,38);
  $("stin").style.display=isReadOnly(curSms)?"none":"flex";            // 재난문자 등은 답장 입력칸 없음
  $("sin").value=""; smIn(); show("smst"); renderSmsMsgs();
}
function renderSmsMsgs(){
  const ms=curSms.msgs||[]; let h="", lastDate=null;
  ms.forEach((m,i)=>{
    const d=m.date||"오늘";
    if(d!==lastDate){ h+=`<div class="sm-day">${esc(d)}</div>`; lastDate=d; }
    const nx=ms[i+1], same=nx&&nx.from===m.from&&(nx.date||"오늘")===d&&nx.time===m.time;   // 같은 시각 연속 문자는 마지막에만 시간 표시
    const pv=ms[i-1], first=!pv||pv.from!==m.from||(pv.date||"오늘")!==d;
    const t=same?'':`<span class="sm-t">${esc(m.time||"")}</span>`, cls=`sm-m ${m.from==="me"?'me':''} ${first?'first':''}`;
    if(m.img){   // 이미지 문자 (받은 이미지: config의 img 경로 / 보낸 이미지: 방문자가 고른 사진). 글자가 같이 있으면 이미지 아래에 글자 말풍선
      h+=`<div class="${cls}"><div class="sm-b img"><img src="${imgSrc(m.img)}" alt="" onload="smBottom()" onerror="imgFail(this);smBottom()"></div>${m.text?'':t}</div>`;
      if(m.text) h+=`<div class="sm-m ${m.from==="me"?'me':''}"><div class="sm-b">${esc(m.text)}</div>${t}</div>`;
    } else h+=`<div class="${cls}"><div class="sm-b">${esc(m.text)}</div>${t}</div>`;
  });
  const b=$("stmsgs"); b.innerHTML=h; b.scrollTop=b.scrollHeight;
}
function smBottom(){ const b=$("stmsgs"); b.scrollTop=b.scrollHeight; }
/* 이미지 보내기: 고른 사진을 줄여서(최대 800px) 내가 보낸 문자로 추가. 대화방을 닫았다 열어도 유지됨 */
function sendImg(inp){
  if(!curSms||isReadOnly(curSms)){ inp.value=""; return; }
  [...inp.files].slice(0,5).forEach(f=>{
    const r=new FileReader();
    r.onload=()=>{ const im=new Image(); im.onload=()=>{
      const sc=Math.min(1,800/Math.max(im.width,im.height)), c=document.createElement("canvas");
      c.width=Math.round(im.width*sc); c.height=Math.round(im.height*sc); c.getContext("2d").drawImage(im,0,0,c.width,c.height);
      curSms.msgs.push({ from:"me", img:c.toDataURL("image/jpeg",.7), time:tm(), user:true }); save(); renderSmsMsgs(); }; im.src=r.result; };
    r.readAsDataURL(f);
  });
  inp.value="";
}
function smIn(){ $("smsend").innerHTML=ic($("sin").value.trim()?'send':'wave',27); }    // 글자를 쓰면 음성 아이콘이 전송 아이콘으로
function sendSms(){
  const i=$("sin"), t=i.value.trim(); if(!t||isReadOnly(curSms)) return;
  curSms.msgs.push({ from:"me", text:t, time:tm(), user:true }); i.value=""; smIn(); save(); renderSmsMsgs();
}

/* ---- 화면 등록 ---- */
Object.assign(BACK,{ smsl:"home", smst:"smsl" });
VIEW_STYLE.smsl = { status:"#f2f2f4", nav:"#f2f2f4" };
VIEW_STYLE.smst = { status:"#fafafc", nav:"#fafafc" };
ON_OPEN.smsl = ON_BACK.smsl = renderSmsList;
