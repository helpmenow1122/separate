/* 인터넷 앱: 피그마로 만든 카페 사이트 "던전 앞 대기실" (보기만 가능, 누르기는 막음).
   내용은 config.js의 DUNGEON_CAFE에서 바꿉니다. (빠진 항목은 아래 기본값을 씁니다) */
addViews(`
<section class="view" id="web" style="top:34px;background:#f1f3f4">
  <div class="wbar"><div class="wurl">${ic('lock',13)}<span id="wurl"></span></div><span class="wtab">1</span><span class="wmore">${ic('more',20)}</span></div>
  <div class="wbody" id="wbody"></div>
</section>
`);

const CAFE_DEFAULT = {
  url:         "cafe.dungeon-wait.kr",            // 주소창에 보이는 주소
  logoMark:    "N",                                // 로고 네모 안의 글자
  serviceName: "cafe",                             // 로고 글자
  searchPlaceholder: "카페글 검색",
  links:       ["카페홈", "내소식", "ㅎㅇㅎㅎ"],    // 오른쪽 위 링크 (마지막이 내 아이디)
  bannerSub:   "헌터들아 모여라!",
  bannerTitle: "던전 앞 대기실",
  nav:         ["카페글", "인기글", "공지", "채팅"], // 초록색 메뉴 줄
  navActive:   0,                                  // 선택된 메뉴 번호 (0=첫 번째, 1=두 번째 ...)
  welcomeTitle:"처음 오셨나요?",
  welcomeText: "헌터 등록증 인증 후 모집글 작성이 가능합니다. 실명이나 개인 연락처는 댓글에 남기지 마세요.",
  hotTitle:    "지금 많이 보는 글",
  hot: [
    "C급 군집형 3인 진입은 하지 마세요",
    "영종도 A급 장기팟 인원 충원",
    "승인 문자 늦게 오는 분?"
  ],
  shortcutTitle: "팀 모집 바로가기",
  shortcuts: [ { name:"팀원 구하기", count:86 }, { name:"팀 찾는 헌터", count:34 }, { name:"장기 고정팀 게시판", count:17 } ],
  boardTitle:  "전체글보기",
  boardSub:    "새로운 글을 확인해 보세요.",
  notices: [                                       // 공지 (목록 맨 위)
    { label:"필독", title:"팀 모집글 작성 양식 및 인증 규정 안내", author:"운영진" },
    { label:"공지", title:"미등록 균열 좌표 공유 금지 안내", author:"운영진" }
  ],
  posts: [
    { category:"팀원 모집", title:"[서울 E급] 오늘 22시 합정역, 방어계 한 분 구합니다", author:"고구마순", comments:6, isNew:true, urgent:true },
    { category:"팀원 모집", title:"판교 공동구 C급 / 내일 아침 8시 / 경험자 우대", author:"성남까치", comments:11, isNew:true },
    { category:"팀 합류 희망", title:"B급 방어계입니다. 이번 주말 수도권 일정 구해요", author:"구급상자", comments:4 },
    { category:"공략 후기", title:"어제 신림 배수로 다녀온 후기 (점액형 주의사항)", author:"남부순환로", comments:18 },
    { category:"팀원 모집", title:"영종도 A급 장기팟 인원 충원합니다. 본문 꼭 읽어주세요", author:"새벽네시반", comments:23, urgent:true },
    { category:"장비·스킬 정보", title:"저시야 던전 갈 때 헤드램프 이 모델 괜찮나요?", author:"초보창잡이", comments:9 },
    { category:"자유게시판", title:"진입 승인 문자 원래 이렇게 늦게 오나요", author:"김포사는헌터", comments:15 },
    { category:"팀원 모집", title:"토요일 수원 D급 초행팟 같이 가실 분 (현재 3/5)", author:"수원불주먹", comments:7 },
    { category:"공략 후기", title:"C급 군집형 2인 진입은 하지 마세요", author:"퇴근후한판", comments:31 },
    { category:"팀 합류 희망", title:"인천 쪽 고정팀 찾습니다 / C급 / 공격계", author:"파도소리", comments:3 }
  ],
  footerName:  "던전 앞 대기실",
  footerLinks: ["카페 이용약관", "게시중단 요청"],
  footerText:  "카페 내 공략 모집은 회원 간 정보 교환이며, 실제 진입 허가는 헌터 협회에서 확인하세요."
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
          ${(C.hot&&C.hot.length)?`<div><h2>${esc(C.hotTitle)}</h2><ol>${C.hot.map((t,i)=>`<li><span>${i+1}</span><a>${esc(t)}</a></li>`).join("")}</ol></div>`:''}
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
