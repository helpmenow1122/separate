/* 홈 화면: 좌우 스와이프로 페이지 넘기기 + 페이지 표시 점 */
(function(){
  const track=$("pages"), N=3, MAIN=1;        // 페이지 3장, 가운데(1)가 메인 홈
  let page=MAIN, startX=null, dx=0, moved=false;
  const HOME_ICO=on=>`<svg width="12" height="12" viewBox="0 0 24 24" fill="${on?'#222':'#9a9a9a'}"><path d="M12 3l9 8v10h-6v-6H9v6H3V11z"/></svg>`;

  function render(animate){
    track.style.transition = animate ? "transform .28s ease" : "none";
    track.style.transform = `translateX(calc(${-page*100/N}% + ${dx}px))`;
    $("dots").innerHTML = [...Array(N).keys()].map(i=> i===MAIN ? HOME_ICO(i===page) : `<i class="${i===page?'on':''}"></i>`).join("");
  }
  function setPage(p,animate){ page=Math.max(0,Math.min(N-1,p)); dx=0; render(animate); }

  track.addEventListener("pointerdown",e=>{ startX=e.clientX; dx=0; moved=false; });
  window.addEventListener("pointermove",e=>{
    if(startX===null) return;
    dx=e.clientX-startX;
    if(Math.abs(dx)>8) moved=true;
    if((page===0&&dx>0)||(page===N-1&&dx<0)) dx*=0.3;      // 맨 끝에서는 저항감
    render(false);
  });
  function end(){
    if(startX===null) return;
    const w=track.parentElement.clientWidth||360;
    if(dx<-w*0.18 && page<N-1) page++; else if(dx>w*0.18 && page>0) page--;
    startX=null; dx=0; render(true);
  }
  window.addEventListener("pointerup",end);
  window.addEventListener("pointercancel",end);
  // 드래그한 뒤에는 아이콘이 눌리지 않게 막기
  track.addEventListener("click",e=>{ if(moved){ e.stopPropagation(); e.preventDefault(); moved=false; } },true);

  // 홈 버튼을 누르면 메인 홈 페이지로
  const _goHome=goHome;
  goHome=function(){ _goHome(); setPage(MAIN,true); };

  render(false);
})();
