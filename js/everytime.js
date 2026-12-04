/* 에브리타임: 홈 탭, 게시판, 글 상세/댓글/대댓글, 글쓰기(+사진) */
addViews(`
<!-- COMMUNITY (에브리타임 UI) -->
<section class="view" id="boards" style="top:34px;background:#f4f4f6">
  <div class="etbar"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 10a7 7 0 0 0 14 0" fill="none" stroke="#c62917" stroke-width="3" stroke-linecap="round"/><circle cx="17.5" cy="5" r="2" fill="#c62917"/></svg><span id="school">에브리대학교</span><span class="rt"><span onclick="toast('접근할 수 없습니다')">${ic('search',22)}</span><span onclick="toast('접근할 수 없습니다')">${ic('bell',22)}</span><span onclick="toast('접근할 수 없습니다')">${ic('menu',22)}</span></span></div>
  <div class="body" id="blbody"></div>
  <div class="tabs etabs"><div class="on"><span>${ic('home',22)}</span>홈</div><div onclick="toast('접근할 수 없습니다')"><span>${ic('calendar',22)}</span>시간표</div><div onclick="toast('접근할 수 없습니다')"><span>${ic('board',22)}</span>게시판</div><div onclick="toast('접근할 수 없습니다')"><span>${ic('chat',22)}</span>채팅</div><div onclick="toast('접근할 수 없습니다')"><span>${ic('bag',22)}</span>쇼핑</div></div>
</section>
<section class="view" id="comm" style="top:34px;background:#fff">
  <div class="hdr"><button onclick="goBack()">${ic('back',24)}</button><span id="ctitle" style="font-size:16px">게시판</span><button onclick="toast('접근할 수 없습니다')">${ic('search',22)}</button></div>
  <div class="body" id="feed"></div>
  <button class="fab etfab" onclick="openWrite()">${ic('pencil',22)}</button>
</section>
<section class="view" id="write" style="top:34px;background:#fff">
  <div class="hdr"><button onclick="goBack()">${ic('close',22)}</button><span id="wh" style="font-size:16px">글쓰기</span><button onclick="submitPost()" style="font-size:15px;color:#c62917;font-weight:700">완료</button></div>
  <div class="write"><input id="wtitle" placeholder="제목" maxlength="60" style="border:0;border-bottom:1px solid #eee;outline:none;padding:6px 0 10px;font-size:17px;font-weight:700;display:none"><textarea id="wtxt" placeholder="내용을 입력하세요."></textarea><div class="prev" id="wprev"></div><div class="note">다른 사람을 비난하는 글은 불시에 삭제됩니다.</div></div>
  <div class="wtool"><label class="pbtn">${ic('image',22)} 사진<input type="file" id="wfile" accept="image/*" multiple hidden onchange="addPhotos(this)"></label><span id="wcnt" style="font-size:12px;color:#999">0/5</span></div>
</section>
<section class="view" id="detail" style="top:34px;background:#fff">
  <div class="hdr"><button onclick="goBack()">${ic('back',24)}</button><span id="dtitle" style="font-size:16px"></span><button onclick="postMenu()">${ic('more',22)}</button></div>
  <div class="body" id="dbody"></div>
  <div class="replyto" id="rto"><span id="rtxt"></span><button onclick="setReply(null)" style="background:none;border:0;color:#c62917">취소</button></div>
  <div class="inp etinp"><input id="cin" placeholder="댓글을 입력하세요." onkeydown="if(event.key==='Enter')submitComment()"><button onclick="submitComment()">${ic('send',22)}</button></div>
  <div class="sheet" id="sheet"><div class="sbg" onclick="closeSheet()"></div><div class="sbox"><div class="smsg" id="smsg"></div><button class="sdel" onclick="sheetConfirm()">삭제</button><button onclick="closeSheet()">취소</button></div></div>
</section>
`);

/* ---- 커뮤니티 ---- */
let curPost=null, replyTarget=null;
/* 댓글 트리를 끝까지(대댓글의 댓글까지) 순회 */
const eachReply=(list,fn)=>(list||[]).forEach(c=>{ fn(c); eachReply(c.replies,fn); });
function findItem(id){
  for(const p of S.posts){
    if(p.id===id) return p;
    let f=null; eachReply(p.comments,c=>{ if(c.id===id) f=c; }); if(f) return f;
  }
}
function toggleLike(id){
  const it=findItem(id); if(!it) return;
  if(S.liked[id]){ delete S.liked[id]; it.likes--; } else { S.liked[id]=1; it.likes++; }
  save(); $("detail").classList.contains("on") ? renderDetail() : renderFeed();
}
function countC(p){ let n=0; eachReply(p.comments,c=>{ if(!c.deleted) n++; }); return n; }
const IC_UP=ic('thumb',14), IC_CM=ic('chat',14);
let curBoard="review", wImgs=[];
const MAX_PHOTOS=5;               // 글 하나에 올릴 수 있는 사진 수
const boardName=id=>BOARDS.find(b=>b.id===id).name;
const isOff=id=>{ const b=BOARDS.find(b=>b.id===id); return !!(b&&b.off); };
/* 사진 경로 처리: images를 배열 또는 글자 하나로 적어도 되고, 앞의 "/"나 "./", 공백/한글/작은따옴표가 있는 파일 이름도 처리합니다 */
const imgList=p=>Array.isArray(p.images)?p.images:(p.images?[p.images]:[]);
/* 글 본문 속 글자를 누르면 유튜브 영상으로 이동 (POST_LINKS: config.js) */
function linkify(p){
  let h=esc(p.text);
  ((typeof POST_LINKS!=="undefined"&&POST_LINKS[p.id])||[]).forEach(l=>{
    const re=new RegExp(esc(l.text).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi");         // 대소문자 상관없이 찾음
    const act=l.url?`openExt(this.dataset.url)`:`openVideoFrom('${l.video}')`;
    h=h.replace(re,m=>`<a class="lnk" data-url="${esc(l.url||"")}" onclick="${act}">${m}</a>`);
  });
  return h;
}
function openExt(u){ if(u) window.open(u,"_blank","noopener"); }      // 실제 웹사이트 열기 (POST_LINKS의 url)
function openVideoFrom(id){
  if(!YOUTUBE.find(v=>v.id===id)){ toast("영상을 찾을 수 없습니다"); return; }
  openVideo(id); BACK.ytw="detail";          // 영상에서 뒤로가기 하면 이 글로 돌아옴
}
function imgFail(el){                                            // 사진을 못 찾으면 어떤 경로가 문제인지 화면에 표시
  const d=document.createElement("div"); d.className="imgerr";
  d.innerHTML='사진을 불러올 수 없습니다<small>'+esc(el.getAttribute("src"))+'</small>'; el.replaceWith(d);
}
const phI=p=>imgList(p).length?`<span class="ph" title="사진">${ic('image',14)}</span>`:'';   // 사진이 있는 글: 제목/내용 맨 앞에 붙는 회색 사진 아이콘
const pv=p=>(p.title||p.text).replace(/\n/g," ");
function renderBoards(){
  $("school").textContent=SCHOOL;
  const d=new Date(), dateStr=(d.getMonth()+1)+"월 "+d.getDate()+"일 ("+"일월화수목금토"[d.getDay()]+")";
  const na="toast('접근할 수 없습니다')";
  const hot=S.posts.filter(p=>!isOff(p.board)).sort((a,b)=>b.likes-a.likes);   // 막힌 게시판 글은 인기글/HOT에서 제외
  const sh=(t)=>`<div class="sh"><b>${t}</b><span class="mr" onclick="${na}">더보기 ${ic('right',12)}</span></div>`;
  const cnt=p=>`<span class="r"><b class="up">${IC_UP} ${p.likes}</b><b class="cc">${IC_CM} ${countC(p)}</b></span>`;
  let h=`<div class="card todo"><div class="ct">오늘의 할일</div><div class="cd">${dateStr}</div><div class="tb"><span onclick="${na}">${ic('plus',13)} 추가</span><span onclick="${na}">${ic('menu',13)} 전체 보기</span></div></div>`;
  h+=sh("즐겨찾는 게시판")+'<div class="card list">'+BOARDS.map(b=>{
    const l=S.posts.find(p=>p.board===b.id);   // off 게시판도 미리보기는 보여주고, 눌렀을 때만 막음
    return `<div class="bi" onclick="${b.off?"toast('접근할 수 없는 게시판입니다')":`openBoard('${b.id}')`}"><div class="bn">${b.name}</div><div class="bp">${l?esc(pv(l).slice(0,22)):''}</div>${l?'<i class="nb">N</i>':''}</div>`; }).join("")+'</div>';
  h+=sh("실시간 인기 글")+hot.filter(p=>!HOT_EXCLUDE.includes(p.id)).slice(0,2).map(p=>`<div class="card pcard" onclick="openPostFrom('${p.id}')"><div class="pt"><span class="pf s">${AV}</span><b>${esc(p.nick)}</b><span class="pd">${esc(p.time)}</span></div><div class="pc">${phI(p)}${esc(pv(p))}</div><div class="pb"><span>${boardName(p.board)}</span>${cnt(p)}</div></div>`).join("");
  h+=sh("최근 강의평")+LECTURES.map(l=>`<div class="card lec"><div class="stars">${"★".repeat(l.stars)}${"☆".repeat(5-l.stars)}</div><div class="lt"><b>${esc(l.course)}</b> ${esc(l.text)}</div></div>`).join("");
  h+=sh("HOT 게시물")+'<div class="card list">'+hot.slice(0,4).map(p=>`<div class="hr" onclick="openPostFrom('${p.id}')"><span class="hd">${esc(p.time)}</span><span class="hp">${phI(p)}${esc(pv(p))}</span>${cnt(p)}</div>`).join("")+'</div>';
  h+=sh("교내 소식")+'<div class="card list">'+NEWS.map(n=>`<div class="hr" onclick="${na}"><span class="hp">${esc(n)}</span></div>`).join("")+'</div><div style="height:12px"></div>';
  $("blbody").innerHTML=h;
}
function openPostFrom(id){ curBoard=S.posts.find(p=>p.id===id).board; openPost(id); }
function openBoard(id){ curBoard=id; show("comm"); renderFeed(); $("feed").scrollTop=0; }
function renderFeed(){
  const f=$("feed");
  $("ctitle").textContent=boardName(curBoard);
  const list=S.posts.filter(p=>p.board===curBoard);
  if(!list.length){ f.innerHTML='<div class="empty">아직 게시물이 없습니다.<br>첫 글을 남겨보세요!</div>'; return; }
  f.innerHTML=list.map(p=>`<div class="et" onclick="openPost('${p.id}')"><div class="etb"><div class="etc">
      ${p.title?`<div class="ptitle">${phI(p)}${esc(p.title)}</div>`:''}
      <div class="txt clamp">${p.title?'':phI(p)}${esc(p.text)}</div><div class="more">더보기</div></div>
      </div>
      <div class="etm"><span>${esc(p.time)}</span><span>${esc(p.nick)}</span><span class="r"><b class="up">${IC_UP} ${p.likes}</b><b class="cc">${IC_CM} ${countC(p)}</b></span></div></div>`).join("");
  f.querySelectorAll(".clamp").forEach(el=>{ if(el.scrollHeight>el.clientHeight+1) el.nextElementSibling.style.display="block"; });
}
/* 사진 첨부 (최대 MAX_PHOTOS장, 자동 축소) */
function renderPrev(){
  $("wprev").innerHTML=wImgs.map((u,i)=>`<div style="background-image:url('${u}')"><i onclick="wImgs.splice(${i},1);renderPrev()">×</i></div>`).join("");
  $("wcnt").textContent=wImgs.length+"/"+MAX_PHOTOS;
}
function addPhotos(inp){
  [...inp.files].slice(0,Math.max(0,MAX_PHOTOS-wImgs.length)).forEach(f=>{
    const r=new FileReader();
    r.onload=()=>{ const im=new Image(); im.onload=()=>{
      const sc=Math.min(1,640/Math.max(im.width,im.height)), c=document.createElement("canvas");
      c.width=Math.round(im.width*sc); c.height=Math.round(im.height*sc);
      c.getContext("2d").drawImage(im,0,0,c.width,c.height);
      wImgs.push(c.toDataURL("image/jpeg",.65)); renderPrev(); }; im.src=r.result; };
    r.readAsDataURL(f);
  });
  inp.value="";
}
function openWrite(){
  const isFree=curBoard==="free";
  $("wtitle").style.display=isFree?"block":"none"; $("wtitle").value=""; $("wtxt").value=""; wImgs=[]; renderPrev();
  $("wh").textContent=boardName(curBoard)+" 글쓰기";
  show("write"); (isFree?$("wtitle"):$("wtxt")).focus();
}
function submitPost(){
  const isFree=curBoard==="free", title=$("wtitle").value.trim(), t=$("wtxt").value.trim();
  if(isFree&&!title){ toast("제목을 입력해주세요"); return; }
  if(!t&&!wImgs.length){ toast("내용을 입력해주세요"); return; }
  const id=uid(), nick=randNick(); S.myNick[id]=nick;
  S.posts.unshift({ id, board:curBoard, nick, title:isFree?title:"", text:t, images:[...wImgs], likes:0, time:nowLabel(), comments:[], mine:true });
  save(); show("comm"); renderFeed(); $("feed").scrollTop=0;
}
function openPost(id){ curPost=id; replyTarget=null; setReply(null); show("detail"); renderDetail(); }
function renderDetail(){
  const p=S.posts.find(x=>x.id===curPost); if(!p) return;
  $("dtitle").textContent=boardName(p.board);
  const on=S.liked[p.id];
  let h=`<div class="dp"><div class="dau"><div class="pf">${AV}</div><div><div class="dn">${esc(p.nick)}${S.myNick[p.id]===p.nick?' <small>(나)</small>':''}</div><div class="dt">${esc(p.time)}</div></div></div>
    ${p.title?`<div class="ptitle" style="font-size:17px;margin:12px 0 6px">${esc(p.title)}</div>`:'<div style="height:10px"></div>'}
    <div class="dtx">${linkify(p)}</div>
    ${imgList(p).map(u=>`<img class="dimg" src="${imgSrc(u)}" alt="" onerror="imgFail(this)">`).join("")}
    <div class="etm" style="margin-top:12px"><button class="lkb ${on?'on':''}" onclick="toggleLike('${p.id}')">${ic('thumb',15,on)} ${p.likes}</button><b class="cc">${IC_CM} ${countC(p)}</b></div></div>`;
  if(!p.comments.length) h+='<div class="empty" style="padding:30px 0">첫 댓글을 남겨보세요</div>';
  h+=threadHtml(p.comments,0);
  const b=$("dbody"), st=b.scrollTop; b.innerHTML=h; b.scrollTop=st;
}
/* 댓글(0단계) -> 대댓글(1단계) -> 대댓글의 댓글(2단계)... 단계마다 한 칸씩 들여쓰기 */
const pad=d=>d?`padding-left:${16+24*Math.min(d,5)}px`:'';
const threadHtml=(list,d)=>(list||[]).map(c=>cmHtml(c,d)+threadHtml(c.replies,d+1)).join("");
function cmHtml(c,depth){
  if(c.deleted) return `<div class="ec ${depth?'re':''} dl" style="${pad(depth)}"><div class="ect">삭제된 댓글입니다</div></div>`;
  const mine=isMine(c,S.posts.find(x=>x.id===curPost)), on=S.liked[c.id];
  return `<div class="ec ${depth?'re':''}" style="${pad(depth)}"><div class="ech"><span class="pf s">${AV}</span><b>${esc(c.nick)}${isOP(c.nick)?'<small class="op">글쓴이</small>':''}${mine?'<small>(나)</small>':''}</b>
    <span class="ea">${mine?`<button onclick="askDeleteComment('${c.id}')">${ic('trash',14)}</button>`:''}<button onclick="setReply('${c.id}')">${IC_CM}</button><button class="${on?'on':''}" onclick="toggleLike('${c.id}')">${ic('thumb',14,on)}</button></span></div>
    <div class="ect">${esc(c.text)}</div>
    <div class="ecm">${esc(c.time)}${c.likes?` <b class="up">${IC_UP} ${c.likes}</b>`:''}</div></div>`;
}
function setReply(cid){
  replyTarget=cid; const box=$("rto");
  if(cid){ const c=findItem(cid); $("rtxt").textContent=c.nick+" 님에게 답글 작성 중"; box.style.display="flex"; $("cin").focus(); }
  else box.style.display="none";
}
/* 한 글 안에서 내 닉네임은 항상 같고, 다른 사람과 겹치지 않음 */
function nickFor(p){
  if(S.myNick[p.id]) return S.myNick[p.id];
  const used=new Set([p.nick]);
  eachReply(p.comments,c=>used.add(c.nick));
  let n; do{ n=randNick(); }while(used.has(n));
  return S.myNick[p.id]=n;
}
/* ---- 삭제 (내가 쓴 글/댓글만) ---- */
const isMine=(it,p)=>!!(it.mine || (S.myNick[p.id] && it.nick===S.myNick[p.id]));
let sheetOk=null;
function openSheet(msg,ok){ $("smsg").textContent=msg; sheetOk=ok; $("sheet").classList.add("on"); }
function closeSheet(){ $("sheet").classList.remove("on"); sheetOk=null; }
function sheetConfirm(){ const f=sheetOk; closeSheet(); if(f) f(); }
function postMenu(){
  const p=S.posts.find(x=>x.id===curPost); if(!p) return;
  if(isMine(p,p)) openSheet("이 글을 삭제하시겠습니까?",()=>deletePost(p.id));
  else toast("접근할 수 없습니다");
}
function deletePost(id){
  const p=S.posts.find(x=>x.id===id); if(!p) return;
  delete S.liked[id]; delete S.myNick[id];
  eachReply(p.comments,c=>{ delete S.liked[c.id]; });
  S.posts=S.posts.filter(x=>x.id!==id); save();
  goBack(); toast("삭제되었습니다");
}
function askDeleteComment(id){ openSheet("댓글을 삭제하시겠습니까?",()=>deleteComment(id)); }
function deleteComment(id){          // 댓글은 지우지 않고 '삭제된 댓글입니다'로 남김 (대댓글은 유지)
  const it=findItem(id); if(!it) return;
  delete S.liked[id]; it.deleted=true; it.text="삭제된 댓글입니다"; it.likes=0;
  if(replyTarget===id) setReply(null);
  save(); renderDetail(); toast("삭제되었습니다");
}
function isOP(n){ const p=S.posts.find(x=>x.id===curPost); return p&&p.nick===n; }
function submitComment(){
  const t=$("cin").value.trim(); if(!t) return;
  const p=S.posts.find(x=>x.id===curPost);
  const item={ id:uid(), nick:nickFor(p), text:t, likes:0, time:nowLabel(), mine:true };
  if(replyTarget){   // 댓글/대댓글/대댓글의 댓글... 어디에든 답글 가능 (대상 바로 아래에 한 칸 더 들여써서 표시)
    const t=findItem(replyTarget);
    (t.replies=t.replies||[]).push(item);
  }
  else { item.replies=[]; p.comments.push(item); }
  $("cin").value=""; setReply(null); save(); renderDetail();
  const b=$("dbody"); b.scrollTop=b.scrollHeight;
}


/* ---- 화면 등록 ---- */
Object.assign(BACK,{ comm:"boards", boards:"home", write:"comm", detail:"comm" });
ON_OPEN.boards = renderBoards;
ON_BACK.comm   = renderFeed;
ON_BACK.boards = renderBoards;
ON_HIDE.detail = closeSheet;       // 글 상세를 떠나면 삭제 확인창 닫기
