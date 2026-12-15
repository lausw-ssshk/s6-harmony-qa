// 和洽共融　理解小測試
// 題目內容根據「和洽共融」中六級周會堂簡報。
// 不收集、不儲存任何資料；沒有登入、沒有追蹤。

const QUESTIONS = [
  {
    q: "以下哪一項正確描述精神病？",
    options: [
      "精神病是一種可以醫治、也可以康復的疾病。",
      "精神病是無法醫治的，患者不能康復。",
      "精神病只會影響患者的身體，與情緒和思想無關。",
      "患上精神病的人，以後都不能過平常的生活。"
    ],
    answer: 0,
    explain: "精神病是一種可以醫治、也可以康復的疾病。患者的情緒、思想或行為可能暫時受到影響，經過治療和支持，很多人可以逐步回復生活。"
  },
  {
    q: "關於精神病的成因，以下哪一項正確？",
    options: [
      "成因一定只有一個，而且必定是患者自己造成的。",
      "成因通常不只一個，壓力、經歷和身體狀況都可能有關；這不是誰的錯。",
      "患上精神病，一定是家人的錯。",
      "精神病的成因與壓力、經歷和身體狀況完全無關。"
    ],
    answer: 1,
    explain: "成因通常不只一個，壓力、經歷和身體狀況都可能有關。這不是誰的錯，及早傾訴和求助是可以的。"
  },
  {
    q: "關於精神病與暴力行為，以下哪一項正確？",
    options: [
      "大部分暴力行為都是由精神病症狀造成的。",
      "患上精神病的人，一定有暴力傾向。",
      "近乎 95% 的暴力行為與犯罪，並非由精神病症狀造成。",
      "精神病康復者都不可以融入社區。"
    ],
    answer: 2,
    explain: "近乎 95% 的暴力行為與犯罪並非是精神疾病症狀造成。把精神病患者看成危險人物，是一種誤解。"
  },
  {
    q: "關於誰會患上精神病，以下哪一項正確？",
    options: [
      "精神健康只和少數人有關，與大部分人無關。",
      "只有軟弱的人才會需要精神健康支援。",
      "一生中大約一百個人只有一人會患病。",
      "一生中大約十個人有一人會患病，需要支援並不代表軟弱。"
    ],
    answer: 3,
    explain: "精神健康和每個人都有關。一生中大約十個人有一人會患病，需要支援並不代表軟弱。"
  },
  {
    q: "除了醫藥治療、心理輔導和機構服務，甚麼對精神病康復者的康復很重要？",
    options: [
      "身邊人的接納、尊重和陪伴。",
      "與他們保持距離，盡量避免接觸。",
      "在別人面前拿他們的情況開玩笑。",
      "時刻監視他們的一舉一動。"
    ],
    answer: 0,
    explain: "除了醫藥治療、心理輔導和機構服務，身邊人的接納、尊重和陪伴，對康復很重要。"
  },
  {
    q: "作為精神病康復者的朋友和鄰居，以下哪一個做法較合適？",
    options: [
      "用標籤稱呼他們，提醒他們自己與別人不同。",
      "把他們當作朋友，平等地相處。",
      "替他們決定所有事情，不讓他們自己作選擇。",
      "避免聆聽他們的傾訴，免得尷尬。"
    ],
    answer: 1,
    explain: "作為朋友和鄰居，可以把他們當作朋友，平等地相處；用和藹、誠懇的態度交談，細心聆聽他們的傾訴，並用平常心相處。"
  },
  {
    q: "「情緒通」18111 精神健康支援熱線的服務時間是？",
    options: [
      "只在星期一至五的辦公時間",
      "只在星期一至六的日間",
      "每日 24 小時",
      "只在晚上"
    ],
    answer: 2,
    explain: "政府於 2023 年 12 月推出「情緒通」18111 精神健康支援熱線，每日 24 小時，為任何背景、年齡的市民提供即時支援及轉介。照顧者同樣可以致電尋求支援。"
  },
  {
    q: "關於抗逆力，以下哪一項正確？",
    options: [
      "抗逆力是天生的，後天無法改變。",
      "只有患病的人才需要照顧身心健康。",
      "抗逆力只能靠藥物提升，與日常習慣無關。",
      "抗逆力可以像做運動一樣，一步一步練出來。"
    ],
    answer: 3,
    explain: "就好像多做運動有助改善身體健康，平日多練習照顧心情，也能慢慢加強抗逆力。動一動、抖一抖、傾一傾、讚一讚，都是日常照顧身心的方法。"
  },
  {
    q: "關於賽馬會心導遊+（https://www.jcthplus.org/），以下哪一項正確？",
    options: [
      "它是網上自助心理支援平台；評估結果只供參考，不能用作診斷，平台也不能提供即時情緒支援。",
      "它的心理健康評估結果可以作為正式的精神病診斷。",
      "它能提供 24 小時即時情緒支援，可以取代「情緒通」18111。",
      "只有已經確診精神病的人才能使用。"
    ],
    answer: 0,
    explain: "賽馬會心導遊+是由香港中文大學心理學系研發的網上自助心理支援平台。心理健康評估的結果只供參考，不能用作診斷。平台不能提供即時情緒支援；如需即時支援，可致電「情緒通」18111。"
  },
  {
    q: "以下哪一項正確配對精神健康相關的專業及其工作？",
    options: [
      "職業治療師：負責在法庭審理案件。",
      "職業治療師：評估日常生活、認知和工作能力，協助復元人士重拾自我照顧、學習、工作和生活角色。",
      "臨床心理學家：主要負責處方藥物。",
      "精神科護士：只負責學校的課堂教學。"
    ],
    answer: 1,
    explain: "職業治療師會評估日常生活、認知和工作能力，設計訓練和活動，協助復元人士重拾自我照顧、學習、工作和生活角色。精神健康相關的工作還包括教師、社工、臨床心理學家、輔導心理學家和精神科護士等。"
  }
];

const LETTERS = ["A", "B", "C", "D"];

const $ = (id) => document.getElementById(id);
const screens = {
  start: $("screen-start"),
  quiz: $("screen-quiz"),
  result: $("screen-result")
};

let order = [];
let current = 0;
let score = 0;
let records = [];
let answered = false;

function show(name) {
  Object.keys(screens).forEach((k) => { screens[k].hidden = k !== name; });
  window.scrollTo(0, 0);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuiz() {
  order = QUESTIONS.map((item, qi) => ({ qi, optOrder: shuffle([0, 1, 2, 3]) }));
  current = 0;
  score = 0;
  records = [];
  show("quiz");
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const { qi, optOrder } = order[current];
  const item = QUESTIONS[qi];
  const total = QUESTIONS.length;

  $("progress-text").textContent = "第 " + (current + 1) + " 題，共 " + total + " 題";
  $("score-live").textContent = current > 0 ? "目前答對 " + score + " 題" : "";
  $("progress-bar").style.width = (current / total * 100) + "%";
  $("question-text").textContent = (current + 1) + ". " + item.q;

  const box = $("options");
  box.innerHTML = "";
  optOrder.forEach((origIdx, pos) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.dataset.orig = String(origIdx);
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = LETTERS[pos];
    letter.setAttribute("aria-hidden", "true");
    const text = document.createElement("span");
    text.className = "text";
    text.textContent = item.options[origIdx];
    const mark = document.createElement("span");
    mark.className = "mark";
    mark.setAttribute("aria-hidden", "true");
    btn.append(letter, text, mark);
    btn.setAttribute("aria-label", LETTERS[pos] + ". " + item.options[origIdx]);
    btn.addEventListener("click", () => choose(origIdx, btn));
    box.appendChild(btn);
  });

  $("feedback").hidden = true;
  $("btn-next").hidden = true;
  $("question-text").focus({ preventScroll: true });
}

function choose(origIdx, btn) {
  if (answered) return;
  answered = true;
  const { qi } = order[current];
  const item = QUESTIONS[qi];
  const correct = origIdx === item.answer;
  if (correct) score++;
  records.push({ qi, chosen: origIdx, correct });

  const buttons = Array.from($("options").querySelectorAll(".option"));
  buttons.forEach((b) => {
    b.disabled = true;
    const idx = Number(b.dataset.orig);
    if (idx === item.answer) {
      b.classList.add("is-correct");
      b.querySelector(".mark").textContent = "✓ 正確答案";
    } else if (b === btn) {
      b.classList.add("is-wrong");
      b.querySelector(".mark").textContent = "✗ 你的選擇";
    } else {
      b.classList.add("is-dim");
    }
  });

  const fb = $("feedback");
  fb.classList.toggle("good", correct);
  fb.classList.toggle("bad", !correct);
  $("feedback-title").textContent = correct ? "答對了！" : "答錯了，再看看解釋。";
  const correctPos = buttons.findIndex((b) => Number(b.dataset.orig) === item.answer);
  $("feedback-answer").textContent = "正確答案：" + LETTERS[correctPos] + ". " + item.options[item.answer];
  $("feedback-explain").textContent = item.explain;
  fb.hidden = false;

  $("score-live").textContent = "目前答對 " + score + " 題";
  const next = $("btn-next");
  next.textContent = current === QUESTIONS.length - 1 ? "查看結果" : "下一題";
  next.hidden = false;
  fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function nextQuestion() {
  if (!answered) return;
  if (current < QUESTIONS.length - 1) {
    current++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const total = QUESTIONS.length;
  show("result");
  $("score-big").textContent = "你答對了 " + score + " / " + total + " 題";
  let msg;
  if (score === total) msg = "全部答對！你已經掌握了周會堂的重點。";
  else if (score >= Math.ceil(total * 0.7)) msg = "做得好！看看下面的回顧，重溫未答對的題目。";
  else msg = "不要緊，看看下面的回顧，再做一次加深印象。";
  $("score-msg").textContent = msg;

  const list = $("review");
  list.innerHTML = "";
  records.forEach((r) => {
    const item = QUESTIONS[r.qi];
    const li = document.createElement("li");
    const q = document.createElement("span");
    q.className = "rq";
    q.textContent = item.q + " ";
    const tag = document.createElement("span");
    tag.className = r.correct ? "ok" : "no";
    tag.textContent = r.correct ? "✓ 答對" : "✗ 答錯";
    li.append(q, tag);
    if (!r.correct) {
      const yours = document.createElement("span");
      yours.className = "ra";
      yours.textContent = "你的選擇：" + item.options[r.chosen];
      li.appendChild(yours);
    }
    const ans = document.createElement("span");
    ans.className = "ra";
    ans.textContent = "正確答案：" + item.options[item.answer];
    li.appendChild(ans);
    list.appendChild(li);
  });
  $("result-title").focus({ preventScroll: true });
}

$("total-start").textContent = String(QUESTIONS.length);
$("btn-start").addEventListener("click", startQuiz);
$("btn-next").addEventListener("click", nextQuestion);
$("btn-retry").addEventListener("click", startQuiz);
