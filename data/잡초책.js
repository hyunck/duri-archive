/* 잡초책 — 쪽마다 직접 채워 넣는 파일
   hanja_text        원문. 백틱(`) 사이에 줄바꿈 그대로 입력
   korean_translation 국역. 위와 같음
   annotations       주석. 본문에 [[001]] 을 넣고 [{id: "001", text: "설명"}] 추가
   title             목록에 보이는 제목 (예: "5페이지 : 결산")
   이미지는 images/잡초책/page_001.png 처럼 3자리 번호로 넣으면 됩니다. 총 쪽수는 total_pages 와 아래 쪽 개수를 함께 바꾸세요. */
const DOC_JAPCHO = (function () {
  const DIR = 'images/잡초책/';
  const TOTAL = 70;
  const pages = [];
  for (let n = 1; n <= TOTAL; n++) {
    pages.push({
      page_num: n,
      type: "text",
      title: n + "페이지",
      image: DIR + "page_" + String(n).padStart(3, "0") + ".png",
      hanja_text: ``,
      korean_translation: ``,
      annotations: []
    });
  }

  return {
    id: "japchocheak",
    title_hanja: "雜抄冊",
    title_korean: "잡초책",
    author: "미상",
    year_display: "미상",
    category: "문집·기문",
    classification: "子部 雜家類",
    digitized: true,
    total_pages: TOTAL,
    pages: pages
  };
})();
