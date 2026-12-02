/* 인터넷 앱: 던전 공략팀 모집 사이트 (보기만 가능, 누르기는 막음). 게시글 내용은 config.js의 DUNGEON_SITE */
addViews(`
<section class="view" id="web" style="top:34px;background:#f1f3f4">
  <div class="wbar"><div class="wurl">${ic('lock',13)}<span id="wurl"></span></div><span class="wtab">1</span><span class="wmore">${ic('more',20)}</span></div>
  <div class="wbody" id="wbody"></div>
</section>
`);

const RANK_COLOR={S:"#ff4d6d",A:"#ff9f1c",B:"#a855f7",C:"#3b82f6",D:"#22c55e",E:"#94a3b8"};
const SHIELD='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#e0b34a" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5l8 3v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10v-6z"/><path d="M12 7v9M8.5 11h7" stroke-linecap="round"/></svg>';
function renderWeb(){
  const D=DUNGEON_SITE, open=D.posts.filter(p=>p.status!=="마감").length;
  $("wurl").textContent=D.url;
  $("wbody").innerHTML=`<div class="site">
    <div class="sh1">${SHIELD}<b>${esc(D.name)}</b><span class="sm">${ic('menu',22)}</span></div>
    <div class="hero"><div class="hs">${esc(D.tagline)}</div><div class="hn">현재 모집중 <b>${open}</b>건</div></div>
    <div class="wch">${D.categories.map((c,i)=>`<span class="${i?'':'on'}">${esc(c)}</span>`).join("")}</div>
    <div class="wlist">${D.posts.map(p=>`<div class="wp">
      <div class="rk" style="background:${RANK_COLOR[p.rank]||'#64748b'}">${esc(p.rank)}</div>
      <div class="wm"><div class="wt">${esc(p.title)}</div>
        <div class="wtg">${(p.roles||[]).map(r=>`<i>${esc(r)}</i>`).join("")}<i class="pt">${esc(p.party)}</i></div>
        <div class="wi">${esc(p.author)} · ${esc(p.time)} · 조회 ${p.views} · 댓글 ${p.replies}</div></div>
      <span class="st ${p.status==='마감'?'off':''}">${esc(p.status||'모집중')}</span></div>`).join("")}</div>
    <div class="wfoot">${esc(D.footer)}</div></div>`;
}

BACK.web = "home";
ON_OPEN.web = renderWeb;
