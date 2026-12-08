import { LESSONS } from "./data/lessons.js";

// ===== State =====
const STORAGE_KNOWN = "zh_trainer_known_v1";
const STORAGE_WRONG = "zh_trainer_wrong_v1";

const state = {
  lessonFilter: "all",
  speechRate: 0.95,
  knownSet: new Set(JSON.parse(localStorage.getItem(STORAGE_KNOWN) || "[]")),
  wrongSet: new Set(JSON.parse(localStorage.getItem(STORAGE_WRONG) || "[]")),
  fcList: [],
  fcIndex: 0,
  wrWordIndex: 0,
  wrCharIndex: 0,
  listenQuestions: [],
  listenIndex: 0,
  listenScore: 0,
  listenAnswered: false,
  quizQuestions: [],
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  quizMode: "hanzi-to-ko"
};

const ALL_VOCAB = LESSONS.flatMap((l) =>
  l.vocab.map((v) => ({ ...v, lessonId: l.id, id: `${l.id}_${v.hanzi}` }))
);

function getFilteredVocab() {
  if (state.lessonFilter === "all") return [...ALL_VOCAB];
  return ALL_VOCAB.filter((v) => String(v.lessonId) === String(state.lessonFilter));
}

function saveProgress() {
  localStorage.setItem(STORAGE_KNOWN, JSON.stringify([...state.knownSet]));
  localStorage.setItem(STORAGE_WRONG, JSON.stringify([...state.wrongSet]));
  updateProgressPill();
}

function updateProgressPill() {
  const list = getFilteredVocab();
  const knownCount = list.filter((v) => state.knownSet.has(v.id)).length;
  document.getElementById("progressPill").textContent = `암기 ${knownCount} / ${list.length}`;
  document.getElementById("quizWrongBtn").textContent = `오답 복습 (${state.wrongSet.size})`;
}

// ===== Chinese TTS (Web Speech API) =====
function speakChinese(text, onEnd = null) {
  if (!("speechSynthesis" in window)) {
    alert("이 브라우저는 음성 합성을 지원하지 않습니다. Chrome 또는 Edge를 사용해 주세요.");
    return;
  }
  window.speechSynthesis.cancel();
  const clean = text.replace(/\(.*?\)/g, "").replace(/……/g, " ");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "zh-CN";
  utter.rate = state.speechRate;
  const voices = window.speechSynthesis.getVoices();
  const zhVoice =
    voices.find((v) => v.lang === "zh-CN" && v.name.includes("Google")) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("zh-cn")) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("zh"));
  if (zhVoice) utter.voice = zhVoice;
  if (onEnd) utter.onend = onEnd;
  window.speechSynthesis.speak(utter);
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// ===== Tab Navigation =====
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("lessonSelect").addEventListener("change", (e) => {
  state.lessonFilter = e.target.value;
  refreshAllViews();
});

document.getElementById("rateSelect").addEventListener("change", (e) => {
  state.speechRate = Number(e.target.value);
});

// ===== 1. Flashcards =====
function buildFlashcardList(shuffle = false) {
  const onlyUnlearned = document.getElementById("fcOnlyUnlearned").checked;
  let list = getFilteredVocab();
  if (onlyUnlearned) {
    list = list.filter((v) => !state.knownSet.has(v.id));
  }
  if (shuffle) {
    list.sort(() => Math.random() - 0.5);
  }
  state.fcList = list;
  state.fcIndex = 0;
  renderFlashcard();
}

function renderFlashcard() {
  const cardEl = document.getElementById("flashcard");
  const answerEl = document.getElementById("fcAnswer");
  const hintEl = document.getElementById("fcHint");
  answerEl.classList.add("hidden");
  hintEl.classList.remove("hidden");

  if (state.fcList.length === 0) {
    document.getElementById("fcBadge").textContent = "완료!";
    document.getElementById("fcCounter").textContent = "0 / 0";
    document.getElementById("fcHanzi").textContent = "太好了！";
    document.getElementById("fcPinyin").textContent = "Tài hǎo le!";
    document.getElementById("fcHint").textContent = "선택한 범위의 모든 단어를 암기했습니다.";
    return;
  }

  const item = state.fcList[state.fcIndex];
  const hidePy = document.getElementById("fcHidePinyin").checked;
  document.getElementById("fcBadge").textContent = `${item.lessonId}과 · ${item.category}`;
  document.getElementById("fcCounter").textContent = `${state.fcIndex + 1} / ${state.fcList.length}`;
  document.getElementById("fcHanzi").textContent = item.hanzi;
  document.getElementById("fcPinyin").textContent = hidePy ? "(병음 숨김)" : item.pinyin;
  document.getElementById("fcMeaning").textContent = `[${item.pos}] ${item.meaning}`;
  document.getElementById("fcExZh").textContent = item.example;
  document.getElementById("fcExPy").textContent = item.examplePinyin;
  document.getElementById("fcExKo").textContent = item.exampleKo;

  const known = state.knownSet.has(item.id);
  const toggleBtn = document.getElementById("fcToggleKnownBtn");
  toggleBtn.textContent = known ? "✓ 외움 해제" : "✓ 외움 체크";
  cardEl.style.borderColor = known ? "#9ed4b8" : "var(--border)";
}

document.getElementById("flashcard").addEventListener("click", () => {
  if (state.fcList.length === 0) return;
  document.getElementById("fcAnswer").classList.toggle("hidden");
  document.getElementById("fcHint").classList.toggle("hidden");
});
document.getElementById("fcPrevBtn").addEventListener("click", () => {
  if (!state.fcList.length) return;
  state.fcIndex = (state.fcIndex - 1 + state.fcList.length) % state.fcList.length;
  renderFlashcard();
});
document.getElementById("fcNextBtn").addEventListener("click", () => {
  if (!state.fcList.length) return;
  state.fcIndex = (state.fcIndex + 1) % state.fcList.length;
  renderFlashcard();
});
document.getElementById("fcSpeakWordBtn").addEventListener("click", () => {
  const item = state.fcList[state.fcIndex];
  if (item) speakChinese(item.hanzi);
});
document.getElementById("fcSpeakExBtn").addEventListener("click", () => {
  const item = state.fcList[state.fcIndex];
  if (item) speakChinese(item.example);
});
document.getElementById("fcToggleKnownBtn").addEventListener("click", () => {
  const item = state.fcList[state.fcIndex];
  if (!item) return;
  if (state.knownSet.has(item.id)) state.knownSet.delete(item.id);
  else state.knownSet.add(item.id);
  saveProgress();
  renderFlashcard();
  renderVocabGrid();
});
document.getElementById("fcHidePinyin").addEventListener("change", renderFlashcard);
document.getElementById("fcOnlyUnlearned").addEventListener("change", () => buildFlashcardList(false));
document.getElementById("fcShuffleBtn").addEventListener("click", () => buildFlashcardList(true));

// ===== 2. Vocab Grid =====
function renderVocabGrid() {
  const q = document.getElementById("vocabSearch").value.trim().toLowerCase();
  const hideMeaning = document.getElementById("vocabHideMeaning").checked;
  const grid = document.getElementById("vocabGrid");
  const list = getFilteredVocab().filter(
    (v) =>
      !q ||
      v.hanzi.includes(q) ||
      v.pinyin.toLowerCase().includes(q) ||
      v.meaning.toLowerCase().includes(q)
  );

  grid.innerHTML = "";
  list.forEach((item) => {
    const known = state.knownSet.has(item.id);
    const card = document.createElement("div");
    card.className = `vocab-card ${known ? "known" : ""}`;
    card.innerHTML = `
      <div class="vc-head">
        <span class="badge">${item.lessonId}과 · ${item.pos}</span>
        <button class="btn btn-outline btn-sm speak-btn">🔊</button>
      </div>
      <div class="vc-hanzi" lang="zh-Hans">${item.hanzi}</div>
      <div class="vc-pinyin">${item.pinyin}</div>
      <div class="vc-meaning">${hideMeaning ? "••••••" : item.meaning}</div>
      <div class="vc-ex"><span lang="zh-Hans">${item.example}</span><br/>${hideMeaning ? "" : item.exampleKo}</div>
      <div class="vc-btns">
        <button class="btn btn-sm ${known ? "btn-success" : "btn-outline"} know-btn">
          ${known ? "✓ 암기 완료" : "외움 표시"}
        </button>
      </div>
    `;
    card.querySelector(".speak-btn").addEventListener("click", () => speakChinese(item.hanzi));
    card.querySelector(".vc-hanzi").addEventListener("click", () => speakChinese(item.hanzi));
    card.querySelector(".know-btn").addEventListener("click", () => {
      if (state.knownSet.has(item.id)) state.knownSet.delete(item.id);
      else state.knownSet.add(item.id);
      saveProgress();
      renderVocabGrid();
      renderFlashcard();
    });
    grid.appendChild(card);
  });
}

document.getElementById("vocabSearch").addEventListener("input", renderVocabGrid);
document.getElementById("vocabHideMeaning").addEventListener("change", renderVocabGrid);

// ===== 3. Writing Canvas =====
const canvas = document.getElementById("writingCanvas");
const ctx = canvas.getContext("2d");
let drawing = false;

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function getPointerPos(e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  };
}

canvas.addEventListener("pointerdown", (e) => {
  drawing = true;
  canvas.setPointerCapture(e.pointerId);
  const { x, y } = getPointerPos(e);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#1f2421";
});

canvas.addEventListener("pointermove", (e) => {
  if (!drawing) return;
  const { x, y } = getPointerPos(e);
  ctx.lineTo(x, y);
  ctx.stroke();
});

canvas.addEventListener("pointerup", () => { drawing = false; });
canvas.addEventListener("pointercancel", () => { drawing = false; });

function renderWritingWord() {
  const list = getFilteredVocab();
  if (!list.length) return;
  state.wrWordIndex = state.wrWordIndex % list.length;
  const item = list[state.wrWordIndex];
  const chars = [...item.hanzi.replace(/[()（）·…\s]/g, "")];
  if (state.wrCharIndex >= chars.length) state.wrCharIndex = 0;

  document.getElementById("wrLessonBadge").textContent = `${item.lessonId}과 · ${item.category}`;
  document.getElementById("wrWordTitle").textContent = item.hanzi;
  document.getElementById("wrWordPy").textContent = item.pinyin;
  document.getElementById("wrWordKo").textContent = item.meaning;

  const sel = document.getElementById("wrCharSelector");
  sel.innerHTML = "";
  chars.forEach((ch, idx) => {
    const b = document.createElement("button");
    b.className = `char-btn ${idx === state.wrCharIndex ? "active" : ""}`;
    b.lang = "zh-Hans";
    b.textContent = ch;
    b.addEventListener("click", () => {
      state.wrCharIndex = idx;
      clearCanvas();
      renderWritingWord();
    });
    sel.appendChild(b);
  });

  const showGuide = document.getElementById("wrShowGuide").checked;
  const guideEl = document.getElementById("wrGuideChar");
  guideEl.textContent = showGuide ? (chars[state.wrCharIndex] || "") : "";
}

document.getElementById("wrShowGuide").addEventListener("change", renderWritingWord);
document.getElementById("wrClearBtn").addEventListener("click", clearCanvas);
document.getElementById("wrSpeakBtn").addEventListener("click", () => {
  const list = getFilteredVocab();
  if (list[state.wrWordIndex]) speakChinese(list[state.wrWordIndex].hanzi);
});
document.getElementById("wrPrevWordBtn").addEventListener("click", () => {
  const list = getFilteredVocab();
  state.wrWordIndex = (state.wrWordIndex - 1 + list.length) % list.length;
  state.wrCharIndex = 0;
  clearCanvas();
  renderWritingWord();
});
document.getElementById("wrNextWordBtn").addEventListener("click", () => {
  const list = getFilteredVocab();
  state.wrWordIndex = (state.wrWordIndex + 1) % list.length;
  state.wrCharIndex = 0;
  clearCanvas();
  renderWritingWord();
});

// ===== 4. Listening Test =====
function pickRandomDistractors(correct, pool, count = 3) {
  const others = pool.filter((v) => v.hanzi !== correct.hanzi).sort(() => Math.random() - 0.5);
  return others.slice(0, count);
}

function startListeningTest() {
  const pool = getFilteredVocab();
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(10, pool.length));
  state.listenQuestions = shuffled;
  state.listenIndex = 0;
  state.listenScore = 0;
  renderListeningQuestion();
}

function renderListeningQuestion() {
  const mode = document.getElementById("listenModeSelect").value;
  const q = state.listenQuestions[state.listenIndex];
  const fb = document.getElementById("listenFeedback");
  const nextBtn = document.getElementById("listenNextBtn");
  const hintText = document.getElementById("listenHintText");
  fb.classList.add("hidden");
  nextBtn.classList.add("hidden");
  hintText.classList.add("hidden");
  state.listenAnswered = false;

  if (!q) {
    document.getElementById("listenChoiceArea").innerHTML =
      `<div style="grid-column:1/-1;text-align:center;padding:18px;">
        <h3>듣기 평가 완료!</h3>
        <p>점수: <strong>${state.listenScore} / ${state.listenQuestions.length}</strong></p>
      </div>`;
    document.getElementById("listenTypingArea").classList.add("hidden");
    return;
  }

  document.getElementById("listenProgress").textContent = `${state.listenIndex + 1} / ${state.listenQuestions.length}`;
  document.getElementById("listenScore").textContent = `정답 ${state.listenScore}`;
  hintText.textContent = `${q.pinyin} (${q.meaning})`;

  const choiceArea = document.getElementById("listenChoiceArea");
  const typingArea = document.getElementById("listenTypingArea");

  if (mode === "choice") {
    choiceArea.classList.remove("hidden");
    typingArea.classList.add("hidden");
    const options = [q, ...pickRandomDistractors(q, ALL_VOCAB, 3)].sort(() => Math.random() - 0.5);
    choiceArea.innerHTML = "";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.lang = "zh-Hans";
      btn.textContent = opt.hanzi;
      btn.addEventListener("click", () => {
        if (state.listenAnswered) return;
        state.listenAnswered = true;
        const ok = opt.hanzi === q.hanzi;
        if (ok) {
          state.listenScore++;
          btn.classList.add("correct");
          fb.className = "feedback ok";
          fb.textContent = `정답! ${q.hanzi} (${q.pinyin}) — ${q.meaning}`;
        } else {
          state.wrongSet.add(q.id);
          saveProgress();
          btn.classList.add("wrong");
          choiceArea.querySelectorAll(".option-btn").forEach((b) => {
            if (b.textContent === q.hanzi) b.classList.add("correct");
          });
          fb.className = "feedback err";
          fb.textContent = `오답! 정답은 ${q.hanzi} (${q.pinyin}) — ${q.meaning}`;
        }
        fb.classList.remove("hidden");
        nextBtn.classList.remove("hidden");
      });
      choiceArea.appendChild(btn);
    });
  } else {
    choiceArea.classList.add("hidden");
    typingArea.classList.remove("hidden");
    document.getElementById("listenTypingInput").value = "";
    document.getElementById("listenTypingInput").focus();
  }
}

document.getElementById("listenStartBtn").addEventListener("click", startListeningTest);
document.getElementById("listenModeSelect").addEventListener("change", renderListeningQuestion);
document.getElementById("listenPlayBtn").addEventListener("click", () => {
  const q = state.listenQuestions[state.listenIndex];
  if (q) speakChinese(q.hanzi);
});
document.getElementById("listenHintBtn").addEventListener("click", () => {
  document.getElementById("listenHintText").classList.toggle("hidden");
});
document.getElementById("listenSubmitTypingBtn").addEventListener("click", () => {
  if (state.listenAnswered) return;
  const q = state.listenQuestions[state.listenIndex];
  if (!q) return;
  const ans = document.getElementById("listenTypingInput").value.trim();
  const cleanTarget = q.hanzi.replace(/[()（）]/g, "");
  state.listenAnswered = true;
  const fb = document.getElementById("listenFeedback");
  if (ans === q.hanzi || ans === cleanTarget) {
    state.listenScore++;
    fb.className = "feedback ok";
    fb.textContent = `정답! ${q.hanzi} (${q.pinyin}) — ${q.meaning}`;
  } else {
    state.wrongSet.add(q.id);
    saveProgress();
    fb.className = "feedback err";
    fb.textContent = `오답! 입력: "${ans || "(비어 있음)"}" / 정답: ${q.hanzi} (${q.pinyin}) — ${q.meaning}`;
  }
  fb.classList.remove("hidden");
  document.getElementById("listenNextBtn").classList.remove("hidden");
});
document.getElementById("listenNextBtn").addEventListener("click", () => {
  state.listenIndex++;
  renderListeningQuestion();
  const nextQ = state.listenQuestions[state.listenIndex];
  if (nextQ) speakChinese(nextQ.hanzi);
});

// ===== 5. 4-Choice Quiz =====
function startQuiz(onlyWrong = false) {
  state.quizMode = document.getElementById("quizTypeSelect").value;
  let pool = onlyWrong
    ? ALL_VOCAB.filter((v) => state.wrongSet.has(v.id))
    : getFilteredVocab();
  if (!pool.length) {
    alert(onlyWrong ? "저장된 오답이 없습니다!" : "단어가 없습니다.");
    return;
  }
  state.quizQuestions = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(10, pool.length));
  state.quizIndex = 0;
  state.quizScore = 0;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = state.quizQuestions[state.quizIndex];
  const optsEl = document.getElementById("quizOptions");
  const fb = document.getElementById("quizFeedback");
  const nextBtn = document.getElementById("quizNextBtn");
  fb.classList.add("hidden");
  nextBtn.classList.add("hidden");
  state.quizAnswered = false;

  if (!q) {
    document.getElementById("quizPrompt").textContent = `퀴즈 완료! ${state.quizScore} / ${state.quizQuestions.length}`;
    optsEl.innerHTML = "";
    return;
  }

  document.getElementById("quizProgress").textContent = `${state.quizIndex + 1} / ${state.quizQuestions.length}`;
  document.getElementById("quizScore").textContent = `정답 ${state.quizScore}`;

  const promptEl = document.getElementById("quizPrompt");
  if (state.quizMode === "hanzi-to-ko") {
    promptEl.lang = "zh-Hans";
    promptEl.textContent = q.hanzi;
  } else if (state.quizMode === "ko-to-hanzi") {
    promptEl.lang = "ko";
    promptEl.textContent = q.meaning;
  } else {
    promptEl.lang = "en";
    promptEl.textContent = q.pinyin;
  }

  const options = [q, ...pickRandomDistractors(q, ALL_VOCAB, 3)].sort(() => Math.random() - 0.5);
  optsEl.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    if (state.quizMode === "hanzi-to-ko") {
      btn.textContent = opt.meaning;
    } else {
      btn.lang = "zh-Hans";
      btn.textContent = opt.hanzi;
    }
    btn.addEventListener("click", () => {
      if (state.quizAnswered) return;
      state.quizAnswered = true;
      const ok = opt.id === q.id;
      if (ok) {
        state.quizScore++;
        state.wrongSet.delete(q.id);
        saveProgress();
        btn.classList.add("correct");
        fb.className = "feedback ok";
        fb.textContent = `정답! ${q.hanzi} (${q.pinyin}) — ${q.meaning}`;
      } else {
        state.wrongSet.add(q.id);
        saveProgress();
        btn.classList.add("wrong");
        optsEl.querySelectorAll(".option-btn").forEach((b) => {
          const expected = state.quizMode === "hanzi-to-ko" ? q.meaning : q.hanzi;
          if (b.textContent === expected) b.classList.add("correct");
        });
        fb.className = "feedback err";
        fb.textContent = `오답! 정답: ${q.hanzi} (${q.pinyin}) — ${q.meaning}`;
      }
      fb.classList.remove("hidden");
      nextBtn.classList.remove("hidden");
    });
    optsEl.appendChild(btn);
  });
}

document.getElementById("quizStartBtn").addEventListener("click", () => startQuiz(false));
document.getElementById("quizWrongBtn").addEventListener("click", () => startQuiz(true));
document.getElementById("quizSpeakPromptBtn").addEventListener("click", () => {
  const q = state.quizQuestions[state.quizIndex];
  if (q) speakChinese(q.hanzi);
});
document.getElementById("quizNextBtn").addEventListener("click", () => {
  state.quizIndex++;
  renderQuizQuestion();
});

// ===== 6. Dialogues & Grammar =====
function renderDialogues() {
  const hidePy = document.getElementById("dlgHidePinyin").checked;
  const hideKo = document.getElementById("dlgHideKo").checked;
  const container = document.getElementById("dialoguesContainer");
  const lessons = state.lessonFilter === "all"
    ? LESSONS
    : LESSONS.filter((l) => String(l.id) === String(state.lessonFilter));

  container.innerHTML = "";
  lessons.forEach((lesson) => {
    lesson.dialogues.forEach((dlg) => {
      const card = document.createElement("div");
      card.className = "lesson-dlg-card";
      card.innerHTML = `
        <div class="lesson-dlg-head">
          <h3>${lesson.title} · ${dlg.title}</h3>
          <button class="btn btn-secondary btn-sm play-all-btn">▶ 전체 연속 듣기</button>
        </div>
        <div class="dlg-lines"></div>
      `;
      const linesWrap = card.querySelector(".dlg-lines");
      dlg.lines.forEach((ln) => {
        const row = document.createElement("div");
        row.className = "dlg-line";
        row.innerHTML = `
          <div class="dlg-speaker" lang="zh-Hans">${ln.speaker}</div>
          <div>
            <div class="dlg-zh" lang="zh-Hans">${ln.hanzi}</div>
            ${hidePy ? "" : `<div class="dlg-py">${ln.pinyin}</div>`}
            ${hideKo ? "" : `<div class="dlg-ko">${ln.ko}</div>`}
          </div>
          <button class="btn btn-outline btn-sm">🔊</button>
        `;
        row.querySelector("button").addEventListener("click", () => speakChinese(ln.hanzi));
        linesWrap.appendChild(row);
      });

      card.querySelector(".play-all-btn").addEventListener("click", () => {
        let idx = 0;
        const playNext = () => {
          if (idx >= dlg.lines.length) return;
          speakChinese(dlg.lines[idx].hanzi, () => {
            idx++;
            setTimeout(playNext, 350);
          });
        };
        playNext();
      });
      container.appendChild(card);
    });

    const grammarCard = document.createElement("div");
    grammarCard.className = "lesson-dlg-card";
    grammarCard.innerHTML = `
      <div class="grammar-box">
        <strong>${lesson.title} 핵심 어법</strong>
        <ul>${lesson.grammarNotes.map((n) => `<li>${n}</li>`).join("")}</ul>
      </div>
    `;
    container.appendChild(grammarCard);
  });
}

document.getElementById("dlgHidePinyin").addEventListener("change", renderDialogues);
document.getElementById("dlgHideKo").addEventListener("change", renderDialogues);

// ===== 7. Google Gemini AI Quiz Generator (/api/generate-quiz) =====
function stripLeadingNumber(text) {
  return String(text || "")
    .replace(/^\s*(?:[1-4]|[A-Da-d])[\.\)\-:]\s*/, "")
    .replace(/^\s*[①②③④]\s*/, "")
    .trim();
}

document.getElementById("aiGenerateBtn").addEventListener("click", async () => {
  const btn = document.getElementById("aiGenerateBtn");
  const statusEl = document.getElementById("aiStatusText");
  const outputEl = document.getElementById("aiQuizOutput");

  const lessonScope = document.getElementById("aiLessonScope").value;
  const quizType = document.getElementById("aiQuizType").value;
  const difficulty = document.getElementById("aiDifficulty").value;
  const count = Number(document.getElementById("aiCount").value);
  const customApiKey = document.getElementById("customApiKey").value.trim();

  const targetVocab = lessonScope === "all"
    ? ALL_VOCAB
    : ALL_VOCAB.filter((v) => String(v.lessonId) === String(lessonScope));

  btn.disabled = true;
  statusEl.textContent = "Google Gemini가 8~10과 범위의 새 문제를 출제하고 있습니다...";
  outputEl.innerHTML = "";

  try {
    const res = await fetch("/api/generate-quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lessonScope,
        quizType,
        difficulty,
        count,
        vocabList: targetVocab.map(({ hanzi, meaning }) => ({ hanzi, meaning })),
        customApiKey
      })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }

    statusEl.textContent = `"${data.title || "AI 맞춤 문제"}" (${data.questions.length}문제) 생성 완료!`;
    renderAiQuiz(data);
  } catch (err) {
    statusEl.textContent = "";
    outputEl.innerHTML = `
      <div class="feedback err">
        AI 문제 생성 실패: ${err.message}<br/>
        <small>Vercel에 배포한 뒤 프로젝트 설정에서 <code>GEMINI_API_KEY</code> 환경변수를 등록하거나, 위의 "API 키 설정"란에 Google AI Studio 키를 입력해 주세요.</small>
      </div>
    `;
  } finally {
    btn.disabled = false;
  }
});

function renderAiQuiz(data) {
  const outputEl = document.getElementById("aiQuizOutput");
  outputEl.innerHTML = `<h3>${data.title || "Gemini AI 맞춤 문제"}</h3>`;

  data.questions.forEach((q, idx) => {
    const card = document.createElement("div");
    card.className = "ai-q-card";
    card.innerHTML = `
      <div class="ai-q-head">
        <span class="badge">Q${idx + 1} · ${q.type || "실전 문제"}</span>
        ${q.chinesePrompt ? `<button class="btn btn-outline btn-sm ai-speak-btn">🔊 지문 듣기</button>` : ""}
      </div>
      <div style="font-weight:700;margin-bottom:6px;">${q.questionKo}</div>
      ${q.chinesePrompt ? `<div class="ai-q-zh" lang="zh-Hans">${q.chinesePrompt}</div>` : ""}
      <div class="options-grid"></div>
      <div class="ai-exp hidden"></div>
    `;

    if (q.chinesePrompt) {
      card.querySelector(".ai-speak-btn").addEventListener("click", () => speakChinese(q.chinesePrompt));
    }

    const optsWrap = card.querySelector(".options-grid");
    const expEl = card.querySelector(".ai-exp");
    let answered = false;

    (q.options || []).forEach((optText, optIdx) => {
      const cleanOpt = stripLeadingNumber(optText);
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = `${optIdx + 1}. ${cleanOpt}`;
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const ok = optIdx === q.answerIndex;
        btn.classList.add(ok ? "correct" : "wrong");
        if (!ok) {
          const allBtns = optsWrap.querySelectorAll(".option-btn");
          if (allBtns[q.answerIndex]) allBtns[q.answerIndex].classList.add("correct");
        }
        expEl.innerHTML = `<strong>${ok ? "✓ 정답입니다!" : "✗ 아쉽습니다!"}</strong> ${q.explanation || ""}`;
        expEl.classList.remove("hidden");
      });
      optsWrap.appendChild(btn);
    });

    outputEl.appendChild(card);
  });
}

// ===== Init =====
function refreshAllViews() {
  updateProgressPill();
  buildFlashcardList(false);
  renderVocabGrid();
  state.wrWordIndex = 0;
  state.wrCharIndex = 0;
  clearCanvas();
  renderWritingWord();
  startListeningTest();
  startQuiz(false);
  renderDialogues();
}

refreshAllViews();