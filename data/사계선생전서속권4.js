/* 사계선생전서속 권4 — 쪽마다 직접 채워 넣는 파일
   hanja_text        원문. 백틱(`) 사이에 줄바꿈 그대로 입력
   korean_translation 국역. 위와 같음
   annotations       주석. 본문에 [[001]] 을 넣고 [{id: "001", text: "설명"}] 추가
   title             목록에 보이는 제목 (예: "5페이지 : 목록")
   image             사진이 없는 쪽은 BLANK(빈 화면). 사진을 넣으면 DIR + 'page_03.png' 로 바꾼다
   extras            버튼을 눌러야 보이는 낱장·부분 사진 */
const DOC_SAGYE_SOK4 = (function () {
  const DIR = 'images/사계선생전서속 권4/';
  const BLANK = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="3450"><rect width="2000" height="3450" fill="#f3ecdc"/></svg>');

  return {
    id: "sagye-jeonseo-sok-4",
    title_hanja: "沙溪先生全書續 卷之四",
    title_korean: "사계선생전서속 권4",
    author: "김장생 (金長生)",
    year_display: "1923년 판권지 (대정 12년)",
    category: "문집·기문",
    classification: "集部 別集類",
    digitized: true,
    total_pages: 49,

    pages: [
    {
      page_num: 1,
      type: "text",
      title: "1페이지",
      image: DIR + 'page_01.png',
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 2,
      type: "text",
      title: "2페이지",
      image: DIR + 'page_02.png',
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 3,
      type: "text",
      title: "3페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 4,
      type: "text",
      title: "4페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 5,
      type: "text",
      title: "5페이지",
      image: DIR + 'page_05.png',
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 6,
      type: "text",
      title: "6페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 7,
      type: "text",
      title: "7페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 8,
      type: "text",
      title: "8페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 9,
      type: "text",
      title: "9페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 10,
      type: "text",
      title: "10페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 11,
      type: "text",
      title: "11페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 12,
      type: "text",
      title: "12페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 13,
      type: "text",
      title: "13페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 14,
      type: "text",
      title: "14페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 15,
      type: "text",
      title: "15페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 16,
      type: "text",
      title: "16페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 17,
      type: "text",
      title: "17페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 18,
      type: "text",
      title: "18페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 19,
      type: "text",
      title: "19페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 20,
      type: "text",
      title: "20페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 21,
      type: "text",
      title: "21페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 22,
      type: "text",
      title: "22페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 23,
      type: "text",
      title: "23페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 24,
      type: "text",
      title: "24페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 25,
      type: "text",
      title: "25페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 26,
      type: "text",
      title: "26페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 27,
      type: "text",
      title: "27페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 28,
      type: "text",
      title: "28페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 29,
      type: "text",
      title: "29페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 30,
      type: "text",
      title: "30페이지 : 낱장(판권지)",
      image: DIR + 'page_30.png',
      extras: [{ label: '낱장 보기', image: DIR + 'page_30-1.png' }],
      hanja_text: `[낱장 · 판권지]
大正十二年三月十三日指令第一五八號許可[[001]]
大正十二年 月 日印刷
大正十○年 月 日發行
編輯兼發行者 [[지명:京畿道京城府孝子洞六十六番地]] [[인물:金永甲]], [[지명:忠淸南道論山郡連山面林里]] [[인물:金星鉉]]
印刷者 [[지명:忠淸南道論山郡連山面白石里二百十五番地]] [[인물:金永商]]
印刷兼發行所 [[지명:忠淸南道論山郡連山面林里]] [[지명:遯巖書院]][[002]]`,
      korean_translation: `[낱장 · 판권지]
대정 12년(1923) 3월 13일 지령(指令) 제158호로 허가[[001]]
대정 12년(1923) ○월 ○일 인쇄
대정 1○년 ○월 ○일 발행
편집 겸 발행자 [[지명:경기도 경성부 효자동 66번지]] [[인물:김영갑(金永甲)]], [[지명:충청남도 논산군 연산면 임리(林里)]] [[인물:김성현(金星鉉)]]
인쇄자 [[지명:충청남도 논산군 연산면 백석리(白石里) 215번지]] [[인물:김영상(金永商)]]
인쇄 겸 발행소 [[지명:충청남도 논산군 연산면 임리]] [[지명:돈암서원(遯巖書院)]][[002]]`,
      note: "30페이지에 딸린 낱장(30-1, 판권지)의 판독·국역이다.",
      annotations: [
        {id: "001", text: "지령(指令): 관청이 신청에 대해 내린 처분. 여기서는 일제강점기의 출판 허가를 말한다."},
        {id: "002", text: "돈암서원(遯巖書院): 충청남도 논산시 연산면에 있는, 사계 김장생을 주향(主享)한 서원."}
      ]
    },
    {
      page_num: 31,
      type: "text",
      title: "31페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 32,
      type: "text",
      title: "32페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 33,
      type: "text",
      title: "33페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 34,
      type: "text",
      title: "34페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 35,
      type: "text",
      title: "35페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 36,
      type: "text",
      title: "36페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 37,
      type: "text",
      title: "37페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 38,
      type: "text",
      title: "38페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 39,
      type: "text",
      title: "39페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 40,
      type: "text",
      title: "40페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 41,
      type: "text",
      title: "41페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 42,
      type: "text",
      title: "42페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 43,
      type: "text",
      title: "43페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 44,
      type: "text",
      title: "44페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 45,
      type: "text",
      title: "45페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 46,
      type: "text",
      title: "46페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 47,
      type: "text",
      title: "47페이지",
      image: BLANK,
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 48,
      type: "text",
      title: "48페이지",
      image: DIR + 'page_48.png',
      hanja_text: ``,
      korean_translation: ``,
      note: "이 페이지는 아직 판독·번역이 진행되지 않았습니다.",
      annotations: []
    },
    {
      page_num: 49,
      type: "text",
      title: "49페이지 : 발문",
      image: DIR + 'page_49.png',
      extras: [{ label: '직인 보기', image: DIR + 'page_49-1.png' },
               { label: '뒷장 보기', image: DIR + 'page_49-2.png' }],
      hanja_text: `[[인물:斗山 金圭夏]] 屢囑余以題籤[[003]]
余素昧構成法 故亦屢辭之 白
羊[[004]]季夏晦 自[[지명:江南]]還 過訪其
[[지명:斗山精舍]][[005]] 竟以全帙付之 難孤
其勤懇之志 一醉揮灑 何
暇乎具眼之譏
[[인물:黃崑 李夔在]] 識 [印]`,
      korean_translation: `[[인물:두산(斗山) 김규하(金圭夏)]]가 여러 번 나에게 제첨(題籤)[[003]]을 써 달라고 부탁하였으나,
나는 평소 글씨를 짜 이루는 법에 어두웠으므로 또한 여러 번 사양하였다.
백양(白羊, 신미년)[[004]] 늦여름 그믐에 [[지명:강남(江南)]]에서 돌아오는 길에
그의 [[지명:두산정사(斗山精舍)]][[005]]를 방문하였더니, 마침내 책 전질을 내게 맡기므로
그 부지런하고 간절한 뜻을 저버리기 어려워 한번 취한 김에 붓을 휘둘렀으니,
안목을 갖춘 이의 비웃음을 돌아볼 겨를이 어찌 있겠는가.
[[인물:황곤(黃崑) 이기재(李夔在)]] 씀 [도장]`,
      note: "김규하의 부탁으로 표지 제목(題籤)을 쓰게 된 내력을 적은 글이다.",
      annotations: [
        {id: "003", text: "제첨(題籤): 책 표지에 붙이거나 쓰는 제목 글씨."},
        {id: "004", text: "백양(白羊): 신미년(辛未年)을 뜻하며, 판권지의 간행 시기로 보아 1931년으로 추정된다."},
        {id: "005", text: "김규하가 건립한 종가 사랑채를 가리키는 것으로 보인다."}
      ]
    }
    ]
  };
})();
