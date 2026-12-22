/* 김제필 서간(金濟弼 書簡, 1924) — 쪽마다 직접 채워 넣는 파일
   hanja_text        원문. 백틱(`) 사이에 줄바꿈 그대로 입력
   korean_translation 국역. 위와 같음
   annotations       주석. 본문에 [[001]] 을 넣고 [{id: "001", text: "설명"}] 추가 */
const DOC_KIMJEPIL = {
  id: "kimjepil-seogan",
  title_hanja: "金濟弼 書簡, 1924",
  title_korean: "김제필 서간",
  author: "김제필 (金濟弼)",
  year_display: "1924년",
  category: "기타",
  classification: "集部 尺牘類",
  digitized: true,
  total_pages: 3,

  pages: [
    {
      page_num: 1,
      type: "text",
      title: "1면 : 봉투 앞면",
      image: "images/김제필 서간/page_01.png",
      hanja_text: ``,
      korean_translation: ``,
      annotations: []
    },
    {
      page_num: 2,
      type: "text",
      title: "2면 : 봉투 뒷면",
      image: "images/김제필 서간/page_02.png",
      hanja_text: ``,
      korean_translation: ``,
      annotations: []
    },
    {
      page_num: 3,
      type: "text",
      title: "3면 : 서간",
      image: "images/김제필 서간/page_03.png",
      hanja_text: ``,
      korean_translation: ``,
      annotations: []
    }
  ]
};
