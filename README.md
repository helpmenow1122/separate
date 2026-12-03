# 갤럭시 이벤트 웹페이지

GitHub Pages에 올려서 쓰는 정적 웹페이지입니다. 폴더 구조 그대로 저장소 루트에 올리세요.

```
index.html          폰 프레임 + 홈 화면(앱 아이콘)
css/
  base.css          공통 (프레임, 상태바, 내비게이션 바, 홈 화면)
  everytime.css     에브리타임
  huntalk.css       카카오톡
  messages.css      메시지(문자)   ※ huntalk.css 뒤에 불러와야 함
  instagram.css     인스타그램
  youtube.css       유튜브
  internet.css      인터넷 앱
  alert.css         재난문자 팝업
  gallery.css       갤러리
js/
  config.js         ★ 이벤트 운영자 설정 (글, 대화, 영상, 인터넷 앱, 재난문자 등 모든 설정)
  core.js           공통 기능 (저장, 화면 전환, 아이콘 함수)
  everytime.js      에브리타임 화면 + 동작
  huntalk.js        카카오톡 화면 + 동작
  messages.js       메시지 앱
  instagram.js      인스타그램
  youtube.js        유튜브
  gallery.js        갤러리
  internet.js       인터넷 앱 (피그마로 만든 카페 사이트 "던전 앞 대기실")
  alert.js          위급 재난 문자 알림 (화면 가운데 팝업 → 누르면 재난문자 대화로 이동)
  main.js           시작 화면 설정 (맨 마지막에 실행)
```

## 자주 하는 수정
- 글, 대화, 영상, 사진 내용 → `js/config.js`
- 접속 시 처음 열리는 화면 → `js/main.js` 맨 아래 (`show("comm")`)
- 앱 모양/색 → 해당 앱의 `css/*.css`
- 새 앱 추가 → `js/새앱.js` 작성 (`addViews()`로 화면 등록, `BACK`/`ON_OPEN` 등록) 후 `index.html`에 `<script>`와 홈 아이콘 추가

## 주의
- `index.html`에서 script 순서를 바꾸지 마세요 (config → core → 앱들 → main).
- 설정 데이터를 바꿨는데 반영이 안 되면 `js/core.js`의 `KEY` 뒤 숫자를 올리세요 (브라우저에 저장된 데이터 초기화).

## 홈 화면 배치
- 기본 배치는 `index.html`의 홈 화면 구역에서 정합니다. 방문자가 아이콘을 길게 눌러 끌어 옮긴 배치는 그 방문자의 브라우저에만 저장됩니다.
- `index.html`의 기본 배치를 고치면 방문자가 저장해 둔 배치는 자동으로 무시되고 새 기본 배치가 적용됩니다.
- 전체 앱 화면(아래에서 위로 올리면 나옴)의 앱 목록과 추가 앱(카메라, 캘린더 등)은 `js/home.js`의 `EXTRA`, `DR_ORDER`에서 고칩니다.

## 재난문자
- 접속 후 `DISASTER.delaySec`초가 지나면 화면 가운데에 팝업이 뜨고, 누르면 메시지 앱의 재난문자 대화로 바로 이동합니다.
- 팝업이 뜨기 전까지는 메시지 목록에 재난문자 대화가 보이지 않고, 뜬 뒤에 목록 맨 위에 생깁니다. (페이지를 새로고침하면 다시 숨겨집니다)
- 재난문자 대화는 `SMS`에서 이름에 "재난"이 들어간 대화(또는 `DISASTER.threadId`로 지정한 대화)를 찾아 씁니다. 없으면 `DISASTER.text`로 새로 만듭니다.
- 선택 항목: `popupTitle`(팝업 제목, 기본 "긴급 재난 문자"), `total`(확인 (1/n)의 n, 기본 1). 문구 안의 `cbs.xxx.go.kr` 같은 주소는 파란색으로 표시됩니다.

## 인터넷 앱 (카페 사이트)
- 피그마로 만든 "던전 앞 대기실" 사이트의 모바일 화면을 그대로 옮긴 것입니다. 글 제목, 말머리, 작성자, 공지, 배너 문구, 주소창 주소 등은 `config.js`의 `DUNGEON_CAFE`에서 바꿉니다.
- 화면에서 누르기와 글자 입력은 막혀 있고 스크롤만 됩니다.
- `config.js`에 `DUNGEON_CAFE`가 없거나 일부 항목이 빠져 있으면 `js/internet.js`의 기본 내용(`CAFE_DEFAULT`)이 쓰입니다.
