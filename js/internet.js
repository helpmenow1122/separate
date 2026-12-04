/* 인터넷-던전 위드 */
addViews(`
<section class="view" id="web" style="top:34px;background:#f1f3f4">
  <div class="wbar"><div class="wurl">${ic('lock',13)}<span id="wurl"></span></div><span class="wtab">1</span><span class="wmore">${ic('more',20)}</span></div>
  <div class="wbody" id="wbody"></div>
</section>
`);

const CAFE_DEFAULT = {
  url:         "-",        
  logoMark:    "N",                               
  serviceName: "cafe",                        
  searchPlaceholder: "카페글 검색",
  links:       ["카페홈", "내소식", "-"],  
  bannerSub:   "-",
  bannerTitle: "-",
  nav:         ["카페글", "인기글", "공지", "채팅"], 
  navActive:   0,                                 
  welcomeTitle:"처음 오셨나요?",
  welcomeText: "-.-",
  shortcutTitle: "팀 모집 바로가기",
  shortcuts: [ { name:"팀원 구하기", count:86 }, { name:"팀 찾는 헌터", count:34 }, { name:"-", count:17 } ],
  boardTitle:  "전체글보기",
  boardSub:    "새로운 글을 확인해 보세요.",
  notices: [                                   
    { label:"필독", title:"팀 모집글 작성 양식 및 인증 규정 안내", author:"운영진" },
    { label:"-", title:"-", author:"-" }
  ],
  posts: [
    { category:"팀원 모집", title:"-", author:"-", comments:6, isNew:true, urgent:true },
    { category:"팀원 모집", title:"-", author:"-", comments:11, isNew:true },
    { category:"팀 합류 희망", title:"-", author:"-", comments:4 },
    { category:"공략 후기", title:"-", author:"-", comments:18 },
    { category:"팀원 모집", title:"-", author:"-", comments:23, urgent:true },
    { category:"장비·스킬 정보", title:"-", author:"-", comments:9 },
    { category:"자유게시판", title:"-", author:"-", comments:15 },
    { category:"팀원 모집", title:"", author:"-", comments:7 },
    { category:"공략 후기", title:"", author:"-", comments:31 },
    { category:"팀 합류 희망", title:"", author:"-", comments:3 }
  ],
  footerName:  "-",
  footerLinks: ["카페 이용약관", "게시중단 요청"],
  footerText:  "-"
};

function renderWeb(){
  const C=Object.assign({},CAFE_DEFAULT,(typeof DUNGEON_CAFE!=="undefined"&&DUNGEON_CAFE)||{});
  $("wurl").textContent=C.url;
  const notices=(C.notices||[]).map(n=>`<div class="post-row notice-row"><div class="post-title"><span class="notice-label">${esc(n.label)}</span><a>${esc(n.title)}</a></div><span class="post-author admin">${esc(n.author||"운영진")}</span></div>`).join("");
  const posts=(C.posts||[]).map(p=>`<div class="post-row"><div class="post-title"><span class="category-label${p.urgent?' hot':''}">${esc(p.category)}</span><a>${esc(p.title)}</a>${p.comments?`<span class="comment-count">[${p.comments}]</span>`:''}${(p.isNew||p.new)?'<span class="new-label">N</span>':''}</div><span class="post-author">${esc(p.author)}</span></div>`).join("");
  const links=C.links||[];
  $("wbody").innerHTML=`<div class="cafe">
    <header class="service-header"><div class="service-inner">
      <a class="service-logo"><span data-mark="${esc(C.logoMark)}">${esc(C.serviceName)}</span></a>
      <div class="service-links">${links.map((l,i)=>`<a class="${i?'sep':''}">${esc(l)}</a>`).join("")}</div>
      <div class="service-search"><input placeholder="${esc(C.searchPlaceholder)}"><button>검색</button></div>
    </div></header>
    <div class="page-width">
      <section class="cafe-banner"><div><p>${esc(C.bannerSub)}</p><h1>${esc(C.bannerTitle)}</h1></div></section>
      <nav class="cafe-nav">${(C.nav||[]).map((n,i)=>`<a class="${i===(C.navActive|0)?'active':''}">${esc(n)}</a>`).join("")}</nav>
      <main class="board">
        <section class="welcome-box"><div><strong>${esc(C.welcomeTitle)}</strong><p>${esc(C.welcomeText)}</p></div></section>
        <section class="quick-panels">
          <div><h2>${esc(C.shortcutTitle)}</h2><ul class="shortcut-list">${(C.shortcuts||[]).map(s=>`<li><a>${esc(s.name)}</a><span>${esc(s.count)}</span></li>`).join("")}</ul></div>
        </section>
        <section class="board-section">
          <div class="board-heading"><div><h2>${esc(C.boardTitle)}</h2><span>${esc(C.boardSub)}</span></div>
            <div class="view-options"><button class="active">목록형</button><button>요약형</button></div></div>
          <div class="post-table">${notices}${posts}</div>
          <div class="board-actions"><button class="list-button">전체목록</button><button class="new-post-button">글쓰기</button></div>
          <div class="pagination"><button class="active">1</button><button>2</button><button>3</button><button>4</button><button>5</button><button>다음</button></div>
          <div class="board-search"><select><option>제목</option><option>작성자</option><option>제목+내용</option></select><input><button>검색</button></div>
        </section>
      </main>
      <footer><div><strong>${esc(C.footerName)}</strong>${(C.footerLinks||[]).map(l=>`<a>${esc(l)}</a>`).join("")}</div><p>${esc(C.footerText)}</p></footer>
    </div>
  </div>`;
}

BACK.web = "home";
ON_OPEN.web = renderWeb;
