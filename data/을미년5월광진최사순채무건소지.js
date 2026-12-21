/* 을미년 5월 광진 최사순 채무건 소지 — 쪽마다 직접 채워 넣는 파일
   hanja_text        원문. 백틱(`) 사이에 줄바꿈 그대로 입력
   korean_translation 국역. 위와 같음
   annotations       주석. 본문에 [[001]] 을 넣고 [{id: "001", text: "설명"}] 추가
   원문 대조 보기에는 1면(전체)만 나옵니다. 2·3면은 이미지 보기 전용입니다. */
const DOC_EULMI_SOJI = {
  id: "eulmi-soji",
  title_hanja: "乙未年 五月 廣津 崔士順 債務件 所志",
  title_korean: "을미년 5월 광진 최사순 채무건 소지",
  author: "김주형(金胄衡) 추정",
  year_display: "1835년 추정",
  category: "호적·관문서",
  classification: "史部 政書類",
  digitized: true,
  total_pages: 3,

  pages: [
    {
      page_num: 1,
      type: "text",
      title: "1면 : 전체",
      image: "images/을미년 5월 소지/page_01.png",
      hanja_text: ``,
      korean_translation: ``,
      annotations: []
    },
    {
      page_num: 2,
      type: "text",
      title: "2면 : 왼쪽 윗부분 확대",
      image: "images/을미년 5월 소지/page_02.png",
      annotations: []
    },
    {
      page_num: 3,
      type: "text",
      title: "3면 : 왼쪽 아랫부분 확대",
      image: "images/을미년 5월 소지/page_03.png",
      annotations: []
    }
  ]
};
