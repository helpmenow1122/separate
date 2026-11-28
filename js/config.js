/* =====================================================
   ★ 이벤트 운영자 설정 영역 (여기만 수정하세요) ★
   ===================================================== */
const ME = { name: "나" };          // 헌톡에서 보이는 내 이름

// 외부 링크 (홈 화면의 유튜브/리디북스 앱을 누르면 이동)
const LINKS = {
  ridi: "https://ridibooks.com/books/2065016312?_rdt_sid=linked_contents&_rdt_idx=0"
};

// ===== 에브리타임 설정 =====
const SCHOOL = "S대학교";                                   // 홈 상단에 표시되는 학교 이름
const COMM_ICON_IMG = "";                                        // 실제 에브리타임 아이콘 파일 경로(예: "images/everytime.png"). 비우면 직접 그린 아이콘
const LECTURES = [                                               // 최근 강의평
  { course:"미적분과 벡터해석 기초 :", stars:2, text:"시험이 어렵고 과제가 많아요. 그래도 설명은 꼼꼼하세요." },
  { course:"웹프로그래밍기초 :", stars:4, text:"실습 위주라 따라가기 쉽고 재미있어요." },
  { course:"식품공학개론 :", stars:4, text:"출석 체크 철저하고 시험은 평이한 편입니다." }
];
const NEWS = ["2학기 기말고사 시간표 안내","도서관 겨울방학 운영시간 변경","학생식당 메뉴 개편 안내"];   // 교내 소식

// 게시판 목록: 이 순서대로 화면에 표시됩니다. (id는 SEED_POSTS의 board 값과 일치해야 함)
// off:true 인 게시판은 목록에는 보이지만 눌러도 열리지 않습니다.
const BOARDS = [
  { id:"review", name:"후기" },
  { id:"free",   name:"자유게시판" },
  { id:"info",   name:"정보게시판", off:true },
  { id:"fresh",  name:"새내기게시판", off:true },
  { id:"qna",    name:"질문게시판" },
  { id:"secret", name:"비밀게시판" },
  { id:"grad",   name:"졸업생게시판" },
  { id:"h-rps",  name:"헌페스게시판" }
];

// 커뮤니티 초기 게시글 (nick을 "S123"처럼 지정, likes는 초기 좋아요 수)
const SEED_POSTS = [
  { id:"p1", board:"free", nick:"S159", title:"뻘하게 궁금한거", text:"동물행동학과에 반려동물 데려오는 강의도 있던데 한유진은 피스 데려오는거임?", likes:3, time:"9분 전",
    comments:[
      { id:"c1", nick:"S511", text:"너 N이지", likes:10, time:"8분 전"},
      { id:"c2", nick:"S008", text:"어지간히 공부하기 싫은 듯", likes:11, time:"8분 전"}
    ]},
  { id:"p2", board:"free", nick:"S731", title:"점심 추천 부탁해요", text:"오늘 점심 뭐 먹을지 추천 좀요", likes:3, time:"1시간 전", comments:[] },
  { id:"p3", board:"qna", nick:"S204", text:"수강신청 정정기간 언제까지인가요?", likes:1, time:"2시간 전", comments:[] },
  { id:"p4", board:"grad", nick:"S655", text:"졸업하고 나서 제일 후회되는 것 하나만 말해줄게요", likes:9, time:"어제", comments:[] },
  { id:"p5", board:"review", nick:"S318", text:"지난 행사 후기 남깁니다. 생각보다 재밌었어요!\n\n1. 분위기가 좋았어요\n2. 진행이 매끄러웠어요\n3. 다음에도 꼭 참여하고 싶어요\n4. 다만 장소가 조금 좁았어요\n5. 그래도 만족합니다", likes:4, time:"어제", comments:[] },
  { id:"p6", board:"secret", nick:"S077", text:"여기는 비밀게시판입니다. 아무 말이나 편하게 남겨보세요.", likes:21, time:"2시간 전", comments:[] },
  { id:"p7", board:"free", nick:"S-", title:"뻘하게 궁금한거", text:"-", likes:3, time:"10분 전",
    comments:[
      { id:"c111", nick:"S-", text:"-", likes:5, time:"8분 전",
        replies:[{ id:"r1", nick:"S-", text:"헐 그거 맞아요. 자세히 좀 알려주세요", likes:2, time:"10분 전" }] }  //대댓글 예시
    ]}
];

// 헌톡 친구 + 채팅방 (from:"them"=상대, "me"=나)
const CHATS = [
  { id:"k1", name:"김헌터", status:"조용히 해, 들키면 안 돼.", unread:2,
    msgs:[
      { from:"them", text:"여기서 얘기하는 건 위험해.", time:"오후 3:12" },
      { from:"them", text:"조용히 해, 들키면 안 돼.", time:"오후 3:13" }
    ]},
  { id:"k2", name:"엄마", status:"밥은 먹었니?", unread:0,
    msgs:[ { from:"them", text:"밥은 먹었니?", time:"오전 11:02" } ]},
  { id:"k3", name:"단톡방 (5)", status:"내일 몇 시에 모여?", unread:5,
    msgs:[ { from:"them", who:"이도윤", text:"내일 몇 시에 모여?", time:"오후 1:40" } ]}
];

// 유튜브 영상 목록
//  img: 썸네일 사진 경로(예: "images/t1.jpg"), 비우면 bg+emoji로 표시
//  video: 재생할 영상 파일 경로(예: "videos/a.mp4"), 비우면 재생 불가 안내만 표시
const YOUTUBE = [
  { id:"y1", title:"[단독] 그날 밤 무슨 일이 있었나", channel:"헌터TV", bg:"linear-gradient(135deg,#667eea,#764ba2)", img:"", video:"",
    duration:"12:34", views:"조회수 12만회", time:"3일 전", likes:1200, desc:"영상 설명을 여기에 적으세요." },
  { id:"y2", title:"편의점 신상 라면 10종 먹어봤습니다", channel:"먹방러", bg:"linear-gradient(135deg,#f6d365,#fda085)", img:"", video:"",
    duration:"8:21", views:"조회수 3.4만회", time:"1주 전", likes:540, desc:"오늘은 편의점 신상 라면을 먹어봅니다." },
  { id:"y3", title:"밤에 듣기 좋은 로파이 플레이리스트", channel:"Lofi Night", bg:"linear-gradient(135deg,#0f2027,#2c5364)", img:"", video:"",
    duration:"1:02:10", views:"조회수 88만회", time:"1개월 전", likes:9800, desc:"공부할 때, 쉴 때 듣기 좋은 음악." }
];

// 인스타그램 게시물: img에 사진 경로(예: "images/a.jpg")를 넣으면 사진이 표시되고, 비우면 bg+emoji로 표시됨
const INSTA = [
  { id:"i1", user:"hunter_official", bg:"linear-gradient(135deg,#232526,#414345)", img:"",
    caption:"오늘 밤, 여기서 만나자 #비밀", likes:128, time:"3시간 전", comments:[{user:"minji_0", text:"어디예요?"}] },
  { id:"i2", user:"doyun_lee", bg:"linear-gradient(135deg,#f6d365,#fda085)", img:"",
    caption:"점심은 역시 라면", likes:42, time:"어제", comments:[] }
];

// 갤러리 사진 (img를 비우면 bg+emoji로 표시됨)
const GALLERY = [
  { id:"g1", bg:"#cfd8dc", img:"", title:"IMG_0231", date:"11월 24일" },
  { id:"g2", bg:"#ffe0b2", img:"", title:"IMG_0232", date:"11월 24일" },
  { id:"g3", bg:"#9fa8da", img:"", title:"IMG_0233", date:"11월 23일" },
  { id:"g4", bg:"#c8e6c9", img:"", title:"IMG_0234", date:"11월 22일" }
];

// 메시지(문자) 앱 대화 (헌톡과 별개)
const SMS = [
  { id:"s1", name:"010-1234-5678", msgs:[{ from:"them", text:"[Web발신] 인증번호는 482913 입니다.", time:"오후 2:10" }] },
  { id:"s2", name:"택배", msgs:[{ from:"them", text:"고객님의 상품이 배송 완료되었습니다.", time:"오전 9:30" }] }
];
/* ===================================================== */
