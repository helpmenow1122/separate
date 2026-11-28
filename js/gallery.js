/* 갤러리 */
addViews(`
<!-- 갤러리 -->
<section class="view" id="gallery" style="top:34px;background:#fff">
  <div class="hdr"><span>갤러리</span><button onclick="toast('검색은 사용할 수 없습니다')">${ic('search',22)}</button></div>
  <div class="body"><div class="grid3" id="gbody"></div></div>
</section>
<section class="view" id="galview" style="top:34px;background:#000;color:#fff">
  <div class="hdr" style="background:#000;color:#fff;border:0"><button onclick="show('gallery')" style="color:#fff">${ic('back',22)}</button><span id="gvt" style="font-size:15px"></span><span style="width:24px"></span></div>
  <div class="body" id="gvbody" style="display:flex;align-items:center"></div>
</section>
`);

/* ---- 갤러리 ---- */
function renderGallery(){ $("gbody").innerHTML=GALLERY.map(g=>`<div class="pic" style="${pic(g)}" onclick="openPhoto('${g.id}')"></div>`).join(""); }
function openPhoto(id){
  const g=GALLERY.find(x=>x.id===id); $("gvt").textContent=g.title+" · "+g.date;
  $("gvbody").innerHTML=`<div class="pic" style="${pic(g)};font-size:140px"></div>`; show("galview");
}


/* ---- 화면 등록 ---- */
Object.assign(BACK,{ gallery:"home", galview:"gallery" });
VIEW_STYLE.galview = { status:"#000", light:true, navDark:true };
ON_OPEN.gallery = renderGallery;
