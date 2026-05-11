const fallbackLessons = [
  {
    title: "Ordering at a cafe",
    goal: "Order a drink, ask for a recommendation, and choose whether to stay or take it to go.",
    summary: "Use おすすめは何ですか to ask for a recommendation, 〜にします to choose, and 店内で for staying in the cafe.",
    lines: [
      {
        speaker: "Staff",
        ja: "いらっしゃいませ。ご注文はお決まりですか。",
        romaji: "Irasshaimase. Go-chuumon wa o-kimari desu ka.",
        en: "Welcome. Have you decided what you would like to order?",
      },
      {
        speaker: "You",
        ja: "まだです。おすすめは何ですか。",
        romaji: "Mada desu. Osusume wa nan desu ka.",
        en: "Not yet. What do you recommend?",
      },
      {
        speaker: "Staff",
        ja: "今日は抹茶ラテが人気です。",
        romaji: "Kyou wa matcha rate ga ninki desu.",
        en: "The matcha latte is popular today.",
      },
      {
        speaker: "You",
        ja: "じゃあ、抹茶ラテにします。店内で飲みます。",
        romaji: "Jaa, matcha rate ni shimasu. Tennai de nomimasu.",
        en: "Then I'll have the matcha latte. I'll drink it here.",
      },
      {
        speaker: "Staff",
        ja: "サイズはどうしますか。",
        romaji: "Saizu wa dou shimasu ka.",
        en: "What size would you like?",
      },
      {
        speaker: "You",
        ja: "小さいサイズでお願いします。",
        romaji: "Chiisai saizu de onegai shimasu.",
        en: "Small size, please.",
      },
    ],
    vocab: [
      ["いらっしゃいませ", "irasshaimase", "welcome"],
      ["お決まり", "o-kimari", "decided"],
      ["まだ", "mada", "not yet"],
      ["おすすめ", "osusume", "recommendation"],
      ["人気", "ninki", "popular"],
      ["にします", "ni shimasu", "I'll choose"],
      ["店内で", "tennai de", "inside the shop"],
      ["飲みます", "nomimasu", "drink"],
      ["小さい", "chiisai", "small"],
      ["おねがいします", "onegai shimasu", "please"],
    ],
  },
  {
    title: "Meeting a classmate",
    goal: "Introduce yourself, say where you are from, and ask a follow-up question.",
    summary: "Use 〜から来ました for where you came from, 〜を勉強しています for what you study, and どうして for why.",
    lines: [
      {
        speaker: "You",
        ja: "はじめまして。サムといいます。シンガポールから来ました。",
        romaji: "Hajimemashite. Samu to iimasu. Shingapooru kara kimashita.",
        en: "Nice to meet you. I'm Sam. I came from Singapore.",
      },
      {
        speaker: "Aki",
        ja: "はじめまして。アキです。日本語を勉強していますか。",
        romaji: "Hajimemashite. Aki desu. Nihongo o benkyou shite imasu ka.",
        en: "Nice to meet you. I'm Aki. Are you studying Japanese?",
      },
      {
        speaker: "You",
        ja: "はい、でもまだ少しだけです。",
        romaji: "Hai, demo mada sukoshi dake desu.",
        en: "Yes, but only a little so far.",
      },
      {
        speaker: "Aki",
        ja: "どうして日本語を勉強したいですか。",
        romaji: "Doushite Nihongo o benkyou shitai desu ka.",
        en: "Why do you want to study Japanese?",
      },
      {
        speaker: "You",
        ja: "日本へ旅行したいからです。アニメも好きです。",
        romaji: "Nihon e ryokou shitai kara desu. Anime mo suki desu.",
        en: "Because I want to travel to Japan. I also like anime.",
      },
      {
        speaker: "Aki",
        ja: "いいですね。いっしょに練習しましょう。",
        romaji: "Ii desu ne. Issho ni renshuu shimashou.",
        en: "That sounds nice. Let's practice together.",
      },
    ],
    vocab: [
      ["はじめまして", "hajimemashite", "nice to meet you"],
      ["といいます", "to iimasu", "am called"],
      ["から来ました", "kara kimashita", "came from"],
      ["勉強しています", "benkyou shite imasu", "am studying"],
      ["まだ", "mada", "still / yet"],
      ["少しだけ", "sukoshi dake", "only a little"],
      ["どうして", "doushite", "why"],
      ["旅行したい", "ryokou shitai", "want to travel"],
      ["好き", "suki", "like"],
      ["練習しましょう", "renshuu shimashou", "let's practice"],
    ],
  },
  {
    title: "Asking for directions",
    goal: "Ask where a place is and confirm how long it takes to walk there.",
    summary: "Use 〜へ行きたいです for where you want to go, 歩いて for on foot, and 何分ぐらい for about how many minutes.",
    lines: [
      {
        speaker: "You",
        ja: "すみません。駅へ行きたいです。",
        romaji: "Sumimasen. Eki e ikitai desu.",
        en: "Excuse me. I want to go to the station.",
      },
      {
        speaker: "Local",
        ja: "この道をまっすぐ行って、二つ目の角を右に曲がってください。",
        romaji: "Kono michi o massugu itte, futatsu-me no kado o migi ni magatte kudasai.",
        en: "Go straight on this road, then turn right at the second corner.",
      },
      {
        speaker: "You",
        ja: "歩いて何分ぐらいですか。",
        romaji: "Aruite nan-pun gurai desu ka.",
        en: "About how many minutes is it on foot?",
      },
      {
        speaker: "Local",
        ja: "たぶん十分ぐらいです。",
        romaji: "Tabun juppun gurai desu.",
        en: "Probably about ten minutes.",
      },
      {
        speaker: "You",
        ja: "わかりました。ありがとうございます。",
        romaji: "Wakarimashita. Arigatou gozaimasu.",
        en: "I understand. Thank you very much.",
      },
      {
        speaker: "Local",
        ja: "気をつけて。",
        romaji: "Ki o tsukete.",
        en: "Take care.",
      },
    ],
    vocab: [
      ["すみません", "sumimasen", "excuse me / sorry"],
      ["駅", "eki", "station"],
      ["行きたい", "ikitai", "want to go"],
      ["この道", "kono michi", "this road"],
      ["まっすぐ", "massugu", "straight ahead"],
      ["二つ目", "futatsu-me", "second"],
      ["角", "kado", "corner"],
      ["右", "migi", "right"],
      ["曲がってください", "magatte kudasai", "please turn"],
      ["歩いて", "aruite", "on foot / walking"],
      ["何分ぐらい", "nan-pun gurai", "about how many minutes"],
      ["たぶん", "tabun", "probably"],
      ["気をつけて", "ki o tsukete", "take care"],
    ],
  },
  {
    title: "Weekend plans",
    goal: "Talk about plans, invite someone, and respond naturally.",
    summary: "Use 週末 for weekend, 〜つもりです for plans, and 一緒に for doing something together.",
    lines: [
      {
        speaker: "Mina",
        ja: "週末は何をするつもりですか。",
        romaji: "Shuumatsu wa nani o suru tsumori desu ka.",
        en: "What are you planning to do this weekend?",
      },
      {
        speaker: "You",
        ja: "土曜日に日本語を勉強して、日曜日に映画を見たいです。",
        romaji: "Doyoubi ni Nihongo o benkyou shite, nichiyoubi ni eiga o mitai desu.",
        en: "On Saturday I'll study Japanese, and on Sunday I want to watch a movie.",
      },
      {
        speaker: "Mina",
        ja: "いいですね。どんな映画が好きですか。",
        romaji: "Ii desu ne. Donna eiga ga suki desu ka.",
        en: "Nice. What kind of movies do you like?",
      },
      {
        speaker: "You",
        ja: "コメディが好きです。でもホラーは少し苦手です。",
        romaji: "Komedii ga suki desu. Demo horaa wa sukoshi nigate desu.",
        en: "I like comedies. But I'm not very good with horror.",
      },
      {
        speaker: "Mina",
        ja: "じゃあ、一緒にコメディを見ませんか。",
        romaji: "Jaa, issho ni komedii o mimasen ka.",
        en: "Then, would you like to watch a comedy together?",
      },
      {
        speaker: "You",
        ja: "ぜひ。何時に会いましょうか。",
        romaji: "Zehi. Nanji ni aimashou ka.",
        en: "Definitely. What time should we meet?",
      },
    ],
    vocab: [
      ["週末", "shuumatsu", "weekend"],
      ["何をする", "nani o suru", "do what"],
      ["つもりです", "tsumori desu", "plan to"],
      ["土曜日", "doyoubi", "Saturday"],
      ["日曜日", "nichiyoubi", "Sunday"],
      ["映画", "eiga", "movie"],
      ["見たい", "mitai", "want to watch"],
      ["どんな", "donna", "what kind of"],
      ["苦手", "nigate", "not good at / dislike"],
      ["一緒に", "issho ni", "together"],
      ["ぜひ", "zehi", "definitely"],
      ["何時", "nanji", "what time"],
    ],
  },
];

const lessons = window.hibiLessons || fallbackLessons;

const quizItems = lessons.flatMap((lesson) =>
  lesson.vocab.map(([ja, romaji, en]) => ({
    ja,
    romaji,
    en,
    lesson: lesson.title,
  })),
);

const kana = [
  ["あ", "a"],
  ["い", "i"],
  ["う", "u"],
  ["え", "e"],
  ["お", "o"],
  ["か", "ka"],
  ["き", "ki"],
  ["く", "ku"],
  ["け", "ke"],
  ["こ", "ko"],
  ["さ", "sa"],
  ["し", "shi"],
  ["す", "su"],
  ["せ", "se"],
  ["そ", "so"],
];

const storageKey = "hibiJapaneseProgress";
const scheduleStartDate = new Date(2026, 4, 3);
const todayKey = getLocalDateKey(new Date());
const dailyLessonIndex = getDailyLessonIndex();

const state = {
  lessonIndex: dailyLessonIndex,
  quizIndex: 0,
  selectedAnswer: false,
  progress: loadProgress(),
};

const els = {
  tabs: document.querySelectorAll(".tab"),
  views: {
    lesson: document.querySelector("#lesson-view"),
    kana: document.querySelector("#kana-view"),
    quiz: document.querySelector("#quiz-view"),
    review: document.querySelector("#review-view"),
  },
  lessonLabel: document.querySelector("#lesson-label"),
  lessonTopic: document.querySelector("#lesson-topic"),
  conversationLines: document.querySelector("#conversation-lines"),
  lessonGoal: document.querySelector("#lesson-goal"),
  lessonSummary: document.querySelector("#lesson-summary"),
  vocabCount: document.querySelector("#vocab-count"),
  vocabList: document.querySelector("#vocab-list"),
  prevPhrase: document.querySelector("#prev-phrase"),
  nextPhrase: document.querySelector("#next-phrase"),
  markLearned: document.querySelector("#mark-learned"),
  kanaGrid: document.querySelector("#kana-grid"),
  kanaScore: document.querySelector("#kana-score"),
  quizProgress: document.querySelector("#quiz-progress"),
  quizResult: document.querySelector("#quiz-result"),
  quizQuestion: document.querySelector("#quiz-question"),
  quizJa: document.querySelector("#quiz-ja"),
  quizChoices: document.querySelector("#quiz-choices"),
  nextQuestion: document.querySelector("#next-question"),
  reviewDate: document.querySelector("#review-date"),
  learnedCount: document.querySelector("#learned-count"),
  kanaCount: document.querySelector("#kana-count"),
  quizCount: document.querySelector("#quiz-count"),
  streakCount: document.querySelector("#streak-count"),
  reflection: document.querySelector("#reflection"),
};

function loadProgress() {
  const fallback = {
    learned: [],
    knownKana: [],
    correctAnswers: 0,
    reflection: "",
    lastStudyDate: "",
    streak: 0,
  };

  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(storageKey)) };
  } catch {
    return fallback;
  }
}

function getLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDailyLessonIndex() {
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const dayNumber = Math.max(0, Math.floor((todayStart - scheduleStartDate) / 86400000));
  return dayNumber % lessons.length;
}

function saveProgress() {
  if (state.progress.lastStudyDate !== todayKey) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = yesterday.toISOString().slice(0, 10);
    state.progress.streak = state.progress.lastStudyDate === yesterdayKey ? state.progress.streak + 1 : 1;
    state.progress.lastStudyDate = todayKey;
  }

  localStorage.setItem(storageKey, JSON.stringify(state.progress));
  renderReview();
}

function setMode(mode) {
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.mode === mode));
  Object.entries(els.views).forEach(([name, view]) => view.classList.toggle("hidden", name !== mode));
}

function renderLesson() {
  const lesson = lessons[state.lessonIndex];
  const labelPrefix = state.lessonIndex === dailyLessonIndex ? "Today's conversation" : "Extra conversation";
  const dateLabel = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(new Date());
  els.lessonLabel.textContent = `${labelPrefix} for ${dateLabel}`;
  els.lessonTopic.textContent = lesson.title;
  els.lessonGoal.textContent = lesson.goal;
  els.lessonSummary.textContent = lesson.summary;
  els.vocabCount.textContent = `${lesson.vocab.length} words`;
  els.markLearned.textContent = state.progress.learned.includes(lesson.title) ? "Practiced" : "Mark practiced";

  els.conversationLines.innerHTML = "";
  lesson.lines.forEach((line) => {
    const item = document.createElement("div");
    item.className = "line";
    item.innerHTML = `
      <div class="speaker">${line.speaker}</div>
      <div>
        <div class="line-ja">${line.ja}</div>
        <div class="line-romaji">${line.romaji}</div>
        <div class="line-en">${line.en}</div>
      </div>
    `;
    els.conversationLines.append(item);
  });

  els.vocabList.innerHTML = "";
  lesson.vocab.forEach(([ja, romaji, en]) => {
    const item = document.createElement("div");
    item.className = "vocab-item";
    item.innerHTML = `
      <span class="vocab-ja">${ja}</span>
      <span class="vocab-romaji">${romaji}</span>
      <span class="vocab-en">${en}</span>
    `;
    els.vocabList.append(item);
  });
}

function shiftLesson(direction) {
  state.lessonIndex = (state.lessonIndex + direction + lessons.length) % lessons.length;
  renderLesson();
}

function markLessonPracticed() {
  const lesson = lessons[state.lessonIndex];
  if (!state.progress.learned.includes(lesson.title)) {
    state.progress.learned.push(lesson.title);
  }
  saveProgress();
  renderLesson();
}

function renderKana() {
  els.kanaGrid.innerHTML = "";
  kana.forEach(([symbol, sound]) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "kana-tile";
    tile.classList.toggle("known", state.progress.knownKana.includes(symbol));
    tile.innerHTML = `<strong>${symbol}</strong><span>${sound}</span>`;
    tile.addEventListener("click", () => {
      if (state.progress.knownKana.includes(symbol)) {
        state.progress.knownKana = state.progress.knownKana.filter((item) => item !== symbol);
      } else {
        state.progress.knownKana.push(symbol);
      }
      saveProgress();
      renderKana();
    });
    els.kanaGrid.append(tile);
  });
  els.kanaScore.textContent = `${state.progress.knownKana.length} / ${kana.length} known`;
}

function buildQuizQuestion() {
  const answer = quizItems[state.quizIndex % quizItems.length];
  const choices = [answer.en];
  while (choices.length < 4) {
    const option = quizItems[Math.floor(Math.random() * quizItems.length)].en;
    if (!choices.includes(option)) {
      choices.push(option);
    }
  }
  return {
    answer,
    choices: choices.sort(() => Math.random() - 0.5),
  };
}

function renderQuiz() {
  state.selectedAnswer = false;
  const question = buildQuizQuestion();
  els.quizProgress.textContent = `Question ${(state.quizIndex % 5) + 1} of 5`;
  els.quizResult.textContent = question.answer.lesson;
  els.quizQuestion.textContent = "Choose the meaning of this vocabulary word.";
  els.quizJa.textContent = question.answer.ja;
  els.quizChoices.innerHTML = "";

  question.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = choice;
    button.addEventListener("click", () => selectChoice(button, choice, question.answer.en));
    els.quizChoices.append(button);
  });
}

function selectChoice(button, choice, answer) {
  if (state.selectedAnswer) {
    return;
  }

  state.selectedAnswer = true;
  const isCorrect = choice === answer;
  button.classList.add(isCorrect ? "correct" : "incorrect");
  els.quizResult.textContent = isCorrect ? "Correct" : `Answer: ${answer}`;

  if (isCorrect) {
    state.progress.correctAnswers += 1;
    saveProgress();
  }

  [...els.quizChoices.children].forEach((choiceButton) => {
    if (choiceButton.textContent === answer) {
      choiceButton.classList.add("correct");
    }
  });
}

function nextQuestion() {
  state.quizIndex += 1;
  renderQuiz();
}

function renderReview() {
  els.learnedCount.textContent = state.progress.learned.length;
  els.kanaCount.textContent = state.progress.knownKana.length;
  els.quizCount.textContent = state.progress.correctAnswers;
  els.streakCount.textContent = state.progress.streak;
  els.reviewDate.textContent = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(new Date());
}

function wireEvents() {
  els.tabs.forEach((tab) => tab.addEventListener("click", () => setMode(tab.dataset.mode)));
  els.prevPhrase.addEventListener("click", () => shiftLesson(-1));
  els.nextPhrase.addEventListener("click", () => shiftLesson(1));
  els.markLearned.addEventListener("click", markLessonPracticed);
  els.nextQuestion.addEventListener("click", nextQuestion);
  els.reflection.value = state.progress.reflection;
  els.reflection.addEventListener("input", () => {
    state.progress.reflection = els.reflection.value;
    saveProgress();
  });
}

wireEvents();
renderLesson();
renderKana();
renderQuiz();
renderReview();
