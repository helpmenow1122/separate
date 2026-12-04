// 리디북스 외부링크
const LINKS = {
  ridi: "https://ridibooks.com/books/2065016312"
};


// ===== 에브리타임 설정 =====
const SCHOOL = "S대학교";
const COMM_ICON_IMG = "images/every.png";
const LECTURES = [
  { course:"빅데이터의 이해 : 김서윤", stars:1, text:"이 교수님 강의는 듣지 마세요..." },
  { course:"독일어 기초 : 오민재", stars:4, text:"재밌어요. 학생들 수준에 맞게 잘 가르쳐 주십니다." },
  { course:"교육학개론 : 박지우", stars:3, text:"출첵 철저하십니다. 출튀 절대 못해요 시험 대신 레포트 제출하는거라 미리 해두면 시험..." }];
const NEWS = ["2학기 셔틀버스 시간표 안내","도서관 운영시간 변경","공학관 공사 안내"];   // 교내 소식

// 게시판 목록 (off:true 안 열리는 게시판) 
const BOARDS = [
  { id:"review", name:"♥후기♥" },
  { id:"free",   name:"자유게시판" },
  { id:"info",   name:"정보게시판", off:true },
  { id:"fresh",  name:"새내기게시판", off:true },
  { id:"qna",    name:"질문게시판" },
  { id:"secret", name:"비밀게시판" },
  { id:"grad",   name:"졸업생게시판" },
  { id:"h-rps",  name:"헌페스게시판", off:true }
];

// 초기 게시글
const SEED_POSTS = [
  { id:"p1", board:"review", nick:"례다", text:"안녕하세요.\n원래 이런 건 회지에 적어야 하는데 몽가 부끄러워서 여기다 적어봅니다.\n유진이 대학가는게 너무 보고싶었는데 작가님이 언급만 하고 가신 바람에 저만 홀로 남겨졌지 뭡니까? 그래서 써버렸어요.\n팬미팅은 제 이뤄질 수 없는 사심이었고요.......\n아무튼 글 읽어주시고 이 페이지에 방문해주셔서 감사합니다!\n♡우리 평생 스급해요♡\n\n현재 자유·질문·비밀·졸업생게시판이 활성화 되어있습니다.\n\n당연한거지만 S대학교는 동이니셜(?)대학들과 관련 없음을 밝힙니다! 이름들도 가명입니다.\n모든 글은 제가 썼고, 사진도 제가 찍은 실제 사진입니다.", likes:0, time:"12월 5일", comments:[] },
//자유게시판
  { id:"p14", board:"free", nick:"S222", title:"저번에 한윶 팬밑 다녀온 사람들아 이번에 새로 뜬 도담 굿즈 그때 미리 받은거 맞음?", text:"ㅈㄱㄴ", likes:2, time:"5월 29일",
    comments:[
      { id:"c140", nick:"S596", text:"ㅇㅇ", likes:0, time:"5월 29일"},
      { id:"c141", nick:"S415", text:"맞음 근데 받은 것들 중에 공지에 포함 안 된거 몇개 더 있는데 얘는 나중에 공개될 건가봄?", likes:0, time:"5월 29일",
          replies:[{id:"r142", nick:"084", text:"울 언니가 도담에서 일해서 물어봤는데 다른건 팬미팅 기념 굿즈로 따로 만든거라고 안 판대", likes:11, time:"5월 29일",
                      replies:[{id:"r143", nick:"S415", text:"헐", likes:0, time:"5월 29일"},
                               {id:"r144", nick:"S377", text:"???????????????????????", likes:0, time:"5월 29일"},
                               {id:"r145", nick:"S940", text:"에바 이건아니죠", likes:0, time:"5월 29일"},
                               {id:"r146", nick:"S405", text:"20개 한정판 실화냐", likes:0, time:"5월 29일"},
                               {id:"r147", nick:"S941", text:"무덤까지 갖고 간다 한소장님 사랑해요", likes:3, time:"5월 29일"},
                               {id:"r148", nick:"S314", text:"뭐 줬는데? 구경이나 해보자", likes:0, time:"5월 29일"}]}]},
      { id:"c148", nick:"S320", text:"맞아~ 6월 여름휴가버전", likes:0, time:"5월 29일"}]},
  { id:"p12", board:"free", nick:"S931", title:"아니 ㅅㅂ 나 한소장 과팅 깜카 갔었던 팬인데", text:"저사람 세성길짱이었다고? 구라치지마", likes:83, time:"5월 7일",
    comments:[
      { id:"c120", nick:"S893", text:"너네도 몰랐던거였음?", likes:0, time:"5월 7일",
          replies:[{id:"r120", nick:"S931", text:"당연하지 알면 같이 앉아서 히히덕 안 거렸음 미친인간이 왜 여기에", likes:27, time:"5월 7일",
                    replies:[{id:"r123", nick:"S131", text:"ㅅㅎㅈ ㅎㅇㅈ ㅈㄴ 좋아하잔음", likes:13, time:"5월 7일"}]}]},
      { id:"c121", nick:"S260", text:"액자식 구성의 깜짝카메라", likes:1, time:"5월 7일",
          replies:[{id:"r121", nick:"S454", text:"ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ", likes:0, time:"5월 7일"}]},
      { id:"c122", nick:"S129", text:"개부럽다 쇼핑백에 뭐들었어?", likes:0, time:"5월 7일",
          replies:[{id:"r122", nick:"S931", text:"PPL한거랑 도담샵에서 파는 굿즈들 그리고... 더보기", likes:2, time:"5월 7일",
                    replies:[{id:"r124", nick:"S794", text:"뭐야 왜 말을 하다말아 ㅁㅊ 말 못하는 뭔가가잇나봄?", likes:3, time:"5월 7일"},
                             {id:"r125", nick:"S099", text:"헐 설마 새 굿즈?", likes:0, time:"5월 7일"},
                             {id:"r126", nick:"S129", text:"이거면 진짜 ㄱ부럽다", likes:0, time:"5월 7일"}]}]}]},
  { id:"p11", board:"free", nick:"S474", title:"잼컨왔다", text:"https://youtu.be/HpdY2cdljd7a\n한소장님 이상형\n잘 알아들엇습니다.", likes:33, time:"5월 7일",comments:[]},
  { id:"p13", board:"free", nick:"S306", title:"어~ 다들 공부하느라 수고링", text:"\n\n\n\n\n잘가라", likes:22, time:"4월 15일",images:["images/food1.jpg","images/food2.jpg","images/food3.jpg","images/food4.jpg","images/food5.jpg"],
    comments:[
      {id:"r130", nick:"S359", text:"샤갈", likes:0, time:"4월 15일"},
      {id:"r131", nick:"S111", text:"이런거 올릴거면 가게이름도 알려줘야지 기본이 안 되어있네;;;;;", likes:7, time:"4월 15일"},
      {id:"r132", nick:"S900", text:"아 배고파 ㅅㅂ", likes:0, time:"4월 15일"},
      {id:"r133", nick:"S678", text:"맛있는데 혼자 다 갔네", likes:0, time:"4월 15일",
         replies:[{id:"r134", nick:"S306", text:"애인이랑도 가떠염", likes:0, time:"4월 15일",
                    replies:[{id:"r135", nick:"S678", text:"ㅗ안궁금해", likes:10, time:"4월 15일"}]}]},
      {id:"r136", nick:"S794", text:"음식 사진 잘찍는다", likes:0, time:"4월 15일"}
      ]},
  { id:"p10", board:"free", nick:"S159", title:"뻘하게 궁금한거", text:"반려동물학과에 찐으로 반려동물 데려오는 강의도 있던데 그럼 한유진은 피스 데려올 수 있는거임?", likes:3, time:"4월 2일",
    comments:[
      { id:"c100", nick:"S511", text:"너 N이지", likes:10, time:"4월 2일"},
      { id:"c101", nick:"S008", text:"어지간히 공부하기 싫은 듯", likes:11, time:"4월 2일"}]},
//비밀게시판
  { id:"p43", board:"secret", nick:"S124", text:"주식 꼬라지", likes:0, time:"11월 27일",
    comments:[
      {id:"c430", nick:"S242", text:"ㅠㅠ", likes:0, time:"11월 27일"}] },
  { id:"p39", board:"secret", nick:"S716", text:"아씨바 둘이사귄다고? 하 성현젲ㄴ다가졌네욕심쟁이새끼", likes:0, time:"5월 11일",
    comments:[
      {id:"c390", nick:"S555", text:"왤케화남", likes:0, time:"5월 11일",
         replies:[{id:"r391", nick:"S716", text:"71억안줘서", likes:18, time:"5월 11일"}]}] },
  { id:"p34", board:"secret", nick:"S807", text:"마지막에 인터뷰 좀 룽하다.. 한소장님 오래 사세요", likes:3, time:"5월 7일", comments:[] },
  { id:"p38", board:"secret", nick:"S333", text:"파트너에겐 비밀이라고 쉿.ezr", likes:0, time:"5월 7일",
    comments:[
      {id:"c380", nick:"S648", text:"ㅎㅇㅈ 이거 안보긴할것같음ㅋㅋㄲ", likes:0, time:"5월 7일"}] },
  { id:"p33", board:"secret", nick:"S530", text:"미인계 지렷다고 생각했는데 샹 세성길짱ㅋㅋㅋㅋㅋㅋㅋㅋㅋ\n ...그 자리가 내 자리였어야 했어", likes:0, time:"5월 7일",
    comments:[
      {id:"c330", nick:"S480", text:"내말이", likes:0, time:"5월 7일"}] },
  { id:"p32", board:"secret", nick:"S217", text:"야 성현제 미친ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ", likes:0, time:"5월 7일", comments:[] },
  { id:"p31", board:"secret", nick:"S744", text:"뭐임?", likes:0, time:"5월 7일", comments:[] },
  { id:"p44", board:"secret", nick:"S147", text:"그거 가져온 사람 있을 줄 알았는데 미국에서 팔았던 ㅎㅇㅈ 잡지", likes:0, time:"5월 7일",
    comments:[
      {id:"c440", nick:"S222", text:"나 그거 있는데 안 뽑혀서 팬미팅 못감^^ ㅎㅏ", likes:0, time:"5월 7일",
         replies:[{id:"r440", nick:"S150", text:"아이고 랜덤이니까 어쩔 수 없지", likes:0, time:"5월 7일",
                   replies:[{id:"r441", nick:"S222", text:"랜덤 아냐 면접 봤어...", likes:0, time:"5월 7일",
                             replies:[{id:"r442", nick:"S150", text:"?", likes:0, time:"5월 7일"}]}]}]}]},
  { id:"p30", board:"secret", nick:"S735", text:"저요 제발 저요 한소장님싸인받고싶은사람제발저요 하 내가리뺏어가서당연하다는듯이살지마", likes:0, time:"5월 7일",
    comments:[
      {id:"c300", nick:"S818", text:"내가리는 뭔 오타야 내 대가리의 줄임말?", likes:0, time:"5월 7일",
         replies:[{id:"r300", nick:"S052", text:"갑자기 분위기 호러", likes:0, time:"5월 7일"}]}]},
  { id:"p29", board:"secret", nick:"S315", text:"PPL이고 뭐고 저 한정판 피스 인형이랑 피규어 재판해라 ㅈㅂ 플미 조오오온나 심함", likes:11, time:"5월 7일",
    comments:[
      {id:"c290", nick:"S127", text:"굿즈만 보느라 오히려 광고 효과가 반감되는 효과", likes:0, time:"5월 7일",
         replies:[{id:"r290", nick:"S511", text:"도담 마케팅팀의 큰 그림", likes:0, time:"5월 7일"},
                   {id:"r291", nick:"S010", text:"이정도면 굿즈 홍보다 ㅅㅂ 방송 나오고 값 더 올라갔잖아;", likes:0, time:"5월 7일"}]},
      {id:"c291", nick:"S011", text:"조카랑 같이 보다가 생일선물로 갖고싶대서 식은땀흘림", likes:0, time:"5월 7일"},
      {id:"c292", nick:"S525", text:"난 잇다^^", likes:2, time:"5월 7일",
         replies:[{id:"r292", nick:"S315", text:"문 열고 자라.", likes:6, time:"5월 7일"}]}]},
  { id:"p28", board:"secret", nick:"S629", text:"PPL이 샐러드 밀키트ㅋㅋㅋㅋ 동생들이 건강걱정해서 그런가", likes:0, time:"5월 7일",
    comments:[
      {id:"c280", nick:"S926", text:"디저트 초콜릿도 ㅈㄴ 고급임", likes:0, time:"5월 7일"}] },
  { id:"p27", board:"secret", nick:"S111", text:"ㄹㅈㄷ 짤 탄생", likes:27, time:"5월 7일", comments:[] },
  { id:"p26", board:"secret", nick:"S158", text:"팬들 옷 차려입고 온거 봐라ㅋㅋㅋㅋㅋㅋㅋㅋ", likes:0, time:"5월 7일", comments:[] },
  { id:"p25", board:"secret", nick:"S074", text:"아니 저런건 신청을 어디서 받은거임? 나도 갈래ㅁㅊ 왜 나빼고하는데", likes:1, time:"5월 7일",
    comments:[
      {id:"c250", nick:"S765", text:"도담 소장 팬은 팬사이트에서 따로 모집한 듯", likes:0, time:"5월 7일"},
      {id:"c251", nick:"S756", text:"한유진 보고싶으면 교육학과 강의 청강해", likes:0, time:"5월 7일",
         replies:[{id:"r250", nick:"S163", text:"교수님이 한유진이 수강하는 시간대는 안받는댔음", likes:0, time:"5월 7일",
                   replies:[{id:"r251", nick:"S970", text:"다른 헌터들도 잘만 다니는데 프급 대우 지리네;", likes:0, time:"5월 7일",
                             replies:[{id:"r252", nick:"S074", text:"니새끼가 지금 방구석에 누워 이딴 댓글다는거 그거 다 한유진이 이 세상을 구해줘서 할 수 있는거라고", likes:10, time:"5월 7일"},
                                      {id:"r253", nick:"S581", text:"너 뭐 어디 동결건조 됐다 왓냐??", likes:0, time:"5월 7일"}]}]},
                  {id:"r254", nick:"S492", text:"그정도 수준은 걍 스토커잔슴 학교 조용히 다니게 냅둬라", likes:3, time:"5월 7일"}]}
   ] },
  { id:"p24", board:"secret", nick:"S937", text:"ㅎㅇㅈ과팅이 뭔말이냐이게", likes:0, time:"5월 7일", comments:[] },
  { id:"p23", board:"secret", nick:"S765", text:"왜 벌써 덥냐;;;", likes:1, time:"5월 7일", comments:[] },
  { id:"p36", board:"secret", nick:"S777", text:"내 최적화 각성 스킬은 몰까", likes:0, time:"4월 24일",
    comments:[
      {id:"c360", nick:"S666", text:"보나마나 별볼일 없을 듯ㅋ", likes:0, time:"4월 24일",
          replies:[{id:"r361", nick:"S777", text:"왜 갑자기 시비질", likes:0, time:"4월 24일"},
                   {id:"r362", nick:"S549", text:"[방구석 키보드 찌질이' 칭호를 획득하셨습니다.]", likes:4, time:"4월 24일",
                      replies:[{id:"r363", nick:"S971", text:"ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ", likes:0, time:"4월 24일"}]},
                   {id:"r364", nick:"S666", text:"ㅎ", likes:0, time:"4월 24일"}]}]},
  { id:"p22", board:"secret", nick:"S055", text:"포케 포장하러 갔는데 여기 골목에 사람 왤케 많아 카메라도 있네", likes:0, time:"4월 23일",
    comments:[
      {id:"c220", nick:"S139", text:"연예인 오나?", likes:0, time:"4월 23일",
          replies:[{id:"r220", nick:"S444", text:"광고 촬영인가", likes:0, time:"4월 23일"}]}]},
  { id:"p21", board:"secret", nick:"S274", text:"예림이 생일파티 개쩔었네 이 가짜 이모도 끼워다오.", likes:1, time:"4월 13일",
    comments:[
      {id:"c210", nick:"S166", text:"???: 아 저리 가세요", likes:0, time:"4월 13일"}]},
  { id:"p37", board:"secret", nick:"S810", text:"지금에서야 안거지만 나 입학식 무조건 가야되는 줄 알았음", likes:0, time:"4월 13일",
    comments:[
       {id:"c370", nick:"S123", text:"ㅇ즘 누가 대학교 입학식을 가", likes:3, time:"4월 13일",
           replies:[{id:"r370", nick:"S830", text:"근데 한유진이 온다면?", likes:9, time:"4월 13일",
                    replies:[{id:"r371", nick:"S123", text:"입학대상변경", likes:5, time:"4월 13일",
                              replies:[{id:"r372", nick:"S777", text:"ㅆㅋㅋㅋㅋㅋ 뭐 도담 유치원감?", likes:2, time:"4월 13일"}]},
                              {id:"r373", nick:"S492", text:"이날 에타 리젠 ㄹㅈㄷ였지...", likes:0, time:"4월 13일"}]}]}]},
  { id:"p20", board:"secret", nick:"S246", text:"천원의 아침밥 다 나감. 내가 막타침", likes:0, time:"4월 13일",
    comments:[
      {id:"c200", nick:"S813", text:"방금 본관 도착했는데 까비", likes:0, time:"4월 13일"}]},
  { id:"p35", board:"secret", nick:"S647", text:"과거의 나새끼를 죽이고싶다\n왜 진작 안하고 밤새는거지 도저히 이해가 안가네", likes:1, time:"4월 12일", comments:[]},
  { id:"p42", board:"secret", nick:"S411", text:"예림아 생일 축하해\n#세상에_물보라를_일으킬_거대한_파도", likes:100, time:"4월 11일", comments:[] },
  { id:"p40", board:"secret", nick:"S350", text:"우리 털동생 귀욥지", likes:14, time:"4월 8일",images:["images/IMG-puppy.jpg"],
    comments:[
      {id:"c400", nick:"S888", text:"사진 20장 꽉 채워서 안 올리면 신고당해", likes:7, time:"4월 8일",
         replies:[{id:"r400", nick:"S350", text:"헉 정말?", likes:0, time:"4월 8일"}]}] },
  { id:"p41", board:"secret", nick:"S405", text:"노아야 생일 축하해\n#하늘을_가르는_금빛천사", likes:100, time:"4월 5일", comments:[] },
//질문게시판
  { id:"p56", board:"qna", nick:"S850", text:"나 오늘 치팅데이임 저메추 plz", likes:0, time:"12월 4일",
    comments:[
       {id:"c560", nick:"S241", text:"김치찜 사실은 내가 먹고싶어서 ㅊㅊ", likes:0, time:"12월 4일"},
       {id:"c561", nick:"S243", text:"양꼬치", likes:0, time:"12월 4일"},
       {id:"c562", nick:"S954", text:"곱창대창염통", likes:0, time:"12월 4일"},
       {id:"c563", nick:"S002", text:"떡볶이", likes:0, time:"12월 4일"},
       {id:"c564", nick:"S026", text:"피ㅣㅅ자", likes:0, time:"12월 4일"},
       {id:"c565", nick:"S963", text:"이번에 ㅁㄴ에 새로나온 버거 맛있더라", likes:0, time:"12월 4일"},
       {id:"c566", nick:"S850", text:"고마워 다 먹을게", likes:0, time:"12월 4일"},]},
  { id:"p54", board:"qna", nick:"S847", text:"님들아 부모님 모시고 여행가려는데 패키지가 낫겠지?", likes:0, time:"5월 1일",
    comments:[
       {id:"c540", nick:"S703", text:"무조건", likes:0, time:"5월 1일",
          replies:[{id:"r540", nick:"S847", text:"ㄱㅅ", likes:0, time:"5월 1일"}]}]},
  { id:"p51", board:"qna", nick:"S999", text:"팅팅팅자로 끝나는 말은", likes:0, time:"4월 29일",
    comments:[
       {id:"c510", nick:"S685", text:"플러팅", likes:0, time:"4월 29일"},
       {id:"c511", nick:"S745", text:"마케팅", likes:0, time:"4월 29일"},
       {id:"c512", nick:"S459", text:"미팅, 파이팅, 치팅", likes:0, time:"4월 29일"},
       {id:"c513", nick:"S864", text:"과팅, 소개팅", likes:0, time:"4월 29일"},
       {id:"c514", nick:"S912", text:"팬미팅", likes:0, time:"4월 29일"},
       {id:"c515", nick:"S609", text:"채팅", likes:0, time:"4월 29일"},
       {id:"c516", nick:"S475", text:"썬팅", likes:0, time:"4월 29일"},
       {id:"c517", nick:"S543", text:"헌팅", likes:0, time:"4월 29일"}]},
  { id:"p50", board:"qna", nick:"S714", text:"한소장님 학교 다니긴 하시는거? 난 왜 한 번도 본 적 없냐", likes:1, time:"4월 13일",
    comments:[
       {id:"c500", nick:"S125", text:"교육학개론 듣잖아", likes:1, time:"4월 13일"},
       {id:"c501", nick:"S543", text:"교양수업에서 봤는데. 나 뒷자리에 앉아서 강의 안 듣고 소장님 뒤통수만 쳐다봄 두상 동그랗더라", likes:2, time:"4월 13일"},
       {id:"c502", nick:"S919", text:"사육소 공식 일정 없는 날 꼬박꼬박 수업 들으러 옴", likes:3, time:"4월 13일",
           replies:[{id:"r500", nick:"S582", text:"그 꼬박꼬박이 입학식날에도 해당되는지 몰 랏 어", likes:0, time:"4월 13일"}]}]},
   { id:"p53", board:"qna", nick:"S537", text:"이거 살말?", likes:0, time:"4월 2일", images:["images/p53_1.png","images/p53_2.png"],
    comments:[
       {id:"c530", nick:"S669", text:"둘 다 별론디", likes:3, time:"4월 2일",
          replies:[{id:"r530", nick:"S941", text:"222", likes:1, time:"4월 2일"},
                   {id:"r531", nick:"S537", text:"그래? 하 어렵네", likes:0, time:"4월 2일"}]},
       {id:"c531", nick:"S437", text:"와 개 비싸다", likes:0, time:"4월 2일",
          replies:[{id:"r532", nick:"S669", text:"코트는 좀 비싸게 사서 오래 입어야됨", likes:0, time:"4월 2일"}]},
       {id:"c532", nick:"S921", text:"두번째거 실레키아 날개 닮지 않음?", likes:5, time:"4월 2일",
           replies:[{id:"r533", nick:"S749", text:"느낌있다", likes:0, time:"4월 2일"},
                    {id:"r534", nick:"S624", text:"아 어디서 많이 봤다했는뎈ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ", likes:0, time:"4월 2일"},
                    {id:"r535", nick:"S000", text:"ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ", likes:0, time:"4월 2일"}]}]},
  { id:"p52", board:"qna", nick:"S519", text:"너네 요즘 무슨 노래 들어\n추천해주고 가", likes:1, time:"4월 1일",
    comments:[
       {id:"c520", nick:"S883", text:"같은 곳에서", likes:0, time:"4월 1일"},
       {id:"c521", nick:"S117", text:"방콕시티-오렌지캬라멜", likes:0, time:"4월 1일"},
       {id:"c522", nick:"S489", text:"윤하가 부른 블랙홀", likes:0, time:"4월 1일",
           replies:[{id:"r523", nick:"S489", text:"이랑 라이프 리뷰~", likes:0, time:"4월 1일"}]},
       {id:"c524", nick:"S883", text:"레벨 In & Out", likes:0, time:"4월 1일"},
       {id:"c525", nick:"S130", text:"온앤오프 뷰티풀뷰티풀 노래 좋아!", likes:0, time:"4월 1일"}]},
  { id:"p55", board:"qna", nick:"S351", text:"ㅎㅇㅈ이랑 결혼하려면 어떻게 해야하나요", likes:1, time:"3월 13일",
    comments:[
      {id:"c550", nick:"S124", text:"시댁 식구들 감당 ㄱㄴ??", likes:0, time:"3월 13일",
         replies:[{id:"r550", nick:"S351", text:"너 내가 그런 각오 없이 어중간한 마음으로 질문했다고 생각해?", likes:2, time:"3월 13일"}]},
      {id:"c551", nick:"S968", text:"아이구 ㅅㅎㅈ랑 기사났던데... 결혼하려면 성모씨랑 싸워서 이겨야돼 쟌넨....", likes:0, time:"5월 11일"}]},
//졸업생게시판 글
  { id:"p63", board:"grad", nick:"S724", text:"아싸 연말 보너스 받았다 하라픽 살거야!!!!!!!!!!!", likes:1, time:"어제", comments:[]},
  { id:"p64", board:"grad", nick:"S484", text:"중간에 바보짓 햇당\n꼬들 1798 5/6 Kordle.Kr 🔥\n\n🟨🟨⬜️⬜️⬜️🟨\n⬜️🟨🟨🟩⬜️⬜️\n🟩🟨⬜️🟩🟩🟩\n⬜️🟩🟩🟩🟩🟩\n🟩🟩🟩🟩🟩🟩\n", likes:1, time:"12월 4일",
    comments:[
       {id:"c640", nick:"S714", text:"3번만에 맞춤Vv", likes:0, time:"12월 4일"}]},
  { id:"p62", board:"grad", nick:"S404", text:"로또 당첨", likes:3, time:"11월 29일",
    comments:[
       {id:"c620", nick:"S404", text:"인생여전 당첨", likes:1, time:"11월 29일"}]},
  { id:"p65", board:"grad", nick:"S416", text:"둥근해 미친것 또떴네", likes:10, time:"6월 1일", comments:[]},
  { id:"p60", board:"grad", nick:"S217", text:"너넨 거래처 사장한테 저렇게 웃어주는거 가능?", likes:0, time:"5월 7일",
    comments:[
      { id:"c600", nick:"S356", text:"내가 이걸 왜 고민해야해", likes:6, time:"5월 7일",
          replies:[{ id:"r600", nick:"S123", text:"ㅍㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ", likes:0, time:"5월 7일" }]},
      { id:"c601", nick:"S543", text:"헌페스 게시판으로 가라", likes:0, time:"5월 7일",
          replies:[{ id:"r601", nick:"S127", text:"이게 왜", likes:0, time:"5월 7일" }]},
      { id:"c602", nick:"S447", text:"솔직히 둘이 ㄹㅇ 사귀는것같", likes:2, time:"5월 7일",
         replies:[{ id:"r602", nick:"S133", text:"걍 장난칠 생각에 신난거지 뭘 또", likes:0, time:"5월 7일",
                    replies:[{id:"r603", nick:"S474", text:"거래처사장한테장난칠생각에신난다는 문장 자체가 뭐랄까 좀 이상하게 느껴짐", likes:1, time:"5월 7일"}]}]}]
  },
  { id:"p61", board:"grad", nick:"S158", text:"취준 어렵다\n선배님들... 다들 어떻게 하신거예요ㅠ", likes:1, time:"4월 17일",
    comments:[
       {id:"c610", nick:"S656", text:"ㅌㄷㅌㄷ 할 수 있다!", likes:1, time:"4월 17일"}]},
//정보, 새내기, 헌페스게시판 미리보기
   { id:"p100", board:"info", nick:"S254", text:"1학기 장학금 신청 기간", likes:0, time:"9월 1일", comments:[] },
   { id:"p101", board:"fresh", nick:"S022", text:"장학금 신청하려고 하는데 어디로 들어가야해?", likes:0, time:"9월 7일", comments:[] },
   { id:"p102", board:"h-rps", nick:"S451", text:"ㅎㅈㅇㅈ하는사람중에이거안본사람없다", likes:0, time:"5월 11일", comments:[] }

];

// 실시간 인기 글 탭 제외 글
const HOT_EXCLUDE = ["p41", "p42"];

// 글 본문 속 글자를 누르면 유튜브 영상으로 이동
//  글id: [ { text:"본문에 있는 글자(똑같이)", video:"이동할 영상 id" } ]
const POST_LINKS = {
  p11: [ { text:"https://youtu.be/HpdY2cdljd7a", video:"y1" } ],
  p64: [ {text:"Kordle.kr", url:"https://kordle.kr" }]
};

// ===== 헌톡 설정 =====
const ME = { name: "나" };          // 헌톡에서 보이는 내 이름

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
const YOUTUBE = [
  { id:"y1", title:"한 소장님의 두근두근 첫 과팅", channel:"아무튼 헌터", collab:["도담 기승수 사육소"], img:"images/fanmeeting.png", video:"",
    duration:"30:27", views:"조회수 385만회", time:"6개월 전", likes:12000, desc:"#헌터예능 #도담 #포케\n\n본 영상은 '진짜 포케'의 유료 광고를 포함하고 있습니다.\nhttps://unreal/salad\n\n아무튼 헌터\nInstagram: @anyway_hunter\n\n도담 기승수 사육소\nInstagram: @Dodam_official"},
  { id:"y2", title:"던전 갈 때 '이것' 꼭 챙겨가세요!", channel:"대한민국 각성자 관리실", img:"images/korea_wait.png", video:"",
    duration:"8:21", views:"조회수 67만회", time:"2년 전", likes:1475, desc:"#대한민국 #각성자관리실 #헌터\n본 캠페인은 헌터 협회와 함께합니다." },
  { id:"y3", title:"노동요 플레이리스트", channel:"십이월", img:"images/5.PNG", video:"",
    duration:"1:00:00", views:"조회수 88만회", time:"1개월 전", likes:9800, desc:"파이팅" }
];

// 유튜브 채널 프로필 사진
const CHANNEL_AVATARS = {
  "아무튼 헌터": "images/you_hunter.png",
  "도담 기승수 사육소": "images/dodam.png",
  "대한민국 각성자 관리실": "images/korea.jpg",
  "십이월":""
};


// 인스타그램 게시물
const INSTA = [
  { id:"i1", user:"Dodam_official", img:"images/goods.png",
    caption:"6월 신상 굿즈(여름 휴가.Ver)를 소개합니다!", likes:25000, time:"6개월 전", comments:[{user:"that_is_mine", text:"이거 못가지면 저 죽어요"}] },
  { id:"i2", user:"some_one", img:"images/newHunter.png",
    caption:"헌터증 발급!", likes:42, time:"어제", comments:[{user:"C_Class_Hunter", text:"ㅊㅋㅊㅋ"}] }
];


// 갤러리 사진
const GALLERY = [
  { id:"g1", img:"images/20181015.png", title:"IMG_0083", date:"2018년 10월 15일" },
  { id:"g2", img:"images/20181107.png", title:"IMG_0100", date:"2018년 11월 7일" },
  { id:"g3", img:"images/20181109.png", title:"IMG_0102", date:"2018년 11월 9일" },
  { id:"g4", img:"images/20181112.png", title:"IMG_0103", date:"2018년 11월 12일" },
  { id:"g5", img:"images/20181115.png", title:"IMG_0106", date:"2018년 11월 15일" },
  { id:"g6", img:"images/20181228.png", title:"IMG_0136", date:"2018년 12월 28일" },
  { id:"g7", img:"images/20181228_2.png", title:"IMG_0136", date:"2018년 12월 28일" },
  { id:"g8", img:"images/20190422.png", title:"IMG_0216", date:"2019년 4월 22일" },
  { id:"g9", img:"images/20190426.png", title:"IMG_0220", date:"2019년 4월 26일" },
  { id:"g10", img:"images/20190610.png", title:"IMG_0249", date:"2019년 6월 10일" },
  { id:"g11", img:"images/20191104.png", title:"IMG_0348", date:"2019년 11월 4일" },
  { id:"g12", img:"images/20191227.png", title:"IMG_0385", date:"2019년 12월 27일" },
  { id:"g13", img:"images/20200525.png", title:"IMG_0487", date:"2020년 5월 25일" },
  { id:"g14", img:"images/20210125.png", title:"IMG_0630", date:"2021년 1월 25일" },
  { id:"g15", img:"images/20210216.png", title:"IMG_0642", date:"2021년 2월 16일" },
  { id:"g16", img:"images/20210709.png", title:"IMG_0695", date:"2021년 7월 9일" },
  { id:"g17", img:"images/20210818.png", title:"IMG_0718", date:"2021년 8월 18일" },
  { id:"g18", img:"images/20220425.png", title:"IMG_0851", date:"2022년 4월 25일" },
  { id:"g19", img:"images/20220425_2.png", title:"IMG_0851", date:"2022년 4월 25일" },
  { id:"g20", img:"images/20220425_3.png", title:"IMG_0851", date:"2022년 4월 25일" },
  { id:"g21", img:"images/20241220.png", title:"IMG_7000", date:"2024년 12월 20일" },
  { id:"g22", img:"images/20241220_2.png", title:"IMG_7000", date:"2024년 12월 20일" }
];


// 문자
//  name:   보낸 사람 / msgs: 대화 내용 (위에서부터 오래된 순서)
//  msgs 항목: from("them"=받은 문자, "me"=내가 보낸 문자) / text / time("오후 2:10")
//             date(선택) → 오늘이 아닌 날짜에 온 문자. 예) date:"12월 3일 수요일" / date:"2023년 7월 31일 월요일"
//                          date가 같은 문자끼리 묶여서 대화방 안에 날짜 구분선으로 나오고, 목록에는 마지막 문자의 날짜(요일은 뺀 것)가 나옵니다.
//                          date를 안 적으면 오늘 온 문자로 보고 목록에는 time이 나옵니다.
//  대화 선택 항목: unread:4(안 읽은 문자 수 배지) / muted:true(알림 끔 아이콘) / badge:true(프로필 오른쪽 아래 파란 점)
//                  avatar:"person"(기본 사람 아이콘) | "initial"(이름 첫 글자) | "images/로고.png"(사진)
//                  readOnly:true(답장 입력칸 없음. 이름에 "재난"이 들어간 대화는 자동으로 입력칸이 없음)
const SMS = [
  { id:"s3", name:"엄마", msgs:[{ from:"them", text:"닭강정 사와", date:"12월 4일 금요일", time:"오후 4:10" },
                                { from:"me", text:"넹", date:"12월 4일 금요일", time:"오후 4:10" }] },
  { id:"s2", name:"010-0830-0207", msgs:[{ from:"them", text:"[Web발신][CJ대한통운_배송출발]\n\n반갑습니다, 고객님.\n고객님의 소중한 상품이 배송 예정입니다.\n\n· 보내는분 : 도담 기승수 사육소\n· 상품명 : 피스 피규어 (도담 카페Ver.)\n· 배송예정시간 : 17-19시\n\n※ 위탁장소 선택, 실시간 배송정보\nhttps://dxsmapp.cjlogistics.com/mmspush/trust.do?empnum=NzM3MTY0&trspbillnum=NTEyMzEwMzY2Njkz\n\n※ 무인락커 사용안내\nhttps://www.cjlogistics.com/ko/newsroom/latest/LT_00000028\n\n일요일에도 신속하게!!\n언제든,어디서든,무엇이든 확인할 건 오네(O-NE)!", date:"12월 1일 화요일", time:"오후 1:58" },
                                         { from:"them", img:"images/deliver.jpg", text:"[Web발신][CJ대한통운_배송완료]\n\n일요일에도 신속하게!!\n모두를 위한 매일매일 배송\nCJ대한통운 매일오네(O-NE)\n\n고객님의 상품이 배송 완료되었습니다.\nㆍ보내는분 : 도담 기승수 사육소\nㆍ상품명 : 피스 피규어 (도담 카페Ver.)\nㆍ인수자(위탁장소) : 김헌터\nㆍ운송장번호 : 201612051000\n\n언제든,어디서든,무엇이든 확인할 건 오네(O-NE)! \n\n※ CJ대한통운 고객센터 : 1588-1255", date:"12월 1일 화요일", time:"오후 5:49" }] },
  { id:"s4", name:"010-1234-5678", msgs:[{ from:"them", text:"김헌터님 우체국택배입니다 택배 킹갓제너럴 101동101호 문앞에 놓았습니다", date:"1월 29일 목요일", time:"오전 10:49" },
                                         { from:"them", text:"김헌터님 우체국택배입니다 택배 킹갓제너럴 101동101호 문앞에 놓았습니다", date:"2월 7일 토요일", time:"오전 10:02" },
                                         { from:"them", text:"김헌터님 우체국택배입니다 택배 킹갓제너럴 101동101호 문앞에 놓았습니다", date:"3월 4일 수요일", time:"오전 9:58" },
                                         { from:"them", text:"김헌터님 우체국택배입니다 택배 킹갓제너럴 101동101호 문앞에 놓았습니다", date:"8월 13일 목요일", time:"오후 12:40" },
                                         { from:"them", text:"김헌터님 우체국택배입니다 택배 킹갓제너럴 101동101호 문앞에 놓았습니다", date:"8월 28일 금요일", time:"오전 10:47" },
                                         { from:"them", text:"김헌터님 우체국택배입니다 택배 킹갓제너럴 101동101호 문앞에 놓았습니다", date:"12월 1일 화요일", time:"오후 12:05" }
                                         ] },
  { id:"s1", name:"1544-0000", msgs:[{ from:"them", text:"[POSTYPE] 본인확인 인증번호[922306]를 화면에 입력해주세요", date:"1월 1일 목요일", time:"오전 1:09" },
                                     { from:"them", text:"[Web발신]\n[(주)드림시큐리티] 확인 인증번호는 [945002] 입니다. 정확히 입력해주세요.", date:"3월 24일 화요일", time:"오후 8:25" },
                                     { from:"them", text:"[리디] 본인확인을 위해 인증번호 898461 를 입력해 주세요.", date:"5월 15일 금요일", time:"오후 10:24" },
                                     { from:"them", text:"[Web발신]\n[LG U+] 인증번호는 [751938] 입니다.", date:"8월 2일 일요일", time:"오전 12:46" },
                                     { from:"them", text:"[(주)드림시큐리티] 확인 인증번호는 [800958] 입니다. 정확히 입력해주세요.", date:"11월 27일 금요일", time:"오전 2:16" }] },
  { id:"s6", name:"긴급 재난 문자", msgs:[{ from:"them", text:"(TEST ALERT) 수능시험 부정방지 문자입니다. 국민들께서는 놀라지 마시고 일상 생활 유지하시길 바랍니다.  [교육부]", date:"11월 19일 목요일", time:"오후 2:21" },
                                         { from:"them", text:"(TEST ALERT) 수능시험 부정방지 문자입니다. 국민들께서는 놀라지 마시고 일상 생활 유지하시길 바랍니다.  [교육부]", date:"11월 19일 목요일", time:"오후 2:57" }]},
  { id:"s5", name:"02-0000-0830", msgs:[{ from:"them", text:"[Web발신]\n세성헌터전문병원 건강검진센터입니다.\n검진결과 이메일 발송하였으니 수신함 확인 바랍니다.\n\n검진결과문의 031-0000-0830", date:"11월 2일 월요일", time:"오후 5:01" }]}
];

// 재난문자
const DISASTER = {
  enabled:  true,
  delaySec: 90,  
  title:    "긴급재난문자",
  sender:   "헌터협회",
  text:     "[대한민국 헌터 협회] 경기도 용인에서 A급 추정 던전 브레이크가 발생했습니다. 반경 2km 이내 주민께서는 즉시 인근 대피소로 이동하시고, 안내가 있을 때까지 외출을 삼가시기 바랍니다.",
  vibrate:  true
};


// 인터넷 던전 공략팀 모집 모바일 사이트
const DUNGEON_CAFE = {
  url: "cafe.naver.com/dungeon_with",
  logoMark: "N",     
  serviceName: "cafe",  
  searchPlaceholder: "카페글 검색",
  links: ["카페홈", "내소식", "ㅎㅇㅎㅎ"],
  bannerSub:   "헌터들아 모여라!",
  bannerTitle: "던전 위드",
  nav: ["공지", "카페글", "인기글", "채팅"],
  navActive:   1,     // 선택된 메뉴 번호
  welcomeTitle:"처음 오셨나요?",
  welcomeText: "헌터 등록증 인증 후 모집글 작성이 가능합니다. 실명이나 연락처는 게시하지 마세요.",
  hotTitle:    "지금 많이 보는 글",
  hot: [],            // "지금 많이 보는 글" 칸: 비워 두면(빈 []) 칸이 통째로 사라짐. 다시 쓰려면 글 제목들을 넣으세요
  shortcutTitle: "팀 모집 바로가기",
  shortcuts: [ { name:"팀원 구하기", count:1204 }, { name:"팀 구하기", count:234 }, { name:"장기 고정팀/팀원 구하기", count:17 } ],
  boardTitle:  "전체글보기",
  boardSub:    "새로운 글을 확인해 보세요.",
  notices: [{ label:"공지", title:"팀 모집글 작성 양식 및 인증 규정 안내", author:"매니저" }],
  posts: [
    { category:"팀원 모집", title:"판교 백현동 C급 / 내일 아침 8시 / 경험자 우대", author:"저긴왜맨날불이켜져있지", comments:5, isNew:true },
    { category:"자유게시판", title:"마석 수수료 덜 떼는 곳 있나여...", author:"구두쇠", comments:15 },
    { category:"팀 합류 희망", title:"B급 방어계입니다. 이번 주말 수도권 일정 구해요", author:"방어먹고싶다", comments:4 },
    { category:"공략 후기", title:"어제 순천F급 다녀온 후기 (촉수형 몬스터 주의)", author:"피쮸", comments:18 },
    { category:"팀원 모집", title:"제부도 D급 장기팟 인원 충원합니다. 본문 꼭 읽어주세요", author:"사람살려", comments:23},
    { category:"장비 정보", title:"보상으로 C급 나이프 나왔는데 이거 좋은거?", author:"아마추어", comments:9 },
    { category:"자유게시판", title:"독점 출입증 낙찰 문자 원래 이렇게 늦게 오나요", author:"완도헌터", comments:15 },
    { category:"팀원 모집", title:"토요일 수원 D급 초행팟 같이 가실 분 (현재 3/5)", author:"초밥", comments:7 },
    { category:"공략 후기", title:"포천 E급 4인 진입 하지 마세요", author:"dont_enter", comments:31 },
    { category:"팀 합류 희망", title:"인천 고정팀 찾습니다 / C급 공격계", author:"물보라를일으켜", comments:3 },
    { category:"팀원 모집", title:"[서울 E급] 오늘 4시 합정역, 공격 보조계 한 분 구합니다", author:"고구마순", comments:2, urgent:true },
  ],
  footerName:  "던전 위드",
  footerLinks: ["카페 이용약관", "게시중단 요청"],
  footerText:  "카페 내 공략 모집은 회원 간 정보 교환이며, 실제 진입 허가는 헌터 협회에서 확인하세요."
};


/* ===================================================== */
