/* 위급 재난 문자 알림: 접속 후 DISASTER.delaySec초 뒤에 팝업 → 누르면 메시지 앱으로 이동 (설정: config.js의 DISASTER) */
(function(){
  const D=(typeof DISASTER!=="undefined")?DISASTER:null;
  if(!D||!D.enabled) return;
  $("toast").insertAdjacentHTML("beforebegin",'<div class="alertpop" id="alertpop"></div>');
  const pop=$("alertpop");

  function fire(){
    if(!S.sms.some(c=>c.id==="disaster")){          // 메시지 앱에 재난문자 대화 추가(한 번만)
      S.sms.unshift({ id:"disaster", name:D.title, msgs:[{ from:"them", text:D.text, time:tm() }] }); save();
    }
    pop.innerHTML=`<div class="ah">${ic('warn',18)}<b>${esc(D.title)}</b><span>${esc(D.sender)} · 방금</span></div><div class="ab">${esc(D.text)}</div>`;
    pop.classList.add("on");
    try{ if(D.vibrate&&typeof navigator!=="undefined"&&navigator.vibrate) navigator.vibrate([400,150,400,150,400]); }catch(e){}
  }
  pop.onclick=()=>{ pop.classList.remove("on"); show("smsl"); renderSmsList(); };
  setTimeout(fire,(D.delaySec||90)*1000);
})();
