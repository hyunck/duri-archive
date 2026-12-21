/* 화수회 (1926년~1955년) — 쪽마다 직접 채워 넣는 파일
   hanja_text        원문. 백틱(`) 사이에 줄바꿈 그대로 입력
   korean_translation 국역. 위와 같음
   annotations       주석. 본문에 [[001]] 을 넣고 [{id: "001", text: "설명"}] 추가
   title             목록에 보이는 제목 (예: "5페이지 : 결산")
   attached          4쪽의 낱장(4-1~4-7), 5쪽의 제문(5-1~5-5)처럼 그 쪽 뒤에 끼워 넣는 쪽.
                     뷰어의 "낱장 보기"·"제문 보기" 버튼을 켜면 본래 쪽 사이에 이어서 나온다. */
const DOC_HWASU2 = (function () {
  const DIR = 'images/화수회 2/';

  return {
    id: "hwasu2",
    title_hanja: "花樹會",
    title_korean: "화수회 (1926년~1955년)",
    author: "종중 (宗中)",
    year_display: "1926년~1955년",
    category: "종중 기록",
    classification: "史部 雜史類",
    digitized: true,
    total_pages: 104,

    pages: [
      {
        page_num: 1,
        type: "text",
        title: "1페이지",
        image: DIR + 'page_001.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 2,
        type: "text",
        title: "2페이지",
        image: DIR + 'page_002.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 3,
        type: "text",
        title: "3페이지",
        image: DIR + 'page_003.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 4,
        type: "text",
        title: "4페이지",
        image: DIR + 'page_004.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: [],
        attached_label: "낱장 보기",
        attached: [
        {
          id: "4-1",
          title: "4-1 : 낱장",
          image: DIR + 'page_004-1.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "4-2",
          title: "4-2 : 낱장",
          image: DIR + 'page_004-2.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "4-3",
          title: "4-3 : 낱장",
          image: DIR + 'page_004-3.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "4-4",
          title: "4-4 : 낱장",
          image: DIR + 'page_004-4.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "4-5",
          title: "4-5 : 낱장",
          image: DIR + 'page_004-5.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "4-6",
          title: "4-6 : 낱장",
          image: DIR + 'page_004-6.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "4-7",
          title: "4-7 : 낱장",
          image: DIR + 'page_004-7.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        }
        ]
      },
      {
        page_num: 5,
        type: "text",
        title: "5페이지",
        image: DIR + 'page_005.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: [],
        attached_label: "제문 보기",
        attached: [
        {
          id: "5-1",
          title: "5-1 : 제문",
          image: DIR + 'page_005-1.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "5-2",
          title: "5-2 : 제문",
          image: DIR + 'page_005-2.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "5-3",
          title: "5-3 : 제문",
          image: DIR + 'page_005-3.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "5-4",
          title: "5-4 : 제문",
          image: DIR + 'page_005-4.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        },
        {
          id: "5-5",
          title: "5-5 : 제문",
          image: DIR + 'page_005-5.png',
          hanja_text: ``,
          korean_translation: ``,
          annotations: []
        }
        ]
      },
      {
        page_num: 6,
        type: "text",
        title: "6페이지",
        image: DIR + 'page_006.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 7,
        type: "text",
        title: "7페이지",
        image: DIR + 'page_007.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 8,
        type: "text",
        title: "8페이지",
        image: DIR + 'page_008.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 9,
        type: "text",
        title: "9페이지",
        image: DIR + 'page_009.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 10,
        type: "text",
        title: "10페이지",
        image: DIR + 'page_010.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 11,
        type: "text",
        title: "11페이지",
        image: DIR + 'page_011.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 12,
        type: "text",
        title: "12페이지",
        image: DIR + 'page_012.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 13,
        type: "text",
        title: "13페이지",
        image: DIR + 'page_013.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 14,
        type: "text",
        title: "14페이지",
        image: DIR + 'page_014.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 15,
        type: "text",
        title: "15페이지",
        image: DIR + 'page_015.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 16,
        type: "text",
        title: "16페이지",
        image: DIR + 'page_016.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 17,
        type: "text",
        title: "17페이지",
        image: DIR + 'page_017.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 18,
        type: "text",
        title: "18페이지",
        image: DIR + 'page_018.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 19,
        type: "text",
        title: "19페이지",
        image: DIR + 'page_019.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 20,
        type: "text",
        title: "20페이지",
        image: DIR + 'page_020.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 21,
        type: "text",
        title: "21페이지",
        image: DIR + 'page_021.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 22,
        type: "text",
        title: "22페이지",
        image: DIR + 'page_022.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 23,
        type: "text",
        title: "23페이지",
        image: DIR + 'page_023.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 24,
        type: "text",
        title: "24페이지",
        image: DIR + 'page_024.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 25,
        type: "text",
        title: "25페이지",
        image: DIR + 'page_025.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 26,
        type: "text",
        title: "26페이지",
        image: DIR + 'page_026.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 27,
        type: "text",
        title: "27페이지",
        image: DIR + 'page_027.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 28,
        type: "text",
        title: "28페이지",
        image: DIR + 'page_028.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 29,
        type: "text",
        title: "29페이지",
        image: DIR + 'page_029.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 30,
        type: "text",
        title: "30페이지",
        image: DIR + 'page_030.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 31,
        type: "text",
        title: "31페이지",
        image: DIR + 'page_031.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 32,
        type: "text",
        title: "32페이지",
        image: DIR + 'page_032.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 33,
        type: "text",
        title: "33페이지",
        image: DIR + 'page_033.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 34,
        type: "text",
        title: "34페이지",
        image: DIR + 'page_034.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 35,
        type: "text",
        title: "35페이지",
        image: DIR + 'page_035.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 36,
        type: "text",
        title: "36페이지",
        image: DIR + 'page_036.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 37,
        type: "text",
        title: "37페이지",
        image: DIR + 'page_037.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 38,
        type: "text",
        title: "38페이지",
        image: DIR + 'page_038.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 39,
        type: "text",
        title: "39페이지",
        image: DIR + 'page_039.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 40,
        type: "text",
        title: "40페이지",
        image: DIR + 'page_040.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 41,
        type: "text",
        title: "41페이지",
        image: DIR + 'page_041.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 42,
        type: "text",
        title: "42페이지",
        image: DIR + 'page_042.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 43,
        type: "text",
        title: "43페이지",
        image: DIR + 'page_043.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 44,
        type: "text",
        title: "44페이지",
        image: DIR + 'page_044.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 45,
        type: "text",
        title: "45페이지",
        image: DIR + 'page_045.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 46,
        type: "text",
        title: "46페이지",
        image: DIR + 'page_046.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 47,
        type: "text",
        title: "47페이지",
        image: DIR + 'page_047.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 48,
        type: "text",
        title: "48페이지",
        image: DIR + 'page_048.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 49,
        type: "text",
        title: "49페이지",
        image: DIR + 'page_049.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 50,
        type: "text",
        title: "50페이지",
        image: DIR + 'page_050.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 51,
        type: "text",
        title: "51페이지",
        image: DIR + 'page_051.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 52,
        type: "text",
        title: "52페이지",
        image: DIR + 'page_052.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 53,
        type: "text",
        title: "53페이지",
        image: DIR + 'page_053.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 54,
        type: "text",
        title: "54페이지",
        image: DIR + 'page_054.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 55,
        type: "text",
        title: "55페이지",
        image: DIR + 'page_055.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 56,
        type: "text",
        title: "56페이지",
        image: DIR + 'page_056.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 57,
        type: "text",
        title: "57페이지",
        image: DIR + 'page_057.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 58,
        type: "text",
        title: "58페이지",
        image: DIR + 'page_058.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 59,
        type: "text",
        title: "59페이지",
        image: DIR + 'page_059.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 60,
        type: "text",
        title: "60페이지",
        image: DIR + 'page_060.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 61,
        type: "text",
        title: "61페이지",
        image: DIR + 'page_061.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 62,
        type: "text",
        title: "62페이지",
        image: DIR + 'page_062.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 63,
        type: "text",
        title: "63페이지",
        image: DIR + 'page_063.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 64,
        type: "text",
        title: "64페이지",
        image: DIR + 'page_064.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 65,
        type: "text",
        title: "65페이지",
        image: DIR + 'page_065.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 66,
        type: "text",
        title: "66페이지",
        image: DIR + 'page_066.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 67,
        type: "text",
        title: "67페이지",
        image: DIR + 'page_067.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 68,
        type: "text",
        title: "68페이지",
        image: DIR + 'page_068.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 69,
        type: "text",
        title: "69페이지",
        image: DIR + 'page_069.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 70,
        type: "text",
        title: "70페이지",
        image: DIR + 'page_070.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 71,
        type: "text",
        title: "71페이지",
        image: DIR + 'page_071.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 72,
        type: "text",
        title: "72페이지",
        image: DIR + 'page_072.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 73,
        type: "text",
        title: "73페이지",
        image: DIR + 'page_073.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 74,
        type: "text",
        title: "74페이지",
        image: DIR + 'page_074.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 75,
        type: "text",
        title: "75페이지",
        image: DIR + 'page_075.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 76,
        type: "text",
        title: "76페이지",
        image: DIR + 'page_076.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 77,
        type: "text",
        title: "77페이지",
        image: DIR + 'page_077.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 78,
        type: "text",
        title: "78페이지",
        image: DIR + 'page_078.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 79,
        type: "text",
        title: "79페이지",
        image: DIR + 'page_079.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 80,
        type: "text",
        title: "80페이지",
        image: DIR + 'page_080.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 81,
        type: "text",
        title: "81페이지",
        image: DIR + 'page_081.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 82,
        type: "text",
        title: "82페이지",
        image: DIR + 'page_082.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 83,
        type: "text",
        title: "83페이지",
        image: DIR + 'page_083.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 84,
        type: "text",
        title: "84페이지",
        image: DIR + 'page_084.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 85,
        type: "text",
        title: "85페이지",
        image: DIR + 'page_085.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 86,
        type: "text",
        title: "86페이지",
        image: DIR + 'page_086.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 87,
        type: "text",
        title: "87페이지",
        image: DIR + 'page_087.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 88,
        type: "text",
        title: "88페이지",
        image: DIR + 'page_088.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 89,
        type: "text",
        title: "89페이지",
        image: DIR + 'page_089.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 90,
        type: "text",
        title: "90페이지",
        image: DIR + 'page_090.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 91,
        type: "text",
        title: "91페이지",
        image: DIR + 'page_091.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 92,
        type: "text",
        title: "92페이지",
        image: DIR + 'page_092.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 93,
        type: "text",
        title: "93페이지",
        image: DIR + 'page_093.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 94,
        type: "text",
        title: "94페이지",
        image: DIR + 'page_094.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 95,
        type: "text",
        title: "95페이지",
        image: DIR + 'page_095.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 96,
        type: "text",
        title: "96페이지",
        image: DIR + 'page_096.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 97,
        type: "text",
        title: "97페이지",
        image: DIR + 'page_097.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 98,
        type: "text",
        title: "98페이지",
        image: DIR + 'page_098.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 99,
        type: "text",
        title: "99페이지",
        image: DIR + 'page_099.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 100,
        type: "text",
        title: "100페이지",
        image: DIR + 'page_100.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 101,
        type: "text",
        title: "101페이지",
        image: DIR + 'page_101.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 102,
        type: "text",
        title: "102페이지",
        image: DIR + 'page_102.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 103,
        type: "text",
        title: "103페이지",
        image: DIR + 'page_103.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      },
      {
        page_num: 104,
        type: "text",
        title: "104페이지",
        image: DIR + 'page_104.png',
        hanja_text: ``,
        korean_translation: ``,
        annotations: []
      }
    ]
  };
})();
