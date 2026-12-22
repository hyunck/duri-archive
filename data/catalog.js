const CATALOG = [

  // ── 종중 기록 ────────────────────────────────────────────
  {
    id: "jongga-1930",
    call_number: "KJ-1930-001",
    title_hanja: "宗家實錄",
    title_korean: "종가실록",
    author: "김규하 (金圭夏)",
    year: "1930",
    year_display: "소화 5년(1930) 경오",
    category: "종중 기록",
    digitized: true,
    total_pages: 38,
    digitized_pages: 19,
    // 1冊
    classification: "史部 雜史類",
    summary: "소화 5년(1930년) 종손 김규하가 편찬한 경주김씨 상촌공파 두리종중의 내력과 역대 종손의 행적을 기록한 종가 실록."
  },
  {
    id: "hwasu",
    title_hanja: "花樹會",
    title_korean: "화수회",
    author: "종중 (宗中)",
    year: "",
    year_display: "1895년~1925년",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-화수회.html",
    classification: "史部 雜史類"
  },
  {
    id: "buwi-rok",
    title_hanja: "賻慰錄",
    title_korean: "부위록",
    author: "미상",
    year: "1956",
    year_display: "1956년",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-부위록.html",
    classification: "史部 雜史類"
  },
  {
    id: "myeongmun-1913",
    call_number: "KJ-1913-001",
    title_hanja: "大正二年一月十五日明文",
    title_korean: "대정 2년 1월 15일 명문",
    author: "종중 (宗中)",
    year: "1913",
    year_display: "대정 2년(1913)",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-대정2년명문.html",
    total_pages: 2,
    digitized_pages: 2,
    summary: "대정 2년(1913) 두리 문중이 종인 김동건(金東建)·김홍렬(金鴻烈)에게 발급한 논 환퇴(還退) 조건부 명문 2장.",
    classification: "史部 政書類"
  },
  {
    id: "jangdugok-hyanghwagyecheop",
    call_number: "KJ-JDG-001",
    title_hanja: "長斗谷香火契帖",
    title_korean: "장두곡향화계첩",
    author: "종중 (宗中)",
    year: "1929",
    year_display: "1929년 11월",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-장두곡향화계첩.html",
    total_pages: 30,
    digitized_pages: 1,
    classification: "史部 雜史類"
  },
  {
    id: "seonjo-saengnyeon-1931",
    call_number: "KJ-1931-001",
    title_hanja: "先祖生年及死亡年兆其他事蹟",
    title_korean: "선조생년급사망년조기타사적",
    author: "김규하 (金圭夏)",
    year: "1931",
    year_display: "소화 6년(1931)",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-선조생년급사망년조기타사적.html",
    total_pages: 10,
    digitized_pages: 0,
    classification: "史部 雜史類"
  },
  {
    id: "seodanggye",
    call_number: "KJ-SDG-001",
    title_hanja: "書堂契",
    title_korean: "서당계",
    author: "종중 (宗中)",
    year: "",
    year_display: "미상",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-서당계.html",
    total_pages: 20,
    digitized_pages: 0,
    classification: "史部 雜史類"
  },
  {
    id: "gyeongtong",
    call_number: "KJ-GYT-001",
    title_hanja: "敬通",
    title_korean: "경통",
    author: "김성제 (金聖濟)",
    year: "",
    year_display: "미상",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-경통.html",
    total_pages: 3,
    digitized_pages: 0,
    classification: "史部 雜史類"
  },
  {
    id: "mansarok",
    call_number: "KJ-MSR-001",
    title_hanja: "輓詞錄",
    title_korean: "만사록",
    author: "미상",
    year: "",
    year_display: "미상",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-만사록.html",
    total_pages: 20,
    digitized_pages: 0,
    classification: "集部 總集類"
  },
  {
    id: "saheonseo",
    call_number: "KJ-SHS-001",
    title_hanja: "思軒序",
    title_korean: "사헌서",
    author: "미상",
    year: "",
    year_display: "미상",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-사헌서.html",
    total_pages: 3,
    digitized_pages: 0,
    classification: "集部 序跋類"
  },
  {
    id: "imsin-diary", // 필사본 3면
    title_hanja: "壬申年 臘月 日記",
    title_korean: "임신년 섣달 일기",
    author: "김규하 (金圭夏)",
    year: "1932",
    year_display: "1932년 음력 12월",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-임신년섣달일기.html",
    total_pages: 3,
    classification: "史部 傳記類"
  },
  {
    id: "eulmi-soji", // 낱장 1장 (전체 1면 + 부분 확대 2면)
    title_hanja: "乙未年 五月 廣津 崔士順 債務件 所志",
    title_korean: "을미년 5월 광진 최사순 채무건 소지",
    author: "김주형(金胄衡) 추정",
    year: "1835",
    year_display: "1835년 추정",
    category: "관부문서",
    digitized: true,
    detail_url: "detail-을미년5월광진최사순채무건소지.html",
    total_pages: 3,
    classification: "史部 政書類"
  },
  {
    id: "cheolho-taegil",
    call_number: "KJ-CHT-001",
    title_hanja: "葬事擇日記",
    title_korean: "김철호 장사 택일기",
    author: "미상",
    year: "",
    year_display: "미상",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-김철호장사택일기.html",
    total_pages: 1,
    digitized_pages: 0,
    classification: "子部 術數類"
  },
  {
    id: "hwasu2", // 미상
    title_hanja: "花樹會",
    title_korean: "화수회",
    author: "종중 (宗中)",
    year: "",
    year_display: "1926년~1955년",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-화수회2.html",
    total_pages: 104,
    classification: "史部 雜史類"
  },
  {
    id: "japchocheak", // 미상
    title_hanja: "雜抄冊",
    title_korean: "잡초책",
    author: "미상",
    year: "",
    year_display: "미상",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-잡초책.html",
    total_pages: 70,
    classification: "子部 雜家類"
  },
  {
    id: "myeonokdaek-chibu", // 미상
    title_hanja: "綿玉宅置付",
    title_korean: "면옥댁치부",
    call_number: "KJ-MOCB-001",
    author: "면옥치댁 (綿玉峙宅)",
    year: "",
    year_display: "1923년~1932년",
    category: "종중 기록",
    digitized: true,
    detail_url: "detail-면옥댁치부.html",
    total_pages: 32,
    digitized_pages: 0,
    classification: "史部 雜史類"
  },
  {
    id: "munhyeonrok",
    title_hanja: "東國文獻錄",
    title_korean: "동국문헌록",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 雜史類"
  },

  // ── 호구문서·관부문서·시권 ──────────────────────────────────────────
  {
    id: "junjuhoju-1828",
    title_hanja: "金胄衡準戶口, 1828",
    title_korean: "김주형준호구",
    author: "김주형 (金胄衡)",
    year: "1828",
    year_display: "도광 8년(1828)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형준호구(1828).html",
    classification: "史部 政書類"
  },
  {
    id: "junjuhoju-1831",
    title_hanja: "金胄衡準戶口, 1831",
    title_korean: "김주형준호구",
    author: "김주형 (金胄衡)",
    year: "1831",
    year_display: "도광 11년(1831)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형준호구(1831).html",
    classification: "史部 政書類"
  },
  {
    id: "junjuhoju-1834",
    title_hanja: "金胄衡準戶口, 1834",
    title_korean: "김주형준호구",
    author: "김주형 (金胄衡)",
    year: "1834",
    year_display: "도광 14년(1834)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형준호구(1834).html",
    classification: "史部 政書類"
  },
  {
    id: "junjuhoju-1843",
    title_hanja: "金胄衡準戶口, 1843",
    title_korean: "김주형준호구",
    author: "김주형 (金胄衡)",
    year: "1843",
    year_display: "도광 23년(1843)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형준호구(1843).html",
    classification: "史部 政書類"
  },
  {
    id: "junjuhoju-1849",
    title_hanja: "金胄衡準戶口, 1849",
    title_korean: "김주형준호구",
    author: "김주형 (金胄衡)",
    year: "1849",
    year_display: "도광 29년(1849)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형준호구(1849).html",
    classification: "史部 政書類"
  },
  {
    id: "junjuhoju-1855",
    title_hanja: "金胄衡準戶口, 1855",
    title_korean: "김주형준호구",
    author: "김주형 (金胄衡)",
    year: "1855",
    year_display: "함풍 5년(1855)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형준호구(1855).html",
    classification: "史部 政書類"
  },
  {
    id: "hoju-1855",
    title_hanja: "金胄衡戶口單子, 1855",
    title_korean: "김주형호구단자",
    author: "김주형 (金胄衡)",
    year: "1855",
    year_display: "함풍 5년(1855)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형호구단자(1855).html",
    classification: "史部 政書類"
  },
  {
    id: "junjuhoju-1858",
    title_hanja: "金胄衡準戶口, 1858",
    title_korean: "김주형준호구",
    author: "김주형 (金胄衡)",
    year: "1858",
    year_display: "함풍 8년(1858)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형준호구(1858).html",
    classification: "史部 政書類"
  },
  {
    id: "junjuhoju-1882",
    title_hanja: "金致聲準戶口, 1882",
    title_korean: "김치성준호구",
    author: "김치성 (金致聲)",
    year: "1882",
    year_display: "광서 8년(1882)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김치성준호구(1882).html",
    classification: "史部 政書類"
  },
  {
    id: "junhoju-1861",
    title_hanja: "金胄衡準戶口, 1861",
    title_korean: "김주형준호구",
    suffix: " 1",
    author: "김주형 (金胄衡)",
    year: "1861",
    year_display: "함풍 11년(1861)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형준호구1(1861).html",
    classification: "史部 政書類"
  },
  {
    id: "junjuhoju-1861-2",
    title_hanja: "金胄衡準戶口, 1861",
    title_korean: "김주형준호구",
    suffix: " 2",
    author: "김주형 (金胄衡)",
    year: "1861",
    year_display: "함풍 11년(1861)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김주형준호구2(1861).html",
    classification: "史部 政書類"
  },
  {
    id: "takyeong-1870",
    title_hanja: "金鐸永準戶口, 1870",
    title_korean: "김탁영준호구",
    author: "김탁영 (金鐸永)",
    year: "1870",
    year_display: "동치 9년(1870)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김탁영준호구(1870).html",
    classification: "史部 政書類"
  },
  {
    id: "takyeong-1873",
    title_hanja: "金鐸永準戶口, 1873",
    title_korean: "김탁영준호구",
    author: "김탁영 (金鐸永)",
    year: "1873",
    year_display: "동치 12년(1873)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김탁영준호구(1873).html",
    classification: "史部 政書類"
  },
  {
    id: "gukseong-1876",
    title_hanja: "金國聲準戶口, 1876",
    title_korean: "김국성준호구",
    author: "김국성 (金國聲)",
    year: "1876",
    year_display: "광서 2년(1876)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김국성준호구(1876).html",
    classification: "史部 政書類"
  },
  {
    id: "takyeong-1876",
    title_hanja: "金鐸永準戶口, 1876",
    title_korean: "김탁영준호구",
    author: "김탁영 (金鐸永)",
    year: "1876",
    year_display: "광서 2년(1876)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김탁영준호구(1876).html",
    classification: "史部 政書類"
  },
  {
    id: "takyeong-1879",
    title_hanja: "金鐸永準戶口, 1879",
    title_korean: "김탁영준호구",
    author: "김탁영 (金鐸永)",
    year: "1879",
    year_display: "광서 5년(1879)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김탁영준호구(1879).html",
    classification: "史部 政書類"
  },
  {
    id: "takyeong-1882",
    title_hanja: "金鐸永準戶口, 1882",
    title_korean: "김탁영준호구",
    author: "김탁영 (金鐸永)",
    year: "1882",
    year_display: "광서 8년(1882)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김탁영준호구(1882).html",
    classification: "史部 政書類"
  },
  {
    id: "takyeong-1885",
    title_hanja: "金鐸永準戶口, 1885",
    title_korean: "김탁영준호구",
    author: "김탁영 (金鐸永)",
    year: "1885",
    year_display: "광서 11년(1885)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김탁영준호구(1885).html",
    classification: "史部 政書類"
  },
  {
    id: "takyeong-1888",
    title_hanja: "金鐸永準戶口, 1888",
    title_korean: "김탁영준호구",
    author: "김탁영 (金鐸永)",
    year: "1888",
    year_display: "광서 14년(1888)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김탁영준호구(1888).html",
    classification: "史部 政書類"
  },
  {
    id: "takyeong-1891",
    title_hanja: "金鐸永準戶口, 1891",
    title_korean: "김탁영준호구",
    author: "김탁영 (金鐸永)",
    year: "1891",
    year_display: "광서 17년(1891)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김탁영준호구(1891).html",
    classification: "史部 政書類"
  },
  {
    id: "takyeong-1894",
    title_hanja: "金鐸永準戶口, 1894",
    title_korean: "김탁영준호구",
    author: "김탁영 (金鐸永)",
    year: "1894",
    year_display: "광서 20년(1894)",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-김탁영준호구(1894).html",
    classification: "史部 政書類"
  },
  {
    id: "hojeok-yangyang", // 미상
    title_hanja: "江原道襄陽郡縣南面戶籍",
    title_korean: "강원도 양양군 현남면 호적",
    call_number: "KJ-HJYY-001",
    author: "김탁영(金鐸永) 외 5인",
    year: "1897",
    year_display: "1897년~1906년",
    category: "호구문서",
    digitized: true,
    detail_url: "detail-강원도양양군현남면호적.html",
    total_pages: 15,
    digitized_pages: 0,
    // 15張
    classification: "史部 政書類"
  },
  {
    id: "jeondap-1903", // 미상
    title_hanja: "大韓帝國 田畓官契",
    title_korean: "대한제국 전답관계",
    author: "미상",
    year: "1903",
    year_display: "광무 7년(1903)",
    category: "관부문서",
    digitized: false,
    // 15張
    classification: "史部 政書類"
  },
  {
    id: "sigyeon", // 미상
    title_hanja: "試券",
    title_korean: "조선후기 시권",
    author: "미상",
    year: "",
    year_display: "조선 후기",
    category: "시권",
    digitized: false,
    classification: "集部"
  },

  {
    id: "byeoksamun-bu",
    title_hanja: "闢四門有天下一家氣象 賦",
    title_korean: "벽사문유천하일가기상 부",
    author: "미상",
    year: "",
    year_display: "미상",
    category: "시권",
    digitized: true,
    detail_url: "detail-벽사문유천하일가기상부.html",
    classification: "集部"
  },
    {
    id: "jise-myeonggi", // 필사본
    title_hanja: "地稅名寄帳 斗里",
    title_korean: "지세명기장 두리",
    author: "미상",
    year: "",
    year_display: "근대기",
    category: "관부문서",
    digitized: true,
    detail_url: "detail-지세명기장두리.html",
    classification: "史部 政書類"
  },
  {
    id: "gyeongui-1", // 필사본
    title_hanja: "經義問對",
    title_korean: "경의문대",
    author: "김규하 (金圭夏)",
    year: "1900",
    year_display: "광무 4년(1900)",
    category: "시권",
    digitized: true,
    detail_url: "detail-경의문대(김규하).html",
    total_pages: 64,
    note: "幼學 金圭夏 年二十 本慶州 居襄陽 기재. 붉은 글씨 次上 표기. 시권(試券) — 과거 시험지.",
    classification: "經部 總經類"
  },
  {
    id: "jeonryeong-1906",
    call_number: "KJ-GJR-001",
    title_hanja: "光武十年 經義問對 傳令",
    title_korean: "광무 10년 경의문대 전령",
    author: "관(官)",
    year: "1906",
    year_display: "광무 10년(1906)",
    category: "관부문서",
    digitized: true,
    detail_url: "detail-광무10년경의문대전령.html",
    total_pages: 1,
    digitized_pages: 0,
    note: "낱장 자체는 연대 미상의 경의문대에 끼워져 있었다.",
    classification: "史部 政書類"
  },
  {
    id: "gyeongui-2", // 필사본
    title_hanja: "經義問對",
    title_korean: "경의문대",
    author: "미상",
    year: "",
    year_display: "조선 말기",
    category: "시권",
    digitized: false,
    note: "이름·붉은 글씨 없음. 과거 시험지 또는 모범 답안 추정.",
    classification: "經部 總經類"
  },

  // ── 족보 ────────────────────────────────────────────────
  {
    id: "gyerim-pabo", // 미상
    title_hanja: "慶州金氏派譜",
    title_korean: "경주김씨파보",
    author: "미상",
    year: "",
    year_display: "1883~1889년 추정",
    category: "족보",
    digitized: false,
    classification: "史部 譜牒類"
  },
  {
    id: "donggukmansengbo", // 미상
    title_hanja: "東國萬姓譜",
    title_korean: "동국만성보",
    author: "미상",
    year: "",
    year_display: "",
    category: "유서류",
    digitized: false,
    classification: "史部 譜牒類"
  },
  {
    id: "gyeongju-dongwon", // 미상
    title_hanja: "慶州金氏同源錄舊序",
    title_korean: "경주김씨동원록구서 : 갑오보 서문",
    author: "미상",
    year: "",
    year_display: "",
    category: "족보",
    digitized: false,
    classification: "史部 譜牒類"
  },

  // ── 사서·전기 ────────────────────────────────────────────
  {
    id: "donggukyeokdae-1901", // 인쇄본
    call_number: "KJ-DGYS-001",
    title_hanja: "東國歷代史略",
    title_korean: "동국역대사략",
    suffix: " 권1",
    author: "미상",
    year: "",
    year_display: "미상",
    category: "사서·전기",
    digitized: true,
    detail_url: "detail-동국역대사략권1.html",
    total_pages: 30,
    digitized_pages: 0,
    // 卷一
    classification: "史部 編年類"
  },
  {
    id: "tongam", // 미상
    title_hanja: "通鑑",
    title_korean: "통감",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    // 卷8·卷14
    classification: "史部 編年類"
  },
  {
    id: "haedong-yeoksa", // 미상
    title_hanja: "海東繹史",
    title_korean: "해동역사",
    author: "한치윤 (韓致奫)",
    year: "",
    year_display: "순조 연간(19세기 초)",
    category: "사서·전기",
    digitized: false,
    // 第2冊
    classification: "史部 雜史類"
  },
  {
    id: "donggukyeokdae-chongmok", // 미상
    title_hanja: "東國歷代總目",
    title_korean: "동국역대총목",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 編年類"
  },
  {
    id: "jingbirok", // 미상
    title_hanja: "懲毖錄",
    title_korean: "징비록",
    author: "류성룡 (柳成龍)",
    year: "",
    year_display: "조선 중기",
    category: "사서·전기",
    digitized: false,
    classification: "史部 雜史類"
  },
  {
    id: "cheongseong-gajeon", // 필사본
    title_hanja: "淸城家傳",
    title_korean: "청성가전",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 傳記類"
  },
  {
    id: "toegye-eonhaengrok", // 미상
    title_hanja: "退溪先生言行錄",
    title_korean: "퇴계선생언행록",
    author: "미상",
    year: "",
    year_display: "조선 후기",
    category: "사서·전기",
    digitized: false,
    // 4卷
    classification: "史部 傳記類"
  },
  {
    id: "yeollyeo-silgisul", // 인쇄본
    title_hanja: "燃藜室記述",
    title_korean: "연려실기술",
    author: "이긍익 (李肯翊)",
    year: "",
    year_display: "조선 후기",
    category: "사서·전기",
    digitized: false,
    // 1권; 3책(7~9권); 5책(13~15권)
    classification: "史部 雜史類"
  },
  {
    id: "dongguktongam", // 인쇄본
    title_hanja: "東國通鑑",
    title_korean: "동국통감",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 編年類"
  },

  // ── 경전·유학 ────────────────────────────────────────────
  {
    id: "yonghak-yeoni", // 미상
    title_hanja: "庸學演義",
    title_korean: "용학연의",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 四書類"
  },
  {
    id: "juyeok-eonhae", // 미상
    title_hanja: "周易諺解",
    title_korean: "주역언해",
    author: "미상",
    year: "",
    year_display: "조선 중기",
    category: "경전·유학",
    digitized: false,
    classification: "經部 易類"
  },
  {
    id: "juyeok-jeonui", // 미상
    title_hanja: "周易傳義大全",
    title_korean: "주역전의대전",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 易類"
  },
  {
    id: "daehak", // 미상
    title_hanja: "大學",
    title_korean: "대학",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 四書類"
  },
  {
    id: "yegyeong", // 미상
    title_hanja: "禮徑",
    title_korean: "예경",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "gyeongmong-yogyeol", // 미상
    title_hanja: "擊蒙要訣",
    title_korean: "격몽요결",
    author: "이이 (李珥)",
    year: "1577",
    year_display: "선조 10년(1577) 간본",
    category: "경전·유학",
    digitized: false,
    classification: "子部 儒家類"
  },
  {
    id: "gyemong-pyeon", // 필사본
    title_hanja: "啓蒙篇",
    title_korean: "계몽편",
    author: "김찬호 (金燦鎬)",
    year: "1947",
    year_display: "1947년",
    category: "경전·유학",
    digitized: false,
    classification: "子部 儒家類"
  },
  {
    id: "sohak-jipju", // 미상
    title_hanja: "小學諸家集註",
    title_korean: "소학제가집주",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    // 5卷
    classification: "經部 四書類"
  },
  {
    id: "hunmong-jahoe", // 미상
    title_hanja: "訓蒙字會",
    title_korean: "훈몽자회",
    author: "최세진 (崔世珍)",
    year: "1527",
    year_display: "중종 22년(1527) 간본",
    category: "경전·유학",
    digitized: false,
    classification: "子部 小學類"
  },
  {
    id: "jungyong", // 필사본 1책 + 활자본 1책
    title_hanja: "中庸",
    title_korean: "중용",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    // 필사본 1책·활자본 1책
    classification: "經部 四書類"
  },
  {
    id: "seojeon-daejeon", // 활자본
    title_hanja: "書傳大全",
    title_korean: "서전대전",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    // 卷4·卷10
    classification: "經部 書類"
  },
  {
    id: "seojeon-eonhae", // 필사본
    title_hanja: "書傳諺解",
    title_korean: "서전언해",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 書類"
  },
  {
    id: "chunchu-jwajeon", // 인쇄본
    title_hanja: "春秋左傳",
    title_korean: "춘추좌전",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    // 卷9~11·卷25
    classification: "經部 春秋類"
  },
  {
    id: "yegi", // 인쇄본
    title_hanja: "禮記",
    title_korean: "예기",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    // 卷5·卷14~15
    classification: "經部 禮類"
  },
  {
    id: "sangseobojeon", // 인쇄본
    title_hanja: "尙書補傳",
    title_korean: "상서보전",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 書類"
  },
  {
    id: "sohakhae", // 인쇄본
    title_hanja: "小學解",
    title_korean: "소학해",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 四書類"
  },
  {
    id: "garye-jeunghae", // 인쇄본
    title_hanja: "家禮增解",
    title_korean: "가례증해",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "sarye-pyeonnam", // 인쇄본
    title_hanja: "四禮便覽",
    title_korean: "사례편람",
    author: "미상",
    year: "",
    year_display: "조선 후기",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "noneo-yeoni", // 필사본
    title_hanja: "論語演義",
    title_korean: "논어연의",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 四書類"
  },
  {
    id: "noneo-eonhae", // 필사본
    title_hanja: "論語諺解",
    title_korean: "논어언해",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 四書類"
  },
  {
    id: "maengja-yeoni", // 필사본
    title_hanja: "孟子演義",
    title_korean: "맹자연의",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 四書類"
  },
  {
    id: "maengja-jipju", // 인쇄본
    title_hanja: "孟子集註大全",
    title_korean: "맹자집주대전",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 四書類"
  },
  {
    id: "maenghae", // 활자본
    title_hanja: "孟解",
    title_korean: "맹해 (맹자언해)",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 四書類"
  },
  {
    id: "maengja", // 활자본
    title_hanja: "孟子",
    title_korean: "맹자",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 四書類"
  },
  {
    id: "sijeon-daejeon", // 활자본
    title_hanja: "詩傳大全",
    title_korean: "시전대전",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 詩類"
  },
  {
    id: "sigyeong-eonhae", // 활자본
    title_hanja: "詩經諺解",
    title_korean: "시경언해",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 詩類"
  },
  {
    id: "iryun-haengsildo", // 활자본
    title_hanja: "二倫行實圖",
    title_korean: "이륜행실도",
    author: "미상",
    year: "",
    year_display: "조선 중기",
    category: "경전·유학",
    digitized: false,
    classification: "子部 儒家類"
  },
  {
    id: "cheonjamun", // 필사본
    title_hanja: "千字文",
    title_korean: "천자문",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "子部 小學類"
  },

  // ── 문집·기문 ────────────────────────────────────────────
  {
    id: "yeongbindaegi",
    title_hanja: "迎賓臺記",
    title_korean: "영빈대기",
    author: "파산(坡山) 윤두병(尹斗炳)",
    year: "1924",
    year_display: "1924년",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-영빈대기.html",
    classification: "集部 記類"
  },
  {
    id: "dusanjeongi",
    title_hanja: "斗山亭記",
    title_korean: "두산정기",
    author: "최대수 (崔大洙)",
    year: "1930",
    year_display: "경오(1930)",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-두산정기.html",
    classification: "集部 記類"
  },
  {
    id: "mundan",
    title_hanja: "文丹",
    title_korean: "문단",
    author: "미상",
    year: "",
    year_display: "미상",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-문단.html",
    classification: "集部 總集類"
  },
  {
    id: "sangnyangmun-1880",
    title_hanja: "金鐸永家屋上樑文",
    title_korean: "김탁영가옥상량문",
    author: "미상",
    year: "1880",
    year_display: "광서 6년(1880)",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-김탁영가옥상량문.html",
    classification: "集部 記類"
  },
  {
    id: "sangnyangmun-1901",
    title_hanja: "奠祀廳上樑文",
    title_korean: "전사청상량문",
    author: "경헌(敬軒) 최영훈(崔永勳)",
    year: "1901",
    year_display: "광무 5년(1901)",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-전사청상량문.html",
    classification: "集部 記類"
  },
    {
    id: "hanhweonrok", // 미상
    title_hanja: "寒喧錄 簡牘",
    title_korean: "한훤록 간독",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    // 卷之乾
    classification: "集部 別集類"
  },
  {
    id: "bangye-jip", // 미상
    title_hanja: "半溪集",
    title_korean: "반계집",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "seosa-asong", // 미상
    title_hanja: "書社雅誦",
    title_korean: "서사아송",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    classification: "集部 總集類"
  },
  {
    id: "togwan-chil", // 미상
    title_hanja: "吐觀 - 七言李白",
    title_korean: "토관 - 칠언이백",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    classification: "集部 總集類"
  },
  {
    id: "duyul", // 필사본
    title_hanja: "杜律",
    title_korean: "두율",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    classification: "集部 總集類"
  },
  {
    id: "haseok-gwanseorok", // 미상
    title_hanja: "霞石謾稿 關西錄",
    title_korean: "하석만고 관서록",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "gandok-jeongnyo", // 미상
    title_hanja: "簡牘精要",
    title_korean: "간독정요",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    classification: "集部 總集類"
  },
  {
    id: "eobusa", // 필사본
    title_hanja: "漁父辭 外",
    title_korean: "어부사 외",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    note: "책 제목 없음. 어부사(漁父辭), 추월행(秋月行) 등 여러 글 수록.",
    classification: "集部 總集類"
  },
  {
    id: "samunjip", // 필사본
    title_hanja: "三雲集",
    title_korean: "삼운집",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "sagye-jeonseo-sok-4", // 인쇄본
    title_hanja: "沙溪先生全書續 卷之四",
    title_korean: "사계선생전서속 권4",
    author: "김장생 (金長生)",
    year: "1923",
    year_display: "1923년 판권지 (대정 12년)",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-사계선생전서속권4.html",
    classification: "集部 別集類"
  },
  {
    id: "sagye-jeonseo", // 인쇄본
    title_hanja: "沙溪全書",
    title_korean: "사계전서",
    author: "김장생 (金長生)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    // 1·3·5·9·10·19·22·24책
    classification: "集部 別集類"
  },
  {
    id: "okrumong", // 인쇄본
    title_hanja: "懸吐 玉樓夢",
    title_korean: "현토 옥루몽",
    author: "남영로 (南永魯)",
    year: "",
    year_display: "조선 말기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 小說類"
  },
  {
    id: "togwan-pilsa", // 필사본 2책
    title_hanja: "吐觀",
    title_korean: "토관",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: false,
    // 2冊 (토관 - 칠언이백 인쇄본과 별개)
    classification: "集部 總集類"
  },
  {
    id: "songja-daejeon", // 활자본
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },

  {
    id: "dunam-yusan", // 필사본 1冊
    title_hanja: "遯庵先生遺蹟 逰山錄",
    title_korean: "둔암선생유적 유산록",
    author: "미상",
    year: "",
    year_display: "",
    category: "문집·기문",
    digitized: true,
    detail_url: "detail-둔암선생유적유산록.html",
    note: "갑오보(甲午譜) 서문 책의 맨 뒷장에 끼워져 있던 문서.",
    classification: "集部 別集類"
  },

  // ── 의서 ─────────────────────────────────────────────────
  {
    id: "chimgu-gyeongheombang",
    call_number: "KJ-CGHB-001",
    title_hanja: "鍼灸經驗方",
    title_korean: "침구경험방",
    author: "미상",
    year: "",
    year_display: "",
    category: "의서",
    digitized: true,
    detail_url: "detail-침구경험방.html",
    total_pages: 40,
    digitized_pages: 1,
    classification: "子部 醫家類"
  },
  {
    id: "bangyak-hapyeon", // 미상
    title_hanja: "方藥合編",
    title_korean: "방약합편",
    author: "미상",
    year: "",
    year_display: "조선 말기",
    category: "의서",
    digitized: false,
    classification: "子部 醫家類"
  },
  {
    id: "jeungbo-baekbyeong", // 미상
    title_hanja: "增補百病辨證錄",
    title_korean: "증보백병변증록",
    author: "미상",
    year: "",
    year_display: "",
    category: "의서",
    digitized: false,
    // 卷1~4
    classification: "子部 醫家類"
  },
  {
    id: "jeungbo-danbang", // 미상
    title_hanja: "增補單方新編",
    title_korean: "증보단방신편",
    author: "미상",
    year: "",
    year_display: "",
    category: "의서",
    digitized: false,
    classification: "子部 醫家類"
  },
  {
    id: "jeungbo-byeonjungrok", // 인쇄본
    title_hanja: "增補辨證錄",
    title_korean: "증보변증록",
    author: "미상",
    year: "",
    year_display: "",
    category: "의서",
    digitized: false,
    // 卷7~13
    classification: "子部 醫家類"
  },
  {
    id: "jeungbo-yuyu", // 인쇄본
    title_hanja: "增補幼幼集成",
    title_korean: "증보유유집성",
    author: "미상",
    year: "",
    year_display: "",
    category: "의서",
    digitized: false,
    classification: "子部 醫家類"
  },
  {
    id: "dongibogam", // 인쇄본
    title_hanja: "東醫寶鑑",
    title_korean: "동의보감",
    author: "허준 (許浚)",
    year: "",
    year_display: "광해군 연간 이후 간본",
    category: "의서",
    digitized: false,
    // 上卷
    classification: "子部 醫家類"
  },

  // ── 풍수·도가 ────────────────────────────────────────────
  {
    id: "gungeulga",
    call_number: "KJ-GEG-001",
    title_hanja: "弓乙歌",
    title_korean: "궁을가",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: true,
    detail_url: "detail-궁을가.html",
    total_pages: 10,
    digitized_pages: 2,
    classification: "子部 道家類"
  },
  {
    id: "tonghyeonrok", // 미상
    title_hanja: "通玄錄",
    title_korean: "통현록",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    classification: "子部 術數類"
  },
  {
    id: "jiri-ogyeol", // 미상
    title_hanja: "地理五訣",
    title_korean: "지리오결",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    // 卷1~8
    classification: "子部 術數類"
  },
  {
    id: "yangtaek-samyo", // 미상
    title_hanja: "陽宅三要",
    title_korean: "양택삼요",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    // 卷1~4
    classification: "子部 術數類"
  },
  {
    id: "cheonmi-tongseo", // 미상
    title_hanja: "闡微通書",
    title_korean: "천미통서",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    classification: "子部 術數類"
  },
  {
    id: "isa-hyeonmu", // 미상
    title_hanja: "二師全書 玄武經",
    title_korean: "이사전서 현무경",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    classification: "子部 道家類"
  },
  {
    id: "namhwa-cholyao", // 미상
    title_hanja: "南華經撮要",
    title_korean: "남화경촬요",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    classification: "子部 道家類"
  },
  {
    id: "jeonggyo-jiri", // 인쇄본
    title_hanja: "精校人子須知",
    title_korean: "정교지리인자수지",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    classification: "子部 術數類"
  },
  {
    id: "hyeopgi-byeonbang", // 인쇄본
    title_hanja: "校精 協紀辨方書",
    title_korean: "교정 협기변방서",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    // 卷4~7·12~14·16~19·33~36
    classification: "子部 術數類"
  },
  {
    id: "manseoryeok", // 인쇄본
    title_hanja: "原本 萬歲曆",
    title_korean: "원본 만세력",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    classification: "子部 術數類"
  },
  {
    id: "sanri-japgi", // 필사본
    title_hanja: "山理雜記帳",
    title_korean: "산리잡기장",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    classification: "子部 術數類"
  },
  {
    id: "odu-tongseo", // 인쇄본
    title_hanja: "鰲頭通書大全",
    title_korean: "오두통서대전",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    classification: "子部 術數類"
  },

  {
    id: "yundo-24", // 목판본 낱장 1장
    detail_url: "detail-윤도.html",
    title_hanja: "輪圖",
    title_korean: "윤도",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: true,
    classification: "子部 術數類"
  },

  // ── 유서류 ───────────────────────────────────────────────
  {
    id: "samun-yuchwi", // 미상
    title_hanja: "事文類聚",
    title_korean: "사문유취",
    author: "미상",
    year: "",
    year_display: "",
    category: "유서류",
    digitized: false,
    // 乾
    classification: "子部 類書類"
  },
  {
    id: "jeonun-okpyeon", // 인쇄본
    title_hanja: "全韻玉篇",
    title_korean: "전운옥편",
    author: "미상",
    year: "",
    year_display: "조선 후기",
    category: "유서류",
    digitized: false,
    // 上·下卷
    classification: "子部 類書類"
  },
  {
    id: "gyujang-jeonun", // 활자본
    title_hanja: "奎章全韻單",
    title_korean: "규장전운단",
    author: "미상",
    year: "",
    year_display: "조선 후기",
    category: "유서류",
    digitized: false,
    note: "시 창작 시 운자 검색용 사전.",
    classification: "子部 類書類"
  },
  {
    id: "daedong-unbu", // 미상
    title_hanja: "大東韻府群玉",
    title_korean: "대동운부군옥",
    author: "미상",
    year: "",
    year_display: "조선 후기",
    category: "유서류",
    digitized: false,
    classification: "子部 類書類"
  },
  {
    id: "jeongo-daebang", // 인쇄본
    title_hanja: "典故大方",
    title_korean: "전고대방",
    author: "미상",
    year: "",
    year_display: "",
    category: "유서류",
    digitized: false,
    classification: "子部 類書類"
  },

  // ── 지도 ─────────────────────────────────────────────────
  {
    id: "yangyang-yakdo",
    call_number: "KJ-YYD-001",
    title_hanja: "襄陽案山法守峙龍略圖",
    title_korean: "양양안산법수치용약도",
    author: "미상",
    year: "",
    year_display: "미상",
    category: "지도·도면",
    digitized: true,
    detail_url: "detail-양양안산법수치용약도.html",
    total_pages: 8,
    digitized_pages: 8,
    classification: "史部 地理類"
  },
  {
    id: "chulwon-silchukdo", // 필사본
    title_hanja: "出願區域實測圖",
    title_korean: "출원구역실측도",
    author: "미상",
    year: "",
    year_display: "일제강점기",
    category: "지도·도면",
    digitized: false,
    // 3張
    classification: "史部 地理類"
  },
  {
    id: "minyu-sanlim", // 필사본
    title_hanja: "民有山林略圖",
    title_korean: "민유산림약도",
    author: "미상",
    year: "",
    year_display: "일제강점기",
    category: "지도·도면",
    digitized: false,
    // 2張
    classification: "史部 地理類"
  },

  // ── 기타 ─────────────────────────────────────────────────
  {
    id: "kimjepil-seogan",
    title_hanja: "金濟弼 書簡, 1924",
    title_korean: "김제필 서간",
    author: "김제필 (金濟弼)",
    year: "1924",
    year_display: "1924년",
    category: "기타",
    digitized: true,
    detail_url: "detail-김제필서간.html",
    total_pages: 3,
    classification: "集部 尺牘類"
  },
  {
    id: "yeokdunto-1924",
    call_number: "KJ-YDT-001",
    title_hanja: "驛屯土轉賣契約書",
    title_korean: "역둔토 전매계약서",
    author: "김규하 (金圭夏)",
    year: "1924",
    year_display: "1924년(대정 13) 2월",
    category: "기타",
    digitized: true,
    detail_url: "detail-역둔토전매계약서.html",
    total_pages: 5,
    digitized_pages: 0,
    classification: "史部 政書類"
  },
  {
    id: "supyo-1901",
    call_number: "KJ-GGH-001",
    title_hanja: "光武五年 金圭夏 手標",
    title_korean: "광무 5년 김규하 수표",
    author: "김규하 (金圭夏)",
    year: "1901",
    year_display: "광무 5년(1901)",
    category: "기타",
    digitized: true,
    detail_url: "detail-광무5년김규하수표.html",
    total_pages: 2,
    digitized_pages: 0,
    classification: "史部 政書類"
  },
  {
    id: "gwangmunhoe-ad",
    call_number: "KJ-GMH-001",
    title_hanja: "朝鮮光文會 廣告文",
    title_korean: "조선광문회 광고문",
    author: "조선광문회 (朝鮮光文會)",
    year: "1910",
    year_display: "1910년",
    category: "기타",
    digitized: true,
    detail_url: "detail-조선광문회광고문.html",
    total_pages: 4,
    digitized_pages: 4,
    classification: "史部 雜史類"
  },
  {
    id: "taepyeong-sucho", // 미상
    title_hanja: "太平隨抄",
    title_korean: "태평수초",
    author: "미상",
    year: "",
    year_display: "",
    category: "기타",
    digitized: false,
    classification: "子部 雜家類"
  },
  {
    id: "munjajang", // 필사본 추정
    title_hanja: "文字帳",
    title_korean: "문자장",
    author: "미상",
    year: "",
    year_display: "",
    category: "기타",
    digitized: false,
    note: "표지만 확인. 내용 미상.",
    classification: "미분류"
  },
  {
    id: "singanje-samnyak", // 필사본
    title_hanja: "新刊增補三略諺解",
    title_korean: "신간증보삼략 언해",
    author: "미상",
    year: "",
    year_display: "",
    category: "기타",
    digitized: false,
    // 卷之上
    classification: "子部 兵家類"
  },
  {
    id: "muhugol", // 필사본
    title_hanja: "武侯訣",
    title_korean: "무후결",
    author: "미상",
    year: "",
    year_display: "",
    category: "기타",
    digitized: false,
    classification: "子部 術數類"
  },
  {
    id: "saimdang", // 필사본
    title_hanja: "栗谷先生母夫人師任堂申氏筆蹟",
    title_korean: "율곡선생 모 부인 사임당 신씨 필적",
    author: "미상",
    year: "",
    year_display: "",
    category: "기타",
    digitized: false,
    classification: "미분류"
  },
  // ── 소장 도서 (목록 전용: 상세 페이지 없음) ──────────────────────
  {
    id: "list-001",
    title_hanja: "春秋",
    title_korean: "춘추",
    suffix: " 권제25",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 春秋類"
  },
  {
    id: "list-002",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 목록 하권",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-003",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 85책 묘표",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-004",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 12책 서",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-005",
    title_hanja: "玄武經",
    title_korean: "현무경",
    author: "미상",
    year: "",
    year_display: "",
    category: "풍수·도가",
    digitized: false,
    classification: "子部 道家類"
  },
  {
    id: "list-006",
    title_hanja: "沙溪先生全書",
    title_korean: "사계선생전서",
    suffix: " 범례",
    author: "김장생 (金長生)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-007",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 73책 비명",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-008",
    title_hanja: "新刊增補三略",
    title_korean: "신간증보삼략",
    suffix: " 권지상",
    author: "미상",
    year: "",
    year_display: "",
    category: "기타",
    digitized: false,
    classification: "子部 兵家類"
  },
  {
    id: "list-009",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 3책 봉사",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-010",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 부록 3책 연보",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-011",
    title_hanja: "春秋左傳",
    title_korean: "춘추좌전",
    suffix: " 권9~11",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 春秋類"
  },
  {
    id: "list-012",
    title_hanja: "事文類聚",
    title_korean: "사문유취",
    suffix: " 乾",
    author: "미상",
    year: "",
    year_display: "",
    category: "유서류",
    digitized: false,
    classification: "子部 類書類"
  },
  {
    id: "list-013",
    title_hanja: "沙溪全書",
    title_korean: "사계전서",
    suffix: " 5책",
    author: "김장생 (金長生)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-015",
    title_hanja: "通鑑",
    title_korean: "통감",
    suffix: " 14책",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 編年類"
  },
  {
    id: "list-016",
    title_hanja: "通鑑",
    title_korean: "통감",
    suffix: " 8책",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 編年類"
  },
  {
    id: "list-017",
    title_hanja: "禮記",
    title_korean: "예기",
    suffix: " 5책",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "list-018",
    title_hanja: "周易",
    title_korean: "주역",
    suffix: " 권지8",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 易類"
  },
  {
    id: "list-019",
    title_hanja: "東國歷代史略",
    title_korean: "동국역대사략",
    suffix: " 권5",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 編年類"
  },
  {
    id: "list-020",
    title_hanja: "禮記",
    title_korean: "예기",
    suffix: " 9책",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "list-021",
    title_hanja: "通鑑",
    title_korean: "통감",
    suffix: " 9책",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 編年類"
  },
  {
    id: "list-022",
    title_hanja: "書傳大全",
    title_korean: "서전대전",
    suffix: " 권지9",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 書類"
  },
  {
    id: "list-023",
    title_hanja: "通鑑",
    title_korean: "통감",
    suffix: " 권지10",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 編年類"
  },
  {
    id: "list-024",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 24책",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-025",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 57책",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-026",
    title_hanja: "家禮增解",
    title_korean: "가례증해",
    suffix: " 권지10",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "list-027",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 17책",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-028",
    title_hanja: "沙溪全書",
    title_korean: "사계전서",
    suffix: " 12책",
    author: "김장생 (金長生)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-029",
    title_hanja: "禮記",
    title_korean: "예기",
    suffix: " 14, 15",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "list-030",
    title_hanja: "周易傳義大全",
    title_korean: "주역전의대전",
    suffix: " 권지4",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 易類"
  },
  {
    id: "list-031",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 부록 1책",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-032",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 11책",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-033",
    title_hanja: "書傳大全",
    title_korean: "서전대전",
    suffix: " 권지5",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 書類"
  },
  {
    id: "list-034",
    title_hanja: "沙溪全書",
    title_korean: "사계전서",
    suffix: " 23책",
    author: "김장생 (金長生)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-035",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 34책",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-036",
    title_hanja: "沙溪全書",
    title_korean: "사계전서",
    suffix: " 7책",
    author: "김장생 (金長生)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-037",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 18책",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-038",
    title_hanja: "詩傳大全",
    title_korean: "시전대전",
    suffix: " 권지19",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 詩類"
  },
  {
    id: "list-039",
    title_hanja: "沙溪全書",
    title_korean: "사계전서",
    suffix: " 21책",
    author: "김장생 (金長生)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-040",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 70책",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-041",
    title_hanja: "沙溪全書",
    title_korean: "사계전서",
    suffix: " 20책",
    author: "김장생 (金長生)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-042",
    title_hanja: "春秋左傳",
    title_korean: "춘추좌전",
    suffix: " 권지 1~3",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 春秋類"
  },
  {
    id: "list-043",
    title_hanja: "詩傳大全",
    title_korean: "시전대전",
    suffix: " 권지18",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 詩類"
  },
  {
    id: "list-044",
    title_hanja: "周易",
    title_korean: "주역",
    suffix: " 권지11",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 易類"
  },
  {
    id: "list-045",
    title_hanja: "禮記",
    title_korean: "예기",
    suffix: " 10, 11",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "list-046",
    title_hanja: "禮記",
    title_korean: "예기",
    suffix: " 2~4",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "list-047",
    title_hanja: "禮記",
    title_korean: "예기",
    suffix: " 1책",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 禮類"
  },
  {
    id: "list-048",
    title_hanja: "宋子大全",
    title_korean: "송자대전",
    suffix: " 부록 7책",
    author: "송시열 (宋時烈)",
    year: "",
    year_display: "조선 후기",
    category: "문집·기문",
    digitized: false,
    classification: "集部 別集類"
  },
  {
    id: "list-049",
    title_hanja: "易總目",
    title_korean: "역총목",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 易類"
  },
  {
    id: "list-050",
    title_hanja: "通鑑節要",
    title_korean: "통감절요",
    suffix: " 권지42",
    author: "미상",
    year: "",
    year_display: "",
    category: "사서·전기",
    digitized: false,
    classification: "史部 編年類"
  },
  {
    id: "list-051",
    title_hanja: "春秋左氏傳",
    title_korean: "춘추좌씨전",
    suffix: " 서",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 春秋類"
  },
  {
    id: "list-052",
    title_hanja: "周易傳義大全",
    title_korean: "주역전의대전",
    suffix: " 권지23",
    author: "미상",
    year: "",
    year_display: "",
    category: "경전·유학",
    digitized: false,
    classification: "經部 易類"
  },
];
