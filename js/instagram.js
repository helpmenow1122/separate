/* 인스타그램 */
addViews(`
<!-- 인스타그램 -->
<section class="view" id="insta" style="top:34px;background:#fff">
  <div class="hdr"><span class="igh">Instagram</span><button onclick="toast('DM은 사용할 수 없습니다')">${ic('send',22)}</button></div>
  <div class="body" id="igbody"></div>
</section>
`);

/* ---- 인스타그램 ---- */
function renderInsta(){
  let h='<div class="stories">'+INSTA.map(p=>`<div class="story"><div class="rg"><div>${AV}</div></div>${esc(p.user.slice(0,9))}</div>`).join("")+'</div>';
  h+=INSTA.map(p=>{ const on=S.liked[p.id]; return `<div class="igp">
    <div class="top"><div class="av" style="width:32px;height:32px;border-radius:50%;font-size:16px">${AV}</div>${esc(p.user)}</div>
    <div class="pic" style="${pic(p)}"></div>
    <div class="acts"><button class="lk ${on?'on':''}" style="font-size:22px" onclick="igLike('${p.id}')">${ic('heart',22,on)}</button> <span style="font-weight:600;font-size:13px">좋아요 ${fmtCount(p.likes+(on?1:0))}개</span></div>
    <div class="cap"><b>${esc(p.user)}</b> ${esc(p.caption)}${p.comments.map(c=>`<div style="color:#555"><b>${esc(c.user)}</b> ${esc(c.text)}</div>`).join("")}<div class="time" style="margin:4px 0 0">${esc(p.time)}</div></div></div>`; }).join("");
  $("igbody").innerHTML=h;
}
function igLike(id){ if(S.liked[id]) delete S.liked[id]; else S.liked[id]=1; save(); const b=$("igbody"),y=b.scrollTop; renderInsta(); b.scrollTop=y; }


/* ---- 화면 등록 ---- */
BACK.insta = "home";
ON_OPEN.insta = renderInsta;
