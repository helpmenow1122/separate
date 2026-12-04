/* 공통 기능: 저장소(S), 헬퍼, 아이콘, 화면 전환, 시계. 앱 파일보다 먼저 불러옵니다 */
const $ = id => document.getElementById(id);
const I = {"search": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/>", "bell": "<path d=\"M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>", "menu": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>", "pencil": "<path d=\"M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19l-4 1z\"/>", "send": "<path d=\"M3.5 11.5L20.5 4l-4 16-4.5-6.5-8.5-2z\"/><path d=\"M12 13.5L20.5 4\"/>", "home": "<path d=\"M4 11l8-7 8 7v9H4z\"/><path d=\"M10 20v-6h4v6\"/>", "calendar": "<rect x=\"4\" y=\"5.5\" width=\"16\" height=\"14\" rx=\"2\"/><path d=\"M4 10h16M8 3.5v4M16 3.5v4\"/>", "board": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M8 9h8M8 13h8M8 17h5\"/>", "chat": "<path d=\"M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z\"/>", "bag": "<path d=\"M5 8h14l-1 12H6z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/>", "thumb": "<path d=\"M7 11v9H4v-9h3zM7 11l4-8c1.5 0 2.5 1 2 3l-.7 3H19a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.8 20H7\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "plusc": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8v8M8 12h8\"/>", "play": "<path d=\"M8 5l11 7-11 7z\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4.5 20c0-4 3.5-6 7.5-6s7.5 2 7.5 6\"/>", "gear": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1\"/>", "heart": "<path d=\"M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.5 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z\"/>", "more": "<g fill=\"currentColor\" stroke=\"none\"><circle cx=\"12\" cy=\"5\" r=\"1.4\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/><circle cx=\"12\" cy=\"19\" r=\"1.4\"/></g>", "image": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"1.5\"/><path d=\"M4 17l5-4 4 3 3-2 4 3\"/>", "close": "<path d=\"M6 6l12 12M18 6L6 18\"/>", "back": "<path d=\"M15 5l-7 7 7 7\"/>", "down": "<path d=\"M6 9l6 6 6-6\"/>", "right": "<path d=\"M9 5l7 7-7 7\"/>", "shorts": "<rect x=\"7\" y=\"3\" width=\"10\" height=\"18\" rx=\"3\"/><path d=\"M11 9.5l3 2.5-3 2.5z\"/>", "subs": "<rect x=\"4\" y=\"8\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M7 5h10\"/>", "lib": "<rect x=\"4\" y=\"9\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M7 5.5h10\"/>"};
I.trash = '<path d="M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>';
I.users = '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c0-3.6 2.8-5.6 6.5-5.6s6.5 2 6.5 5.6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.6c3 .1 5 1.8 5 4.9"/>';
I.lock = '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
I.warn = '<path d="M12 3.5l10 17.5H2z"/><path d="M12 10v5M12 18v.5"/>';
I.camera = '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>';
I.wave = '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/>';
I.smile = '<circle cx="12" cy="12" r="9"/><path d="M8.5 14c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2M9 9.6v.4M15 9.6v.4"/>';
I.bellx = '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0M3 3l18 18"/>';
I.chatplus = '<path d="M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M15.5 12h-7M12 8.5v7"/>';
const ic = (n,s=20,f=false)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
// 프로필 기본 아이콘: 머리 + 어깨 실루엣. 어깨가 원 밖으로 나가게 그려서, 둥근 테두리에 깔끔하게 잘려 보입니다
const AV = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="9.3" r="4.4"/><path d="M2 25c0-6.3 4.4-9.4 10-9.4s10 3.1 10 9.4z"/></svg>';
const KEY = "galaxy-event-v2";
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch(e){}
if (!S) S = { posts: JSON.parse(JSON.stringify(SEED_POSTS)), chats: JSON.parse(JSON.stringify(CHATS)), liked:{}, myNick:{}, sms: JSON.parse(JSON.stringify(SMS)) };
S.posts.forEach(p=>{ if(!p.comments) p.comments=[]; });   // comments를 빠뜨린 글이 있어도 오류가 나지 않게
if(!S.smsRead) S.smsRead={};

/* config.js의 SMS(메시지 앱 대화)도 접속할 때마다 설정값으로 다시 맞춥니다.
   - 대화/문자 내용, 날짜, 읽지 않은 수 등을 config.js에서 고치면 이미 접속해 본 브라우저에서도 바로 반영됩니다.
   - 방문자가 직접 보낸 문자(user:true)와, 재난문자 팝업이 만든 대화(dyn:true)는 그대로 유지됩니다. */
(function syncSeedSms(){
  const saved={}; S.sms.forEach(c=>saved[c.id]=c);
  const cfgIds=new Set(SMS.map(c=>c.id));
  const out=SMS.map(sc=>{
    const c=JSON.parse(JSON.stringify(sc)), old=saved[sc.id];
    c.msgs=(c.msgs||[]).concat(old?(old.msgs||[]).filter(m=>m.user):[]);
    if(S.smsRead[sc.id]) c.unread=0;                   // 방문자가 이미 열어 본 대화는 읽음 상태 유지
    return c;
  });
  S.sms.forEach(c=>{ if(!cfgIds.has(c.id)&&c.dyn) out.unshift(c); });
  S.sms=out;
})();

/* config.js의 에브리타임 초기 글/댓글/대댓글은 접속할 때마다 설정값으로 다시 맞춥니다.
   - 설정을 고치면(내용, 공감 수, 사진, 시간, 글/댓글 추가·삭제) 이미 접속해 본 브라우저에서도 바로 반영됩니다.
   - 방문자가 직접 쓴 글/댓글/대댓글, 누른 공감, 내 닉네임은 그대로 유지됩니다. */
(function syncSeedPosts(){
  const clone=o=>JSON.parse(JSON.stringify(o));
  const savedById={}; S.posts.forEach(p=>savedById[p.id]=p);
  const seedIds=new Set(SEED_POSTS.map(p=>p.id));
  const mineOf=p=>it=>!!(it.mine||(S.myNick[p.id]&&it.nick===S.myNick[p.id]));   // 방문자가 쓴 것인지
  function merge(seedList,savedList,isMine){
    const seedSet=new Set((seedList||[]).map(c=>c.id)), saved={};
    (savedList||[]).forEach(c=>saved[c.id]=c);
    const out=(seedList||[]).map(sc=>{               // 설정에 있는 댓글: 설정값으로 새로 만듦(+내가 누른 공감 1)
      const c=clone(sc);
      c.likes=(typeof sc.likes==="number"?sc.likes:0)+(S.liked[sc.id]?1:0);
      c.replies=merge(sc.replies, saved[sc.id]&&saved[sc.id].replies, isMine);
      return c;
    });
    (savedList||[]).forEach(c=>{ if(!seedSet.has(c.id)&&isMine(c)) out.push(c); });   // 방문자가 쓴 댓글은 뒤에 유지
    return out;
  }
  const seedPosts=SEED_POSTS.map(sp=>{
    const p=clone(sp), old=savedById[sp.id];
    p.likes=(typeof sp.likes==="number"?sp.likes:0)+(S.liked[sp.id]?1:0);
    p.comments=merge(sp.comments, old&&old.comments, mineOf(sp));
    return p;
  });
  const myPosts=S.posts.filter(p=>!seedIds.has(p.id)&&mineOf(p)(p));                 // 방문자가 쓴 글
  S.posts=myPosts.concat(seedPosts);
})();
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){ toast("저장 공간이 부족합니다"); } }
function esc(s){ return String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function toast(m){ const t=$("toast"); t.textContent=m; t.classList.add("on"); setTimeout(()=>t.classList.remove("on"),1500); }
function randNick(){ return "S" + String(Math.floor(Math.random()*1000)).padStart(3,"0"); }
function uid(){ return "x"+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function nowLabel(){ return "방금"; }

/* ---- 화면 전환 ---- */
// 각 앱 파일(js/*.js)이 아래 표에 자기 화면 정보를 등록합니다.
const VIEW_STYLE = { home:{ status:"#e9eae7", nav:"#e9eae7" } };  // 화면별 상단바/내비게이션 바 색 (status:상단바 배경, nav:내비 바 배경, light:상단바 흰 글씨, navDark:내비 바 투명+흰 아이콘)
const BACK    = {};   // 뒤로가기를 누르면 이동할 상위 화면  예) detail:"comm"
const ON_OPEN = {};   // 홈에서 앱 아이콘을 눌렀을 때 실행할 함수
const ON_BACK = {};   // 뒤로가기로 그 화면에 돌아왔을 때 실행할 함수
const ON_HIDE = {};   // 그 화면을 떠날 때 실행할 함수
function addViews(html){ $("toast").insertAdjacentHTML("beforebegin", html); }
function show(id){
  const cur=document.querySelector(".view.on");
  if(cur && cur.id!==id && ON_HIDE[cur.id]) ON_HIDE[cur.id]();
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("on"));
  $(id).classList.add("on");
  const vs=VIEW_STYLE[id]||{}, st=$("status");
  st.classList.toggle("light", !!vs.light); $("nav").classList.toggle("dark", !!vs.navDark);
  $("nav").style.background = vs.nav || "";
  st.style.background = vs.status || "#fff";
  st.style.position = "relative"; st.style.width="100%";
}
function goHome(){ show("home"); }
/* 내비게이션 바의 뒤로가기: 현재 화면 -> 상위 화면 */
function goBack(){
  const cur=document.querySelector(".view.on").id, up=BACK[cur];
  if(!up) return;                       // 홈 화면에서는 동작 없음
  show(up);
  if(ON_BACK[up]) ON_BACK[up]();
}
document.querySelectorAll("[data-open]").forEach(a=>a.onclick=()=>{
  const id=a.dataset.open; show(id);
  if(ON_OPEN[id]) ON_OPEN[id]();
});

/* ---- 시계 ---- */
function tick(){
  const d=new Date(), h=d.getHours()%12||12, m=String(d.getMinutes()).padStart(2,"0");
  $("stime").textContent=h+":"+m;
}
tick(); setInterval(tick,20000);

/* ---- 공용 ---- */
function tm(){ const d=new Date(),h=d.getHours(); return (h<12?"오전 ":"오후 ")+(h%12||12)+":"+String(d.getMinutes()).padStart(2,"0"); }
const pic=o=>o.img?`background-image:url('${o.img}')`:`background:${o.bg}`;
function openLink(k){ window.open(LINKS[k],"_blank","noopener"); }

/* 숫자 줄여서 표시: 999 → 999, 1000 → 1k, 1234 → 1.2k, 12345 → 12.3k, 123456 → 123k, 1500000 → 1.5M (소수 첫째 자리 아래는 버림) */
function fmtCount(n){
  n=Number(n)||0;
  if(n<1000) return String(n);
  const tr=(t,u)=>(t%10===0 ? t/10 : (t/10).toFixed(1))+u;
  if(n<100000) return tr(Math.floor(n/100),"k");
  if(n<1000000) return Math.floor(n/1000)+"k";
  return tr(Math.floor(n/100000),"M");
}

/* 사진 경로 처리: 앞의 "/"나 "./", 공백/한글/작은따옴표가 있는 파일 이름도 처리 (에브리타임 사진, 유튜브 채널 프로필 등에서 공통 사용) */
const imgSrc=u=>{
  u=String(u).trim();
  if(/^(data:|blob:|https?:\/\/)/i.test(u)) return u;          // 직접 올린 사진(data:)이나 인터넷 주소는 그대로
  u=u.replace(/^(\.?\/)+/,"");                                   // "/images/a.jpg" → "images/a.jpg" (GitHub Pages에서는 앞의 /가 있으면 경로가 틀어짐)
  try{ u=encodeURI(decodeURI(u)); }catch(e){}
  return u.replace(/'/g,"%27");
};

/* 긴급 재난 문자 아이콘 (팝업 제목과 메시지 앱의 재난문자 프로필에 똑같이 사용) */
const warnIcon=(sz)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}"><path d="M12 3L22 20.5H2z" fill="#ff4b4b" stroke="#ff4b4b" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 9.6v5.2M12 17.4v.3" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`;
