/* 시작 화면 설정 (맨 마지막에 실행) */
// 에브리타임 아이콘을 실제 이미지로 교체 (config.js의 COMM_ICON_IMG)
if(COMM_ICON_IMG) document.querySelector('[data-open="boards"] .ico').innerHTML='<img src="'+COMM_ICON_IMG+'" alt="" style="width:100%;height:100%;object-fit:cover">';
// 접속하면 처음 보이는 화면: 에브리타임 > 후기 게시판
show("comm"); renderFeed();
