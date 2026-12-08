// Vercel Serverless Function: Google Gemini API 연동 중국어 문제 생성기
// Vercel 무료 플랜 타임아웃(10초)을 넘지 않도록 빠른 폴백 + 병음 제거 + 보기 번호 정리 포함

const FALLBACK_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-3.8-flash"
];

function cleanOptionText(text) {
  return String(text || "")
    .replace(/^\s*(?:[1-4]|[A-Da-d])[\.\)\-:]\s*/, "")
    .replace(/^\s*[①②③④]\s*/, "")
    .trim();
}

async function fetchWithTimeout(url, options, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function callGeminiWithFallback({ apiKey, prompt, preferredModel }) {
  const candidates = [
    ...(preferredModel ? [preferredModel.trim()] : []),
    ...FALLBACK_MODELS
  ].filter((m, idx, arr) => m && arr.indexOf(m) === idx);

  let lastStatus = 500;
  let lastErrorText = "";

  for (const model of candidates) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    try {
      const res = await fetchWithTimeout(
        endpoint,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.7,
              responseMimeType: "application/json"
            }
          })
        },
        7500
      );

      if (res.ok) {
        const json = await res.json();
        return { json, usedModel: model };
      }

      lastStatus = res.status;
      lastErrorText = await res.text();

      // 인증/권한/요청 형식 오류는 모델 변경으로 해결되지 않으므로 즉시 중단
      if (res.status === 400 || res.status === 401 || res.status === 403) {
        return { errorStatus: lastStatus, errorText: lastErrorText };
      }
      // 404 / 429 / 503 등은 즉시 다음 모델로 전환
    } catch (err) {
      lastStatus = 504;
      lastErrorText = err?.name === "AbortError" ? `${model} 응답 시간 초과` : String(err?.message || err);
    }
  }

  return { errorStatus: lastStatus, errorText: lastErrorText };
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed. Use POST." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const {
      lessonScope = "all",
      quizType = "mixed",
      difficulty = "normal",
      count = 5,
      vocabList = [],
      customApiKey = ""
    } = body;

    const apiKey = process.env.GEMINI_API_KEY || customApiKey;
    if (!apiKey) {
      return res.status(400).json({
        error: "GEMINI_API_KEY가 설정되지 않았습니다. Vercel 환경변수에 GEMINI_API_KEY를 등록하거나 화면의 API 키 입력란에 Google AI Studio 키를 입력해 주세요."
      });
    }

    const safeCount = Math.min(Math.max(Number(count) || 5, 3), 10);
    const vocabSummary = Array.isArray(vocabList) && vocabList.length > 0
      ? vocabList.map((v) => `${v.hanzi}: ${v.meaning}`).join(", ")
      : "现在, 点, 半, 上课, 起床, 图书馆, 银行, 请问, 在, 旁边, 附近, 超市, 公园, 怎么, 走, 一直, 往, 前, 远, 分钟, 到, 售货员, 要, 多少, 钱, 块, 太, 贵, 便宜, 苹果, 斤, 西瓜, 卖, 买, 两, 一共";

    const typeMap = {
      mixed: "빈칸 채우기, 한자 뜻 매칭, 상황 대화 응답, 문장 이해를 골고루 섞은 실전 종합 문제",
      hanzi_meaning: "중국어 한자(간체자)를 보고 올바른 한국어 뜻을 고르는 문제",
      fill_blank: "중국어 문장의 빈칸에 알맞은 한자 단어를 고르는 문제",
      dialogue: "시간·길 묻기·물건 사기 상황 대화에 알맞은 중국어 응답을 고르는 문제",
      listening_script: "듣기 평가 대비용 중국어 짧은 문장/대화를 듣고 내용을 파악하거나 알맞은 한자를 고르는 문제"
    };

    const diffMap = {
      easy: "기초 (단어와 기본 문장 중심, 보기가 명확함)",
      normal: "표준 (교재 8~10과 학교 시험 수준, 유사 한자 함정 포함)",
      hard: "실전 심화 (시간·방위·금액 표현 응용 및 문맥 추론 포함)"
    };

    const prompt = `당신은 한국인 학습자를 위한 중국어 시험 출제 전문가입니다.
아래 교재 단어 범위(제8과 시간·일과, 제9과 위치·길 묻기, 제10과 물건 사기·가격) 안에서 정확히 ${safeCount}개의 객관식(4지선다) 중국어 학습 문제를 만들어 주세요.

[출제 조건]
- 단원 범위: ${lessonScope === "all" ? "8과, 9과, 10과 전체" : `제${lessonScope}과`}
- 문제 유형: ${typeMap[quizType] || typeMap.mixed}
- 난이도: ${diffMap[difficulty] || diffMap.normal}
- 반드시 아래 단어 목록에 포함된 간체자와 표현을 중심으로 출제하세요:
${vocabSummary}

[중요 규칙]
1. 문제 지시문(questionKo), 중국어 지문(chinesePrompt), 보기(options)에는 한어병음(pinyin)을 절대 넣지 마세요. 오직 중국어 간체자와 한국어만 사용하세요.
2. options 배열의 각 보기 앞에는 "1. ", "2. ", "A. ", "① " 같은 번호를 절대 붙이지 말고 순수 보기 텍스트만 넣으세요.
3. questionKo나 chinesePrompt에 마크다운 기호(__, ** 등)를 사용하지 마세요.

[출력 JSON 스키마]
반드시 아래 형식의 순수 JSON 객체만 반환하세요:
{
  "title": "생성된 문제 세트 제목 (한국어)",
  "questions": [
    {
      "id": 1,
      "type": "문제 유형 태그 (예: 빈칸 채우기, 한자 뜻, 회화 응답, 듣기 대비)",
      "questionKo": "한국어 문제 지시문",
      "chinesePrompt": "문제에 제시되는 중국어 간체자 문장 또는 단어 (병음 제외, 없으면 빈 문자열)",
      "options": ["보기 내용1", "보기 내용2", "보기 내용3", "보기 내용4"],
      "answerIndex": 0,
      "explanation": "정답 이유와 핵심 한자·어법 해설 (한국어 2문장 이내)"
    }
  ]
}`;

    const result = await callGeminiWithFallback({
      apiKey,
      prompt,
      preferredModel: process.env.GEMINI_MODEL
    });

    if (result.errorStatus) {
      return res.status(result.errorStatus).json({
        error: `Google Gemini API 호출 실패 (${result.errorStatus})`,
        details: (result.errorText || "").slice(0, 400)
      });
    }

    const rawText = result.json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return res.status(502).json({ error: "Gemini API 응답에서 문제 텍스트를 찾을 수 없습니다." });
    }

    const parsed = JSON.parse(rawText);
    if (!parsed || !Array.isArray(parsed.questions)) {
      return res.status(502).json({ error: "생성된 문제 형식이 올바르지 않습니다." });
    }

    const sanitizedQuestions = parsed.questions.map((q, idx) => ({
      id: q.id ?? idx + 1,
      type: q.type || "실전 문제",
      questionKo: String(q.questionKo || "").replace(/__|(\*\*)/g, ""),
      chinesePrompt: String(q.chinesePrompt || "").replace(/__|(\*\*)/g, ""),
      pinyin: "",
      options: Array.isArray(q.options) ? q.options.map(cleanOptionText) : [],
      answerIndex: Number.isInteger(q.answerIndex) ? q.answerIndex : 0,
      explanation: String(q.explanation || "")
    }));

    return res.status(200).json({
      title: parsed.title || "Gemini AI 맞춤 문제",
      questions: sanitizedQuestions,
      usedModel: result.usedModel
    });
  } catch (err) {
    return res.status(500).json({
      error: "문제 생성 중 서버 오류가 발생했습니다.",
      details: err?.message || String(err)
    });
  }
}