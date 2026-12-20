/* 임신년 섣달 일기 — 쪽마다 직접 채워 넣는 파일
   hanja_text        원문. 백틱(`) 사이에 줄바꿈 그대로 입력
   korean_translation 국역. 위와 같음
   annotations       주석. 본문에 [[001]] 을 넣고 [{id: "001", text: "설명"}] 추가 */
const DOC_IMSIN_DIARY = {
  id: "imsin-diary",
  title_hanja: "壬申年 臘月 日記",
  title_korean: "임신년 섣달 일기",
  author: "김규하 (金圭夏)",
  year_display: "1932년 음력 12월",
  category: "종중 기록",
  classification: "史部 傳記類",
  digitized: true,
  total_pages: 3,

  pages: [
    {
      page_num: 1,
      type: "text",
      title: "1페이지",
      image: "images/임신년 섣달 일기/page_01.png",
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 2,
      type: "text",
      title: "2페이지",
      image: "images/임신년 섣달 일기/page_02.png",
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 3,
      type: "text",
      title: "3페이지",
      image: "images/임신년 섣달 일기/page_03.png",
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    }
  ]
};
