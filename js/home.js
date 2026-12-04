/* 홈 화면: 좌우 스와이프 / 아이콘 길게 눌러 끌어서 옮기기 / 아래에서 위로 올리면 전체 앱 */
(function(){
  const home=$("home"), track=$("pages"), dock=home.querySelector(".dock"), screen=$("screen");
  const N=3, MAIN=0;                 // 페이지 3장, 처음 페이지(0)가 메인 홈
  const LONG_MS=420, MAX_DOCK=5, LAYOUT_KEY="galaxy-home-layout-v1";
  const LABELS={ phone:"전화", contacts:"연락처", smsl:"메시지", web:"인터넷" };      // 독 아이콘은 이름표가 없어서 여기서 보충
  let page=MAIN, dx=0, st=null, suppress=false, drawerOpen=false;
  const HOME_ICO=on=>`<svg width="12" height="12" viewBox="0 0 24 24" fill="${on?'#222':'#9a9a9a'}"><path d="M12 3l9 8v10h-6v-6H9v6H3V11z"/></svg>`;

  /* ---------- 앱 아이콘 정리: 이름표(.lb)를 따로 만들어 둠 (독으로 옮겨도 이름이 유지되도록) ---------- */
  const reg={}, order=[];
  home.querySelectorAll(".app").forEach(el=>{
    const id=el.dataset.id; if(!id) return;
    const texts=[...el.childNodes].filter(n=>n.nodeType===3);
    const label=texts.map(n=>n.textContent.trim()).join("")||LABELS[id]||id;
    texts.forEach(n=>n.remove());
    const lb=document.createElement("span"); lb.className="lb"; lb.textContent=label; el.appendChild(lb);
    reg[id]=el; order.push(id);
  });
  const pages=[...track.querySelectorAll(".hpage")];
  pages.forEach(p=>{ if(!p.querySelector(".apps")){ const a=document.createElement("div"); a.className="apps"; p.appendChild(a); } });
  const grid=i=>pages[i].querySelector(".apps");
  const readLayout=()=>({ pages:pages.map(p=>[...p.querySelectorAll(".app")].map(a=>a.dataset.id)), dock:[...dock.querySelectorAll(".app")].map(a=>a.dataset.id) });

  /* ---------- 배치 저장/복원 (index.html의 기본 배치를 고치면 저장된 배치는 자동으로 무시됨) ---------- */
  const defLayout=readLayout(), sig=JSON.stringify(defLayout);
  function place(layout){
    Object.values(reg).forEach(el=>el.remove());
    const used=new Set();
    layout.pages.forEach((ids,i)=>ids.forEach(id=>{ if(reg[id]&&!used.has(id)&&pages[i]){ grid(i).appendChild(reg[id]); used.add(id); } }));
    layout.dock.forEach(id=>{ if(reg[id]&&!used.has(id)){ dock.appendChild(reg[id]); used.add(id); } });
    order.forEach(id=>{ if(!used.has(id)) (defLayout.dock.includes(id)?dock:grid(0)).appendChild(reg[id]); });
  }
  try{ const sv=JSON.parse(localStorage.getItem(LAYOUT_KEY)); if(sv&&sv.sig===sig) place(sv.layout); }catch(e){}
  const saveLayout=()=>{ try{ localStorage.setItem(LAYOUT_KEY,JSON.stringify({sig,layout:readLayout()})); }catch(e){} };

  /* ---------- 페이지 넘기기 ---------- */
  function render(animate){
    track.style.transition = animate ? "transform .28s ease" : "none";
    track.style.transform = `translateX(calc(${-page*100/N}% + ${dx}px))`;
    $("dots").innerHTML = [...Array(N).keys()].map(i=> i===MAIN ? HOME_ICO(i===page) : `<i class="${i===page?'on':''}"></i>`).join("");
  }
  function setPage(p,animate){ page=Math.max(0,Math.min(N-1,p)); dx=0; render(animate); }

  /* ---------- 전체 앱 화면 (기존 앱 + 추가 앱) ---------- */
  const SV=x=>`<svg viewBox="0 0 64 64">${x}</svg>`, d=new Date();
  const FF='font-family="Noto Sans KR,sans-serif"';
  const EXTRA=[   // 추가 앱: 누르면 "접근할 수 없습니다"
    { label:"카메라",     icon:SV('<rect width="64" height="64" fill="#e5393a"/><path d="M16 22h8l3-4h10l3 4h8a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V25a3 3 0 0 1 3-3z" fill="#fff"/><circle cx="32" cy="34" r="8" fill="#e5393a"/><circle cx="32" cy="34" r="4.5" fill="#fff"/>') },
    { label:"캘린더",     icon:SV(`<rect width="64" height="64" fill="#fff"/><rect width="64" height="20" fill="#1a73e8"/><text x="32" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" ${FF}>${d.getMonth()+1}월</text><text x="32" y="49" text-anchor="middle" font-size="27" font-weight="700" fill="#1a73e8" ${FF}>${d.getDate()}</text>`) },
    { label:"계산기",     icon:SV('<rect width="64" height="64" fill="#2d9d5b"/><path d="M18 22h12M24 16v12M36 22h12M19 37l10 10M29 37L19 47M36 40h12M36 46h12" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>') },
    { label:"음성 녹음",  icon:SV('<rect width="64" height="64" fill="#f2502e"/><rect x="26" y="13" width="12" height="24" rx="6" fill="#fff"/><path d="M19 30a13 13 0 0 0 26 0M32 43v8M25 51h14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>') },
    { label:"시계",       icon:SV('<rect width="64" height="64" fill="#1f2937"/><circle cx="32" cy="32" r="19" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M32 20v13l9 5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>') },
    { label:"Music",      icon:SV('<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5f6d"/><stop offset="1" stop-color="#e5174a"/></linearGradient></defs><rect width="64" height="64" fill="url(#mg)"/><path d="M26 44V21l20-5v23" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="22" cy="44" rx="6" ry="5" fill="#fff"/><ellipse cx="42" cy="39" rx="6" ry="5" fill="#fff"/>') },
    { label:"Play 스토어", icon:SV('<rect width="64" height="64" fill="#fff"/><path d="M18 14l20 18-20 18z" fill="#00a0ff"/><path d="M18 14l28 16-8 2z" fill="#00e676"/><path d="M18 50l28-16-8-2z" fill="#ff3d57"/><path d="M46 30l6 2-6 2-8-2z" fill="#ffd600"/>') },
    { label:"설정",       icon:SV('<rect width="64" height="64" fill="#6b7280"/><g transform="translate(32 32)" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><circle r="7"/><path d="M0-12v-5M0 12v5M-12 0h-5M12 0h5M8.5-8.5l3.5-3.5M-8.5 8.5l-3.5 3.5M8.5 8.5l3.5 3.5M-8.5-8.5l-3.5-3.5"/></g>') }
  ];
  const LOCKED={   // 홈 화면에서는 지웠지만 전체 앱에는 남겨 두고, 누르면 "접근할 수 없습니다"가 뜨는 앱 (다시 쓰려면 index.html에 앱 줄을 되돌리세요)
    talk:{ label:"카카오톡", icon:'<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#fee500"/><ellipse cx="32" cy="29" rx="21" ry="17" fill="#3a1d1d"/><path d="M20 42l-4 10 12-7z" fill="#3a1d1d"/><text x="32" y="33" text-anchor="middle" font-size="12" font-weight="700" fill="#fee500" font-family="Noto Sans KR,sans-serif">TALK</text></svg>' }
  };
  const DR_ORDER=["phone","contacts","smsl","web","boards","talk","insta","gallery","yt","ridi"];   // 전체 앱 화면에서 기존 앱이 나오는 순서
  const items=[
    ...DR_ORDER.filter(id=>reg[id]||LOCKED[id]).map(id=>reg[id]
        ? { label:reg[id].querySelector(".lb").textContent, icon:reg[id].querySelector(".ico").innerHTML, act:()=>reg[id].click() }
        : { label:LOCKED[id].label, icon:LOCKED[id].icon, act:()=>toast("접근할 수 없습니다") }),
    ...EXTRA.map(a=>({ label:a.label, icon:a.icon, act:()=>toast("접근할 수 없습니다") }))
  ];
  home.insertAdjacentHTML("beforeend",`<div class="adr" id="appdrawer" style="transform:translateY(100%)"><div class="adr-search">${ic('search',18)}<span>검색</span></div><div class="adr-grid">${items.map((it,i)=>`<div class="app" data-adr="${i}"><div class="ico">${it.icon}</div><span class="lb">${esc(it.label)}</span></div>`).join("")}</div></div>`);
  const drawerEl=$("appdrawer"), dgrid=drawerEl.querySelector(".adr-grid");
  function setDrawer(open,instant){
    drawerOpen=open; drawerEl.style.transition=instant?"none":"transform .3s ease";
    drawerEl.style.transform=open?"translateY(0)":"translateY(100%)";
  }
  dgrid.addEventListener("click",e=>{
    const a=e.target.closest("[data-adr]"); if(!a||dg&&dg.moved) return;
    setDrawer(false,true); items[a.dataset.adr].act();
  });

  /* ---------- 아이콘 끌어서 옮기기 ---------- */
  let ghost=null, flipT=null, flipDir=0;
  function moveGhost(){
    const sr=screen.getBoundingClientRect();
    ghost.style.transform=`translate(${st.lx-sr.left-st.offX}px,${st.ly-sr.top-st.offY}px)`;
  }
  function startDrag(app){
    st.mode="drag"; st.app=app; suppress=true;
    const r=app.getBoundingClientRect();
    st.offX=st.lx-r.left; st.offY=st.ly-r.top;
    ghost=app.cloneNode(true); ghost.classList.add("ghost"); ghost.style.width=r.width+"px"; screen.appendChild(ghost);
    app.classList.add("dragging"); moveGhost();
  }
  function dragMove(){
    moveGhost();
    const sr=screen.getBoundingClientRect(), x=st.lx-sr.left;
    const dir = x<28 ? -1 : (x>sr.width-28 ? 1 : 0);                 // 화면 가장자리에 머무르면 옆 페이지로
    if(dir!==flipDir){ clearTimeout(flipT); flipDir=dir; if(dir) flipT=setTimeout(()=>{ setPage(page+dir,true); flipDir=0; },600); }
    const el=document.elementFromPoint(st.lx,st.ly); if(!el) return;
    const app=st.app, hit=el.closest(".app");
    if(hit&&hit!==app&&hit.dataset.id){                               // 다른 아이콘 위: 그 앞/뒤로 끼워 넣기
      const to=hit.parentNode;
      if(to===dock&&app.parentNode!==dock&&dock.children.length>=MAX_DOCK) return;
      const r=hit.getBoundingClientRect(), ref=st.lx<r.left+r.width/2 ? hit : hit.nextSibling;
      if(app.parentNode!==to||app.nextSibling!==ref) to.insertBefore(app,ref);
    } else if(!hit){
      const dk=el.closest(".dock"), pg=el.closest(".hpage");
      if(dk){ if(app.parentNode!==dock&&dock.children.length<MAX_DOCK) dock.appendChild(app); }
      else if(pg){                                                    // 빈 곳: 마지막 줄 아래/뒤쪽이면 맨 뒤로
        const g=pg.querySelector(".apps"), last=g.lastElementChild;
        if(app.parentNode===g&&last===app) return;
        if(!last){ g.appendChild(app); return; }
        const lr=last.getBoundingClientRect();
        if(st.ly>lr.bottom||(st.ly>=lr.top&&st.lx>lr.right)) g.appendChild(app);
      }
    }
  }
  function dropDrag(){
    clearTimeout(flipT); flipDir=0;
    if(ghost){ ghost.remove(); ghost=null; }
    st.app.classList.remove("dragging"); saveLayout();
  }

  /* ---------- 터치/마우스 동작 판별: 길게 누르면 끌기, 좌우로 밀면 페이지, 위로 밀면 전체 앱 ---------- */
  let dg=null;   // 전체 앱 화면 안에서의 끌기(아래로 내려 닫기 / 스크롤)
  home.addEventListener("pointerdown",e=>{
    suppress=false;
    if(drawerOpen){ dg={x:e.clientX,y:e.clientY,top:dgrid.scrollTop,moved:false,mode:null}; return; }
    st={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,mode:null};
    const a=e.target.closest(".app");
    if(a&&a.dataset.id) st.timer=setTimeout(()=>{ if(st&&!st.mode) startDrag(a); },LONG_MS);
  });
  window.addEventListener("pointermove",e=>{
    if(dg){
      const my=e.clientY-dg.y;
      if(!dg.mode&&(Math.abs(my)>8||Math.abs(e.clientX-dg.x)>8)) dg.mode=(my>0&&dg.top===0)?"close":"scroll";
      if(dg.mode==="close"){ dg.moved=true; drawerEl.style.transition="none"; drawerEl.style.transform=`translateY(${Math.max(0,my)}px)`; }
      else if(dg.mode==="scroll"){ dg.moved=true; dgrid.scrollTop=dg.top-my; }
      return;
    }
    if(!st) return;
    st.lx=e.clientX; st.ly=e.clientY;
    const mx=st.lx-st.x, my=st.ly-st.y;
    if(st.mode==="drag"){ dragMove(); return; }
    if(!st.mode&&(Math.abs(mx)>8||Math.abs(my)>8)){
      clearTimeout(st.timer); suppress=true;
      st.mode = Math.abs(mx)>Math.abs(my) ? "x" : (my<0 ? "up" : "none");
    }
    if(st.mode==="x"){ dx=mx; if((page===0&&dx>0)||(page===N-1&&dx<0)) dx*=0.3; render(false); }
    else if(st.mode==="up"){ drawerEl.style.transition="none"; drawerEl.style.transform=`translateY(${Math.max(0,home.clientHeight+my)}px)`; }
  });
  function end(){
    if(dg){
      if(dg.mode==="close") setDrawer(!(Number.parseFloat(drawerEl.style.transform.replace(/[^\d.-]/g,"")||0)>90));
      setTimeout(()=>{ dg=null; },60); return;
    }
    if(!st) return;
    clearTimeout(st.timer);
    if(st.mode==="x"){
      const w=home.clientWidth||360;
      if(dx<-w*0.18&&page<N-1) page++; else if(dx>w*0.18&&page>0) page--;
      dx=0; render(true);
    } else if(st.mode==="up") setDrawer((st.y-st.ly)>90);
    else if(st.mode==="drag") dropDrag();
    st=null; setTimeout(()=>{ suppress=false; },60);
  }
  window.addEventListener("pointerup",end);
  window.addEventListener("pointercancel",end);
  home.addEventListener("click",e=>{ if(suppress){ e.stopPropagation(); e.preventDefault(); } },true);   // 끌거나 민 직후에는 앱이 열리지 않게
  home.addEventListener("contextmenu",e=>e.preventDefault());

  /* ---------- 내비게이션 바 연동: 홈 버튼 → 메인 페이지로(전체 앱 닫기), 뒤로가기 → 전체 앱 닫기 ---------- */
  const _goHome=goHome;
  goHome=function(){ setDrawer(false); _goHome(); setPage(MAIN,true); };
  const _goBack=goBack;
  goBack=function(){ if(drawerOpen){ setDrawer(false); return; } _goBack(); };

  render(false);
})();
