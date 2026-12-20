const DOC_SAGYE_SOK4 = (function () {
  const DIR = 'images/사계선생전서속 권4/';
  // 이미지가 있는 쪽. 파일을 더 넣으면 여기에 번호만 추가하면 된다.
  const HAVE = [1, 2, 5, 30, 48, 49];
  const BLANK = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="3450"><rect width="2000" height="3450" fill="#f3ecdc"/></svg>');
  // 본문에 딸린 낱장·부분 사진: 해당 쪽에서 버튼을 눌러야 보인다.
  const EXTRAS = {
    30: [{ label: '낱장 보기', image: DIR + 'page_30-1.png' }],
    49: [{ label: '직인 보기', image: DIR + 'page_49-1.png' },
         { label: '뒷장 보기', image: DIR + 'page_49-2.png' }]
  };
  const pages = [];
  for (let n = 1; n <= 49; n++) {
    pages.push({
      page_num: n,
      type: 'text',
      title: n + '페이지',
      image: HAVE.includes(n) ? DIR + 'page_' + String(n).padStart(2, '0') + '.png' : BLANK,
      extras: EXTRAS[n] || [],
      hanja_text: '',
      korean_translation: '',
      note: '이 페이지는 아직 판독·번역이 진행되지 않았습니다.',
      annotations: []
    });
  }
  return {
    id: 'sagye-jeonseo-sok-4',
    title_hanja: '沙溪先生全書續 卷之四',
    title_korean: '사계선생전서속 권4',
    total_pages: 49,
    pages: pages
  };
})();
