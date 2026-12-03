/* 위급 재난 문자 알림: 접속 후 DISASTER.delaySec초 뒤에 화면 가운데에 팝업 → 누르면 메시지 앱의 재난문자 대화로 바로 이동
   - 팝업이 뜨기 전까지는 메시지 목록에 재난문자 대화가 보이지 않고, 팝업이 뜬 뒤에 나타납니다. (설정: config.js의 DISASTER) */
(function(){
  const D=(typeof DISASTER!=="undefined")?DISASTER:null;
  if(!D||!D.enabled) return;
  $("toast").insertAdjacentHTML("beforebegin",'<div class="alertbg" id="alertbg"><div class="alertpop" id="alertpop"></div></div>');
  const bg=$("alertbg"), pop=$("alertpop");

  /* 재난문자 대화 찾기: DISASTER.threadId → "disaster" → 이름에 '재난'이 들어간 대화(config.js의 SMS). 중복은 정리 */
  const cand=S.sms.filter(c=>c.id===D.threadId||c.id==="disaster"||/재난/.test(c.name||""));
  let thread=cand.find(c=>c.id!=="disaster")||cand[0];
  if(cand.length>1){ S.sms=S.sms.filter(c=>c===thread||!cand.includes(c)); save(); }
  if(thread) HIDDEN_THREADS.add(thread.id);                 // 팝업이 뜨기 전에는 목록에서 숨김

  const URL_RE=/(https?:\/\/[^\s]+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:kr|com|net|org)\b[^\s]*)/gi;   // 주소는 파란색으로
  const WARN='<svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 3L22 20.5H2z" fill="#ff4b4b" stroke="#ff4b4b" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 9.6v5.2M12 17.4v.3" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>';

  function fire(){
    if(!thread){ thread={ id:"disaster", name:D.title, msgs:[] }; S.sms.unshift(thread); }
    else { S.sms=[thread,...S.sms.filter(c=>c!==thread)]; }          // 새 문자이므로 목록 맨 위로
    if(!thread.msgs.length) thread.msgs.push({ from:"them", text:D.text, time:tm() });
    save(); HIDDEN_THREADS.delete(thread.id);                          // 이제부터 메시지 목록에 보임
    pop.innerHTML=`<div class="ah">${WARN}<b>${esc(D.popupTitle||"긴급 재난 문자")}</b></div><div class="ab">${esc(D.text).replace(URL_RE,'<span class="lk">$1</span>')}</div><div class="ok">확인 (1/${D.total||1})</div>`;
    bg.classList.add("on");
    try{ if(D.vibrate&&typeof navigator!=="undefined"&&navigator.vibrate) navigator.vibrate([400,150,400,150,400]); }catch(e){}
  }
  pop.onclick=()=>{ bg.classList.remove("on"); renderSmsList(); openSms(thread.id); };   // 메시지 목록이 아니라 재난문자 대화로 바로 이동
  setTimeout(fire,(D.delaySec||90)*1000);
})();
