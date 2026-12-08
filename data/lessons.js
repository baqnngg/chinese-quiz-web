// 8~10과 중국어 학습 데이터 (첨부된 교재 22페이지 100% 기반)
export const LESSONS = [
  {
    id: 8,
    title: "제8과 · 지금 몇 시예요?",
    subtitle: "시간 표현과 하루 일과",
    summary: "시간 묻고 답하기(点·分·半·刻·差), 수업·기상·장소 이동 표현(上课·起床·去)",
    vocab: [
      // 본문 필수 단어 (Page 17, MP3 08-01)
      { hanzi: "现在", pinyin: "xiànzài", pos: "명", meaning: "지금", category: "필수", example: "现在几点？", examplePinyin: "Xiànzài jǐ diǎn?", exampleKo: "지금 몇 시입니까?" },
      { hanzi: "点", pinyin: "diǎn", pos: "양", meaning: "시", category: "필수", example: "八点。", examplePinyin: "Bā diǎn.", exampleKo: "8시." },
      { hanzi: "半", pinyin: "bàn", pos: "수", meaning: "반, 30분", category: "필수", example: "七点半。", examplePinyin: "Qī diǎn bàn.", exampleKo: "7시 반." },
      { hanzi: "课", pinyin: "kè", pos: "명", meaning: "수업", category: "필수", example: "你下午有课吗？", examplePinyin: "Nǐ xiàwǔ yǒu kè ma?", exampleKo: "너 오후에 수업 있니?" },
      { hanzi: "上课", pinyin: "shàngkè", pos: "동", meaning: "수업하다, 수업을 듣다", category: "필수", example: "几点上课？", examplePinyin: "Jǐ diǎn shàngkè?", exampleKo: "몇 시에 수업하니?" },
      { hanzi: "八", pinyin: "bā", pos: "수", meaning: "여덟, 8", category: "필수", example: "八点上课。", examplePinyin: "Bā diǎn shàngkè.", exampleKo: "8시에 수업해." },
      { hanzi: "那", pinyin: "nà", pos: "접", meaning: "그러면", category: "필수", example: "那你快起床吧。", examplePinyin: "Nà nǐ kuài qǐchuáng ba.", exampleKo: "그럼 너 빨리 일어나." },
      { hanzi: "快", pinyin: "kuài", pos: "부", meaning: "빨리", category: "필수", example: "快起床吧。", examplePinyin: "Kuài qǐchuáng ba.", exampleKo: "빨리 일어나세요." },
      { hanzi: "起床", pinyin: "qǐchuáng", pos: "동", meaning: "일어나다", category: "필수", example: "那你快起床吧。", examplePinyin: "Nà nǐ kuài qǐchuáng ba.", exampleKo: "그럼 너 빨리 일어나." },
      { hanzi: "吧", pinyin: "ba", pos: "조", meaning: "~해라 (명령·추측·부탁·제안)", category: "필수", example: "快起床吧。", examplePinyin: "Kuài qǐchuáng ba.", exampleKo: "빨리 일어나세요." },
      { hanzi: "早上", pinyin: "zǎoshang", pos: "명", meaning: "아침", category: "필수", example: "大伟，早上好！", examplePinyin: "Dàwěi, zǎoshang hǎo!", exampleKo: "따웨이, 좋은 아침이야!" },
      { hanzi: "早", pinyin: "zǎo", pos: "형", meaning: "이르다, 빠르다 (아침 인사)", category: "필수", example: "早！你去哪儿？", examplePinyin: "Zǎo! Nǐ qù nǎr?", exampleKo: "안녕! 너 어디 가니?" },
      { hanzi: "去", pinyin: "qù", pos: "동", meaning: "가다", category: "필수", example: "我去银行。", examplePinyin: "Wǒ qù yínháng.", exampleKo: "나는 은행에 가." },
      { hanzi: "银行", pinyin: "yínháng", pos: "명", meaning: "은행", category: "필수", example: "我去银行。", examplePinyin: "Wǒ qù yínháng.", exampleKo: "나는 은행에 가." },
      { hanzi: "图书馆", pinyin: "túshūguǎn", pos: "명", meaning: "도서관", category: "필수", example: "你去图书馆吗？", examplePinyin: "Nǐ qù túshūguǎn ma?", exampleKo: "너는 도서관에 가니?" },
      { hanzi: "下午", pinyin: "xiàwǔ", pos: "명", meaning: "오후", category: "필수", example: "我们下午见！", examplePinyin: "Wǒmen xiàwǔ jiàn!", exampleKo: "우리 오후에 만나자!" },
      // 어법·교체연습 추가 어휘 (Pages 3, 15, 16)
      { hanzi: "分", pinyin: "fēn", pos: "양", meaning: "분", category: "추가", example: "七点零五分。", examplePinyin: "Qī diǎn líng wǔ fēn.", exampleKo: "7시 5분." },
      { hanzi: "秒", pinyin: "miǎo", pos: "양", meaning: "초", category: "추가", example: "点、分、秒。", examplePinyin: "Diǎn, fēn, miǎo.", exampleKo: "시, 분, 초." },
      { hanzi: "一刻", pinyin: "yí kè", pos: "명", meaning: "15분", category: "추가", example: "现在三点一刻。", examplePinyin: "Xiànzài sān diǎn yí kè.", exampleKo: "지금 3시 15분입니다." },
      { hanzi: "差", pinyin: "chà", pos: "동", meaning: "부족하다, 모자라다 (~전)", category: "추가", example: "差十分两点。", examplePinyin: "Chà shí fēn liǎng diǎn.", exampleKo: "2시 10분 전입니다." },
      { hanzi: "上午", pinyin: "shàngwǔ", pos: "명", meaning: "오전", category: "추가", example: "上午八点。", examplePinyin: "Shàngwǔ bā diǎn.", exampleKo: "오전 8시." },
      { hanzi: "小时", pinyin: "xiǎoshí", pos: "명", meaning: "시간 (hour)", category: "추가", example: "两个小时。", examplePinyin: "Liǎng ge xiǎoshí.", exampleKo: "두 시간." },
      { hanzi: "书店", pinyin: "shūdiàn", pos: "명", meaning: "서점", category: "추가", example: "我去书店。", examplePinyin: "Wǒ qù shūdiàn.", exampleKo: "나는 서점에 갑니다." },
      { hanzi: "学校", pinyin: "xuéxiào", pos: "명", meaning: "학교", category: "추가", example: "我去学校。", examplePinyin: "Wǒ qù xuéxiào.", exampleKo: "나는 학교에 갑니다." },
      { hanzi: "休息", pinyin: "xiūxi", pos: "동", meaning: "쉬다", category: "추가", example: "我去休息。", examplePinyin: "Wǒ qù xiūxi.", exampleKo: "나는 쉬러 갑니다." },
      { hanzi: "学习", pinyin: "xuéxí", pos: "동", meaning: "공부하다", category: "추가", example: "我去学习。", examplePinyin: "Wǒ qù xuéxí.", exampleKo: "나는 공부하러 갑니다." },
      { hanzi: "睡觉", pinyin: "shuìjiào", pos: "동", meaning: "잠을 자다", category: "추가", example: "我去睡觉。", examplePinyin: "Wǒ qù shuìjiào.", exampleKo: "나는 잠을 자러 갑니다." },
      { hanzi: "上班", pinyin: "shàngbān", pos: "동", meaning: "출근하다", category: "추가", example: "几点上班？", examplePinyin: "Jǐ diǎn shàngbān?", exampleKo: "몇 시에 출근합니까?" },
      { hanzi: "下班", pinyin: "xiàbān", pos: "동", meaning: "퇴근하다", category: "추가", example: "几点下班？", examplePinyin: "Jǐ diǎn xiàbān?", exampleKo: "몇 시에 퇴근합니까?" },
      { hanzi: "吃饭", pinyin: "chīfàn", pos: "동", meaning: "밥을 먹다", category: "추가", example: "几点吃饭？", examplePinyin: "Jǐ diǎn chīfàn?", exampleKo: "몇 시에 밥을 먹습니까?" }
    ],
    dialogues: [
      {
        title: "회화 1 · 늦잠 자는 따웨이 깨우기",
        lines: [
          { speaker: "大伟", hanzi: "现在几点？", pinyin: "Xiànzài jǐ diǎn?", ko: "지금 몇 시야?" },
          { speaker: "新华", hanzi: "七点半。你今天有没有课？", pinyin: "Qī diǎn bàn. Nǐ jīntiān yǒu méiyǒu kè?", ko: "7시 반이야. 너 오늘 수업 있니?" },
          { speaker: "大伟", hanzi: "有。", pinyin: "Yǒu.", ko: "있어." },
          { speaker: "新华", hanzi: "几点上课？", pinyin: "Jǐ diǎn shàngkè?", ko: "몇 시에 수업하니?" },
          { speaker: "大伟", hanzi: "八点。", pinyin: "Bā diǎn.", ko: "8시." },
          { speaker: "新华", hanzi: "那你快起床吧。", pinyin: "Nà nǐ kuài qǐchuáng ba.", ko: "그럼 너 빨리 일어나." },
          { speaker: "大伟", hanzi: "好的，好的。", pinyin: "Hǎode, hǎode.", ko: "알았어, 알았어." }
        ]
      },
      {
        title: "회화 2 · 수업 들으러 가는 길에 만난 정호",
        lines: [
          { speaker: "正浩", hanzi: "大伟，早上好！", pinyin: "Dàwěi, zǎoshang hǎo!", ko: "따웨이, 좋은 아침이야!" },
          { speaker: "大伟", hanzi: "早！你去哪儿？", pinyin: "Zǎo! Nǐ qù nǎr?", ko: "안녕! 너 어디 가니?" },
          { speaker: "正浩", hanzi: "我去银行。你去图书馆吗？", pinyin: "Wǒ qù yínháng. Nǐ qù túshūguǎn ma?", ko: "나는 은행에 가. 너는 도서관에 가니?" },
          { speaker: "大伟", hanzi: "我不去图书馆，去上课。", pinyin: "Wǒ bú qù túshūguǎn, qù shàngkè.", ko: "나는 도서관에 안 가고, 수업 들으러 가." },
          { speaker: "正浩", hanzi: "你下午有课吗？", pinyin: "Nǐ xiàwǔ yǒu kè ma?", ko: "너 오후에 수업 있니?" },
          { speaker: "大伟", hanzi: "下午没有课。", pinyin: "Xiàwǔ méiyǒu kè.", ko: "오후에 수업 없어." },
          { speaker: "正浩", hanzi: "我们下午见！", pinyin: "Wǒmen xiàwǔ jiàn!", ko: "우리 오후에 만나자!" }
        ]
      }
    ],
    grammarNotes: [
      "시간 표현: 点(시), 分(분), 秒(초), 刻(15분), 半(30분), 差(~전), 小时(시간). 2시는 二点이 아니라 两点(liǎng diǎn), 2분은 二分(èr fēn).",
      "1의 성조 변화: 一点(yì diǎn), 一分(yì fēn), 一刻(yí kè), 一个小时(yí ge xiǎoshí).",
      "去 + 장소 / 去 + 동사: 我去银行(은행에 가다), 我去上课(수업 들으러 가다)."
    ]
  },
  {
    id: 9,
    title: "제9과 · 도서관이 어디에 있어요?",
    subtitle: "위치·방위사와 길 묻기",
    summary: "위치 묻기(在哪儿·这附近有…吗), 길 안내(一直往前走·就…了), 방위사 14종",
    vocab: [
      // 본문 필수 단어 (Page 4, MP3 09-01)
      { hanzi: "请问", pinyin: "qǐngwèn", pos: "표현", meaning: "말씀 좀 묻겠습니다", category: "필수", example: "请问，图书馆在哪儿？", examplePinyin: "Qǐngwèn, túshūguǎn zài nǎr?", exampleKo: "실례지만, 도서관이 어디에 있습니까?" },
      { hanzi: "在", pinyin: "zài", pos: "동", meaning: "~에 있다", category: "필수", example: "在东门旁边。", examplePinyin: "Zài dōngmén pángbiān.", exampleKo: "동문 옆에 있습니다." },
      { hanzi: "行人", pinyin: "xíngrén", pos: "명", meaning: "행인", category: "필수", example: "正浩问行人。", examplePinyin: "Zhènghào wèn xíngrén.", exampleKo: "정호가 행인에게 묻는다." },
      { hanzi: "东门", pinyin: "dōngmén", pos: "명", meaning: "동문", category: "필수", example: "在东门旁边。", examplePinyin: "Zài dōngmén pángbiān.", exampleKo: "동문 옆에 있습니다." },
      { hanzi: "旁边", pinyin: "pángbiān", pos: "명", meaning: "옆쪽", category: "필수", example: "图书馆在东门旁边。", examplePinyin: "Túshūguǎn zài dōngmén pángbiān.", exampleKo: "도서관은 동문 옆에 있습니다." },
      { hanzi: "附近", pinyin: "fùjìn", pos: "명", meaning: "부근, 근처", category: "필수", example: "这附近有超市吗？", examplePinyin: "Zhè fùjìn yǒu chāoshì ma?", exampleKo: "이 근처에 슈퍼마켓이 있습니까?" },
      { hanzi: "超市", pinyin: "chāoshì", pos: "명", meaning: "슈퍼마켓", category: "필수", example: "这附近有超市吗？", examplePinyin: "Zhè fùjìn yǒu chāoshì ma?", exampleKo: "이 근처에 슈퍼마켓이 있습니까?" },
      { hanzi: "就", pinyin: "jiù", pos: "부", meaning: "바로, 곧", category: "필수", example: "有，就在那儿。", examplePinyin: "Yǒu, jiù zài nàr.", exampleKo: "네, 바로 저기에 있어요." },
      { hanzi: "那儿", pinyin: "nàr", pos: "대", meaning: "저기, 거기", category: "필수", example: "就在那儿。", examplePinyin: "Jiù zài nàr.", exampleKo: "바로 저기에 있어요." },
      { hanzi: "公园", pinyin: "gōngyuán", pos: "명", meaning: "공원", category: "필수", example: "去公园怎么走？", examplePinyin: "Qù gōngyuán zěnme zǒu?", exampleKo: "공원에 어떻게 가나요?" },
      { hanzi: "怎么", pinyin: "zěnme", pos: "대", meaning: "어떻게", category: "필수", example: "去公园怎么走？", examplePinyin: "Qù gōngyuán zěnme zǒu?", exampleKo: "공원에 어떻게 가나요?" },
      { hanzi: "走", pinyin: "zǒu", pos: "동", meaning: "가다, 걷다", category: "필수", example: "一直往前走。", examplePinyin: "Yìzhí wǎng qián zǒu.", exampleKo: "앞으로 쭉 가세요." },
      { hanzi: "知道", pinyin: "zhīdào", pos: "동", meaning: "알다", category: "필수", example: "对不起，我不知道。", examplePinyin: "Duìbuqǐ, wǒ bù zhīdào.", exampleKo: "죄송합니다, 저는 모릅니다." },
      { hanzi: "一直", pinyin: "yìzhí", pos: "부", meaning: "계속, 줄곧", category: "필수", example: "一直往前走。", examplePinyin: "Yìzhí wǎng qián zǒu.", exampleKo: "앞으로 쭉 가세요." },
      { hanzi: "往", pinyin: "wǎng", pos: "개", meaning: "~쪽으로, ~을 향해", category: "필수", example: "往前走。", examplePinyin: "Wǎng qián zǒu.", exampleKo: "앞으로 가세요." },
      { hanzi: "前", pinyin: "qián", pos: "명", meaning: "앞", category: "필수", example: "一直往前走。", examplePinyin: "Yìzhí wǎng qián zǒu.", exampleKo: "앞으로 쭉 가세요." },
      { hanzi: "远", pinyin: "yuǎn", pos: "형", meaning: "멀다", category: "필수", example: "远吗？不远。", examplePinyin: "Yuǎn ma? Bù yuǎn.", exampleKo: "멀어요? 안 멀어요." },
      { hanzi: "分钟", pinyin: "fēnzhōng", pos: "명", meaning: "분", category: "필수", example: "走五分钟就到了。", examplePinyin: "Zǒu wǔ fēnzhōng jiù dào le.", exampleKo: "5분 걸으면 곧 도착합니다." },
      { hanzi: "到", pinyin: "dào", pos: "동", meaning: "도착하다", category: "필수", example: "走五分钟就到了。", examplePinyin: "Zǒu wǔ fēnzhōng jiù dào le.", exampleKo: "5분 걸으면 곧 도착합니다." },
      { hanzi: "了", pinyin: "le", pos: "조", meaning: "상황의 변화·새로운 상황 (어기조사)", category: "필수", example: "就到了。", examplePinyin: "Jiù dào le.", exampleKo: "곧 도착합니다." },
      { hanzi: "不用", pinyin: "búyòng", pos: "표현", meaning: "~할 필요 없다", category: "필수", example: "不用谢。", examplePinyin: "Búyòng xiè.", exampleKo: "별말씀을요." },
      { hanzi: "不用谢", pinyin: "búyòng xiè", pos: "표현", meaning: "뭘요, 별말씀을요", category: "필수", example: "谢谢！不用谢。", examplePinyin: "Xièxie! Búyòng xiè.", exampleKo: "감사합니다! 별말씀을요." },
      // 방위사 및 추가 어휘 (Pages 6, 7, 8, 20)
      { hanzi: "邮局", pinyin: "yóujú", pos: "명", meaning: "우체국", category: "추가", example: "邮局在哪儿？", examplePinyin: "Yóujú zài nǎr?", exampleKo: "우체국이 어디에 있습니까?" },
      { hanzi: "洗手间", pinyin: "xǐshǒujiān", pos: "명", meaning: "화장실", category: "추가", example: "洗手间在哪儿？", examplePinyin: "Xǐshǒujiān zài nǎr?", exampleKo: "화장실이 어디에 있습니까?" },
      { hanzi: "东边", pinyin: "dōngbian", pos: "방위", meaning: "동쪽", category: "방위사", example: "在东边。", examplePinyin: "Zài dōngbian.", exampleKo: "동쪽에 있습니다." },
      { hanzi: "西边", pinyin: "xībian", pos: "방위", meaning: "서쪽", category: "방위사", example: "在西边。", examplePinyin: "Zài xībian.", exampleKo: "서쪽에 있습니다." },
      { hanzi: "南边", pinyin: "nánbian", pos: "방위", meaning: "남쪽", category: "방위사", example: "在南边。", examplePinyin: "Zài nánbian.", exampleKo: "남쪽에 있습니다." },
      { hanzi: "北边", pinyin: "běibian", pos: "방위", meaning: "북쪽", category: "방위사", example: "在北边。", examplePinyin: "Zài běibian.", exampleKo: "북쪽에 있습니다." },
      { hanzi: "前边", pinyin: "qiánbian", pos: "방위", meaning: "앞쪽", category: "방위사", example: "在前边。", examplePinyin: "Zài qiánbian.", exampleKo: "앞쪽에 있습니다." },
      { hanzi: "后边", pinyin: "hòubian", pos: "방위", meaning: "뒤쪽", category: "방위사", example: "在后边。", examplePinyin: "Zài hòubian.", exampleKo: "뒤쪽에 있습니다." },
      { hanzi: "上边", pinyin: "shàngbian", pos: "방위", meaning: "위쪽", category: "방위사", example: "在上边。", examplePinyin: "Zài shàngbian.", exampleKo: "위쪽에 있습니다." },
      { hanzi: "下边", pinyin: "xiàbian", pos: "방위", meaning: "아래쪽", category: "방위사", example: "在下边。", examplePinyin: "Zài xiàbian.", exampleKo: "아래쪽에 있습니다." },
      { hanzi: "左边", pinyin: "zuǒbian", pos: "방위", meaning: "왼쪽", category: "방위사", example: "图书馆在邮局左边。", examplePinyin: "Túshūguǎn zài yóujú zuǒbian.", exampleKo: "도서관은 우체국 왼쪽에 있습니다." },
      { hanzi: "右边", pinyin: "yòubian", pos: "방위", meaning: "오른쪽", category: "방위사", example: "图书馆在银行右边。", examplePinyin: "Túshūguǎn zài yínháng yòubian.", exampleKo: "도서관은 은행 오른쪽에 있습니다." },
      { hanzi: "里边", pinyin: "lǐbian", pos: "방위", meaning: "안쪽", category: "방위사", example: "在里边。", examplePinyin: "Zài lǐbian.", exampleKo: "안쪽에 있습니다." },
      { hanzi: "外边", pinyin: "wàibian", pos: "방위", meaning: "바깥쪽", category: "방위사", example: "在外边。", examplePinyin: "Zài wàibian.", exampleKo: "바깥쪽에 있습니다." },
      { hanzi: "对面", pinyin: "duìmiàn", pos: "방위", meaning: "맞은편", category: "방위사", example: "图书馆在超市对面。", examplePinyin: "Túshūguǎn zài chāoshì duìmiàn.", exampleKo: "도서관은 슈퍼마켓 맞은편에 있습니다." },
      { hanzi: "中间", pinyin: "zhōngjiān", pos: "방위", meaning: "가운데", category: "방위사", example: "在中间。", examplePinyin: "Zài zhōngjiān.", exampleKo: "가운데에 있습니다." },
      { hanzi: "北京站", pinyin: "Běijīng zhàn", pos: "고명", meaning: "베이징 역", category: "추가", example: "请问，去北京站怎么走？", examplePinyin: "Qǐngwèn, qù Běijīng zhàn zěnme zǒu?", exampleKo: "실례지만, 베이징 역에 어떻게 가나요?" },
      { hanzi: "不客气", pinyin: "bú kèqi", pos: "표현", meaning: "천만에요", category: "추가", example: "谢谢您。不客气。", examplePinyin: "Xièxie nín. Bú kèqi.", exampleKo: "감사합니다. 천만에요." }
    ],
    dialogues: [
      {
        title: "회화 1 · 도서관과 슈퍼마켓 위치 묻기",
        lines: [
          { speaker: "正浩", hanzi: "请问，图书馆在哪儿？", pinyin: "Qǐngwèn, túshūguǎn zài nǎr?", ko: "실례지만, 도서관이 어디에 있습니까?" },
          { speaker: "行人", hanzi: "在东门旁边。", pinyin: "Zài dōngmén pángbiān.", ko: "동문 옆에 있습니다." },
          { speaker: "正浩", hanzi: "这附近有超市吗？", pinyin: "Zhè fùjìn yǒu chāoshì ma?", ko: "이 근처에 슈퍼마켓이 있습니까?" },
          { speaker: "行人", hanzi: "有，就在那儿。", pinyin: "Yǒu, jiù zài nàr.", ko: "네, 바로 저기에 있어요." },
          { speaker: "正浩", hanzi: "谢谢您。", pinyin: "Xièxie nín.", ko: "감사합니다." },
          { speaker: "行人", hanzi: "不客气。", pinyin: "Bú kèqi.", ko: "천만에요." }
        ]
      },
      {
        title: "회화 2 · 공원에 가는 길 묻기",
        lines: [
          { speaker: "正浩", hanzi: "请问，去公园怎么走？", pinyin: "Qǐngwèn, qù gōngyuán zěnme zǒu?", ko: "실례지만, 공원에 어떻게 가나요?" },
          { speaker: "行人 1", hanzi: "对不起，我不知道。", pinyin: "Duìbuqǐ, wǒ bù zhīdào.", ko: "죄송합니다, 저는 모릅니다." },
          { speaker: "行人 2", hanzi: "我知道。一直往前走。", pinyin: "Wǒ zhīdào. Yìzhí wǎng qián zǒu.", ko: "제가 알아요. 앞으로 쭉 가세요." },
          { speaker: "正浩", hanzi: "远吗？", pinyin: "Yuǎn ma?", ko: "멀어요?" },
          { speaker: "行人 2", hanzi: "不远，走五分钟就到了。", pinyin: "Bù yuǎn, zǒu wǔ fēnzhōng jiù dào le.", ko: "안 멀어요, 5분 걸으면 곧 도착합니다." },
          { speaker: "正浩", hanzi: "谢谢！", pinyin: "Xièxie!", ko: "감사합니다!" },
          { speaker: "行人 2", hanzi: "不用谢。", pinyin: "Búyòng xiè.", ko: "별말씀을요." }
        ]
      }
    ],
    grammarNotes: [
      "방위사 边 발음: 원래 biān(1성)이지만, 旁边(pángbiān)을 제외한 방위사(东边·左边·里边 등)에서는 경성(bian)으로 발음합니다.",
      "지시대사 위치 표현: 여기(这儿·这里·这边), 저기/거기(那儿·那里·那边), 어디(哪儿·哪里·哪边).",
      "在 vs 有: [사물 + 在 + 장소] (도서관은 동문 옆에 있다) / [장소 + 有 + 사물] (이 근처에 슈퍼마켓이 있다)."
    ]
  },
  {
    id: 10,
    title: "제10과 · 얼마예요?",
    subtitle: "물건 사기와 가격 흥정",
    summary: "가격 묻기(多少钱·怎么卖), 흥정(太贵了，便宜点儿吧), 중국 화폐 단위(块·毛·分)",
    vocab: [
      // 본문 필수 단어 (Page 9, MP3 10-01)
      { hanzi: "售货员", pinyin: "shòuhuòyuán", pos: "명", meaning: "판매원", category: "필수", example: "售货员说二十二块钱。", examplePinyin: "Shòuhuòyuán shuō èrshí'èr kuài qián.", exampleKo: "판매원이 22위안이라고 말한다." },
      { hanzi: "要", pinyin: "yào", pos: "동", meaning: "원하다", category: "필수", example: "我要那个。", examplePinyin: "Wǒ yào nà ge.", exampleKo: "저거 주세요." },
      { hanzi: "哪个", pinyin: "nǎ ge", pos: "대", meaning: "어느 것", category: "필수", example: "你要哪个？", examplePinyin: "Nǐ yào nǎ ge?", exampleKo: "어느 것을 원하세요?" },
      { hanzi: "多少", pinyin: "duōshao", pos: "대", meaning: "얼마", category: "필수", example: "这个多少钱？", examplePinyin: "Zhè ge duōshao qián?", exampleKo: "이거 얼마예요?" },
      { hanzi: "钱", pinyin: "qián", pos: "명", meaning: "돈", category: "필수", example: "二十二块钱。", examplePinyin: "Èrshí'èr kuài qián.", exampleKo: "22위안입니다." },
      { hanzi: "块", pinyin: "kuài", pos: "양", meaning: "위안 (중국 화폐 단위, 구어)", category: "필수", example: "八块一斤。", examplePinyin: "Bā kuài yì jīn.", exampleKo: "한 근에 8위안." },
      { hanzi: "太", pinyin: "tài", pos: "부", meaning: "너무", category: "필수", example: "太贵了！", examplePinyin: "Tài guì le!", exampleKo: "너무 비싸요!" },
      { hanzi: "贵", pinyin: "guì", pos: "형", meaning: "비싸다", category: "필수", example: "太贵了，便宜点儿吧。", examplePinyin: "Tài guì le, piányi diǎnr ba.", exampleKo: "너무 비싸요, 좀 깎아 주세요." },
      { hanzi: "便宜", pinyin: "piányi", pos: "형/동", meaning: "싸다 / 싸게 하다", category: "필수", example: "便宜点儿吧。", examplePinyin: "Piányi diǎnr ba.", exampleKo: "좀 깎아 주세요." },
      { hanzi: "(一)点儿", pinyin: "(yì)diǎnr", pos: "수량", meaning: "조금", category: "필수", example: "便宜点儿吧。", examplePinyin: "Piányi diǎnr ba.", exampleKo: "조금 싸게 해 주세요." },
      { hanzi: "苹果", pinyin: "píngguǒ", pos: "명", meaning: "사과", category: "필수", example: "苹果多少钱一斤？", examplePinyin: "Píngguǒ duōshao qián yì jīn?", exampleKo: "사과 한 근에 얼마예요?" },
      { hanzi: "斤", pinyin: "jīn", pos: "양", meaning: "근 (중국 1근 = 500g)", category: "필수", example: "我买两斤苹果。", examplePinyin: "Wǒ mǎi liǎng jīn píngguǒ.", exampleKo: "사과 두 근 살게요." },
      { hanzi: "西瓜", pinyin: "xīguā", pos: "명", meaning: "수박", category: "필수", example: "西瓜怎么卖？", examplePinyin: "Xīguā zěnme mài?", exampleKo: "수박은 어떻게 팔아요?" },
      { hanzi: "卖", pinyin: "mài", pos: "동", meaning: "팔다", category: "필수", example: "这个怎么卖？", examplePinyin: "Zhè ge zěnme mài?", exampleKo: "이거 어떻게 파세요?" },
      { hanzi: "买", pinyin: "mǎi", pos: "동", meaning: "사다", category: "필수", example: "我买两斤苹果。", examplePinyin: "Wǒ mǎi liǎng jīn píngguǒ.", exampleKo: "사과 두 근 살게요." },
      { hanzi: "两", pinyin: "liǎng", pos: "수", meaning: "둘, 2", category: "필수", example: "两斤苹果。", examplePinyin: "Liǎng jīn píngguǒ.", exampleKo: "사과 두 근." },
      { hanzi: "一共", pinyin: "yígòng", pos: "부", meaning: "모두", category: "필수", example: "一共多少钱？", examplePinyin: "Yígòng duōshao qián?", exampleKo: "모두 얼마예요?" },
      // 어법·교체연습 추가 어휘 (Pages 11, 13, 14)
      { hanzi: "人民币", pinyin: "Rénmínbì", pos: "명", meaning: "인민폐 (중국 화폐)", category: "추가", example: "中国货币叫人民币。", examplePinyin: "Zhōngguó huòbì jiào Rénmínbì.", exampleKo: "중국 화폐는 인민폐입니다." },
      { hanzi: "元", pinyin: "yuán", pos: "양", meaning: "위안 (문어)", category: "추가", example: "七元。", examplePinyin: "Qī yuán.", exampleKo: "7위안." },
      { hanzi: "毛", pinyin: "máo", pos: "양", meaning: "마오 (0.1위안, 구어)", category: "추가", example: "四块五毛。", examplePinyin: "Sì kuài wǔ máo.", exampleKo: "4.5위안." },
      { hanzi: "角", pinyin: "jiǎo", pos: "양", meaning: "자오 (0.1위안, 문어)", category: "추가", example: "一角。", examplePinyin: "Yì jiǎo.", exampleKo: "0.1위안." },
      { hanzi: "草莓", pinyin: "cǎoméi", pos: "명", meaning: "딸기", category: "추가", example: "我要一斤草莓。", examplePinyin: "Wǒ yào yì jīn cǎoméi.", exampleKo: "딸기 한 근 주세요." },
      { hanzi: "少", pinyin: "shǎo", pos: "형", meaning: "적다", category: "추가", example: "太少了。", examplePinyin: "Tài shǎo le.", exampleKo: "너무 적어요." },
      { hanzi: "写", pinyin: "xiě", pos: "동", meaning: "쓰다", category: "추가", example: "你的名字怎么写？", examplePinyin: "Nǐ de míngzi zěnme xiě?", exampleKo: "당신 이름은 어떻게 쓰나요?" },
      { hanzi: "吃", pinyin: "chī", pos: "동", meaning: "먹다", category: "추가", example: "这个怎么吃？", examplePinyin: "Zhè ge zěnme chī?", exampleKo: "이거 어떻게 먹나요?" },
      { hanzi: "忙", pinyin: "máng", pos: "형", meaning: "바쁘다", category: "추가", example: "太忙了。", examplePinyin: "Tài máng le.", exampleKo: "너무 바빠요." },
      { hanzi: "这个", pinyin: "zhè ge", pos: "대", meaning: "이것", category: "추가", example: "我要这个。", examplePinyin: "Wǒ yào zhè ge.", exampleKo: "이거 주세요." },
      { hanzi: "那个", pinyin: "nà ge", pos: "대", meaning: "저것", category: "추가", example: "我要那个。", examplePinyin: "Wǒ yào nà ge.", exampleKo: "저거 주세요." }
    ],
    dialogues: [
      {
        title: "회화 1 · 기념품 가게에서 가격 흥정하기",
        lines: [
          { speaker: "售货员", hanzi: "你要哪个？", pinyin: "Nǐ yào nǎ ge?", ko: "어느 것을 원하세요?" },
          { speaker: "敏静", hanzi: "我要那个。", pinyin: "Wǒ yào nà ge.", ko: "저거 주세요." },
          { speaker: "售货员", hanzi: "这个吗？", pinyin: "Zhè ge ma?", ko: "이것인가요?" },
          { speaker: "敏静", hanzi: "对。多少钱？", pinyin: "Duì. Duōshao qián?", ko: "네. 얼마예요?" },
          { speaker: "售货员", hanzi: "二十二块钱。", pinyin: "Èrshí'èr kuài qián.", ko: "22위안입니다." },
          { speaker: "敏静", hanzi: "太贵了，便宜点儿吧。", pinyin: "Tài guì le, piányi diǎnr ba.", ko: "너무 비싸요, 좀 깎아 주세요." },
          { speaker: "售货员", hanzi: "那就二十吧。", pinyin: "Nà jiù èrshí ba.", ko: "그럼 20위안으로 합시다." }
        ]
      },
      {
        title: "회화 2 · 과일 가게에서 사과와 수박 사기",
        lines: [
          { speaker: "秀珍", hanzi: "你好！苹果多少钱一斤？", pinyin: "Nǐ hǎo! Píngguǒ duōshao qián yì jīn?", ko: "안녕하세요! 사과 한 근에 얼마예요?" },
          { speaker: "售货员", hanzi: "八块一斤。", pinyin: "Bā kuài yì jīn.", ko: "한 근에 8위안이에요." },
          { speaker: "秀珍", hanzi: "西瓜怎么卖？", pinyin: "Xīguā zěnme mài?", ko: "수박은 어떻게 팔아요?" },
          { speaker: "售货员", hanzi: "西瓜一块钱一斤。", pinyin: "Xīguā yí kuài qián yì jīn.", ko: "수박은 한 근에 1위안이에요." },
          { speaker: "秀珍", hanzi: "我买两斤苹果、半个西瓜。一共多少钱？", pinyin: "Wǒ mǎi liǎng jīn píngguǒ, bàn ge xīguā. Yígòng duōshao qián?", ko: "사과 두 근, 수박 반 통 살게요. 모두 얼마예요?" },
          { speaker: "售货员", hanzi: "一共二十六块四。", pinyin: "Yígòng èrshíliù kuài sì.", ko: "모두 26.4위안입니다." }
        ]
      }
    ],
    grammarNotes: [
      "금액 표현: 块(元) - 毛(角) - 分. 중간에 0이 오면 零(líng)을 읽음 (15.04元 → 十五块零四分). 2 뒤에 단위가 붙으면 两(两块两毛), 생략되면 二(两块二).",
      "太…了: '너무 ~하다' (太贵了 너무 비싸요, 太便宜了 너무 싸요, 太好了 정말 좋아요).",
      "吧의 4가지 용법: ① 추측(明天是星期六吧?) ② 명령(你快起床吧) ③ 부탁(便宜点儿吧) ④ 제안(那就二十吧)."
    ]
  }
];
