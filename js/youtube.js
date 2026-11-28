/* 유튜브: 영상 목록, 재생 화면 */
addViews(`
<!-- 유튜브 -->
<section class="view" id="yt" style="top:34px;background:#fff">
  <div class="hdr"><span class="ytlogo"><i>${ic('play',10,true)}</i>YouTube</span><button onclick="toast('검색은 사용할 수 없습니다')">${ic('search',22)}</button></div>
  <div class="chips"><span>전체</span><span>음악</span><span>게임</span><span>실시간</span><span>뉴스</span><span>최근 업로드</span></div>
  <div class="body" id="ytbody"></div>
  <div class="tabs"><div class="on" onclick="toast('홈')"><span>${ic('home',22)}</span>홈</div><div onclick="toast('Shorts는 사용할 수 없습니다')"><span>${ic('shorts',22)}</span>Shorts</div><div onclick="toast('업로드는 사용할 수 없습니다')"><span>${ic('plusc',22)}</span>만들기</div><div onclick="toast('구독 목록이 비어 있습니다')"><span>${ic('subs',22)}</span>구독</div><div onclick="toast('보관함이 비어 있습니다')"><span>${ic('lib',22)}</span>보관함</div></div>
</section>
<section class="view" id="ytw" style="top:34px;background:#fff">
  <div onclick="goBack()" style="height:36px;flex:none;padding:0 14px;display:flex;align-items:center;font-size:20px;cursor:pointer">${ic('down',22)}</div>
  <div id="ytplayer" style="flex:none"></div>
  <div class="body" id="ytwbody"></div>
</section>
`);

/* ---- 유튜브 ---- */
function renderYt(){
  $("ytbody").innerHTML=YOUTUBE.map(v=>`<div class="yv" onclick="openVideo('${v.id}')">
    <div class="thumb" style="${pic(v)}"><span class="dur">${esc(v.duration)}</span></div>
    <div class="yi"><div class="av" style="background:#c3c8d0;color:#fff;display:flex;align-items:center;justify-content:center;flex:none">${AV}</div>
    <div><div class="tt">${esc(v.title)}</div><div class="sub">${esc(v.channel)} · ${esc(v.views)} · ${esc(v.time)}</div></div></div></div>`).join("");
}
let curVid=null;
function openVideo(id){
  curVid=YOUTUBE.find(x=>x.id===id);
  $("ytplayer").innerHTML=curVid.video
    ? `<video src="${curVid.video}" controls autoplay playsinline style="width:100%;aspect-ratio:16/9;background:#000;display:block"></video>`
    : `<div class="thumb" style="${pic(curVid)}"><div class="play" onclick="toast('동영상을 재생할 수 없습니다')">${ic('play',24,true)}</div></div>`;
  show("ytw"); renderYtw();
}
function renderYtw(){
  const v=curVid, on=S.liked[v.id], sub=S.liked["sub:"+v.channel];
  $("ytwbody").innerHTML=`<div class="ywt">${esc(v.title)}</div><div class="ywm">${esc(v.views)} · ${esc(v.time)}</div>
   <div class="ych"><div class="av" style="width:36px;height:36px;border-radius:50%;font-size:18px">${AV}</div><b>${esc(v.channel)}</b>
   <button class="sbtn ${sub?'on':''}" onclick="ytSub()">${sub?'구독중':'구독'}</button></div>
   <div style="padding:0 14px 8px"><button class="lk ${on?'on':''}" style="font-size:15px;background:#f2f2f2;border-radius:18px;padding:8px 14px" onclick="ytLike()">${ic('thumb',18,on)} ${v.likes+(on?1:0)}</button></div>
   <div class="ywd">${esc(v.desc)}</div>`;
}
function ytLike(){ const k=curVid.id; if(S.liked[k]) delete S.liked[k]; else S.liked[k]=1; save(); renderYtw(); }
function ytSub(){ const k="sub:"+curVid.channel; if(S.liked[k]) delete S.liked[k]; else S.liked[k]=1; save(); renderYtw(); }


/* ---- 화면 등록 ---- */
Object.assign(BACK,{ yt:"home", ytw:"yt" });
ON_OPEN.yt = renderYt;
ON_HIDE.ytw = ()=>{ $("ytplayer").innerHTML=""; };   // 재생 화면을 떠나면 영상 정지
