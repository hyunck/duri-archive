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
      hanja_text: `[[지명:斗里]] [[인물:金圭夏]] 收`,
      korean_translation: `[[지명:두리(斗里)]] [[인물:김규하(金圭夏)]] 받음(收)`,
      annotations: []
    },
    {
      page_num: 2,
      type: "text",
      title: "2면 : 봉투 뒷면",
      image: "images/김제필 서간/page_02.png",
      hanja_text: `[[지명:笠岩里]] [[인물:金濟弼]]`,
      korean_translation: `[[지명:입암리(笠岩里)]] [[인물:김제필(金濟弼)]]`,
      annotations: []
    },
    {
      page_num: 3,
      type: "text",
      title: "3면 : 서간",
      image: "images/김제필 서간/page_03.png",
      hanja_text: `拜啓 時下 嚴寒之候에 尊座 氣體 益益 康寧하심을 仰祝하오며, 陳者 小生 面書記 在職中 公私共 多大의 御指導와 庇護를 蒙한 事는 記憶이 日新하옵고 感佩에 常深하던바, 今回 尙且 鄭重한 紀念品으로써 御惠贈의 榮을 辱케하심은 至極 感賀하와 不知攸謝로소이다. 本品은 永久히 傳家의 寶로 하야 芳志의 萬一을 感銘하겟사오며, 尊候 循時 壯健하심을 拜手 伏祝하옵나이다.
草草 敬具

大正十三年 一月 二十九日
                    [[인물:金濟弼]] 頓首
[[인물:金圭夏]] 殿`,
      korean_translation: `삼가 아룁니다. 요즘 같은 혹독한 추위에 존좌(尊座)께서는 기체 더욱 강녕하시기를 우러러 축원합니다.

아뢸 말씀은, 소생이 면서기로 재직하는 동안 공적으로나 사적으로나 크나큰 지도와 비호를 입었던 일은 날이 갈수록 기억이 새롭고 감사한 마음이 늘 깊었습니다. 그런데 이번에 또다시 정중한 기념품을 보내주시는 영광을 베풀어 주시니, 지극히 감사하여 어떻게 사례해야 할지 모르겠습니다.

이 물건은 영구히 집안의 보배로 삼아, 베풀어 주신 뜻의 만분의 일이나마 마음에 새기겠습니다. 존체 늘 강건하시기를 두 손 모아 엎드려 축원합니다.

이만 줄이며 삼가 올립니다.

대정 13년(1924) 1월 29일 [[인물:김제필]] 올림
[[인물:김규하]] 귀하`,
      annotations: []
    }
  ]
};
