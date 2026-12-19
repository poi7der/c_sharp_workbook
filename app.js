// ============================================================
// C# 勉強用ツール — 画面と動作
// ------------------------------------------------------------
// 問題の追加・修正は data.js を編集してください。
// このファイルは画面表示・回答判定・進捗保存を担当します。
// 進捗はブラウザの localStorage に保存されます（サーバー不要）。
// ============================================================

"use strict";

/* ---------------- 進捗の保存 ---------------- */

var STORAGE_KEY = "csharp-study-progress-v1";
var memoryFallback = null;

// 外部から来た進捗データ（保存済みデータ・読み込みファイル）は信用せず、
// 型を検証して数値・真偽値だけを取り出す。
function sanitizeProgress(value) {
  var clean = { items: {} };
  if (!value || typeof value !== "object" || !value.items ||
      typeof value.items !== "object") return clean;
  Object.keys(value.items).forEach(function (key) {
    var item = value.items[key];
    if (!item || typeof item !== "object") return;
    var attempts = Number(item.attempts);
    var correctCount = Number(item.correctCount);
    clean.items[key] = {
      completed: item.completed === true,
      attempts: isFinite(attempts) && attempts > 0 ? Math.floor(attempts) : 0,
      correctCount: isFinite(correctCount) && correctCount > 0 ? Math.floor(correctCount) : 0,
    };
  });
  return clean;
}

function loadProgress() {
  try {
    var raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return sanitizeProgress(JSON.parse(raw));
  } catch (e) { /* localStorage が使えない環境ではメモリで保持 */ }
  return memoryFallback || { items: {} };
}

function saveProgress(progress) {
  memoryFallback = progress;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) { /* 保存できなくても学習は続けられるようにする */ }
}

var progress = loadProgress();

function itemOf(key) {
  return progress.items[key] || { completed: false, attempts: 0, correctCount: 0 };
}
function isDone(key) { return itemOf(key).completed; }

function recordAttempt(key, correct) {
  var item = itemOf(key);
  item.attempts += 1;
  if (correct) {
    item.correctCount += 1;
    item.completed = true;
  }
  progress.items[key] = item;
  saveProgress(progress);
}

function stats() {
  var drillsDone = DRILLS.filter(function (d) { return isDone(d.id); }).length;
  var stepsDone = PROJECTS.reduce(function (sum, p) {
    return sum + p.steps.filter(function (s) { return isDone(s.id); }).length;
  }, 0);
  var xp = drillsDone * 10 + stepsDone * 20;
  var attempts = 0, correct = 0;
  Object.keys(progress.items).forEach(function (key) {
    attempts += progress.items[key].attempts || 0;
    correct += progress.items[key].correctCount || 0;
  });
  return {
    drillsDone: drillsDone,
    stepsDone: stepsDone,
    totalDone: drillsDone + stepsDone,
    xp: xp,
    level: Math.floor(xp / 100) + 1,
    attempts: attempts,
    accuracy: attempts === 0 ? null : Math.round((correct / attempts) * 100),
  };
}

/* ---------------- ユーティリティ ---------------- */

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

var TYPE_LABEL = { choice: "選択問題", fill: "穴埋め問題", output: "出力予測" };

var KEYWORDS = {};
["using","namespace","class","static","void","int","string","bool","double",
 "var","if","else","for","foreach","in","while","do","switch","case","default",
 "break","continue","return","new","public","private","true","false","null",
 "out","get","set"].forEach(function (w) { KEYWORDS[w] = true; });

function highlightCode(code) {
  var pattern = /(\/\/.*$)|(\$?"(?:[^"\\]|\\.)*")|\b(\d+(?:\.\d+)?)\b|([A-Za-z_][A-Za-z0-9_]*)|(____)/gm;
  var html = "", last = 0, match;
  while ((match = pattern.exec(code)) !== null) {
    if (match.index > last) html += esc(code.slice(last, match.index));
    var text = match[0], cls = "";
    if (match[1]) cls = "tok-com";
    else if (match[2]) cls = "tok-str";
    else if (match[3]) cls = "tok-num";
    else if (match[5]) cls = "tok-blank";
    else if (match[4] && KEYWORDS[match[4]]) cls = "tok-kw";
    else if (match[4] && /^[A-Z]/.test(match[4])) cls = "tok-type";
    html += cls ? '<span class="' + cls + '">' + esc(text) + "</span>" : esc(text);
    last = match.index + text.length;
  }
  if (last < code.length) html += esc(code.slice(last));
  return html;
}

function codeBlock(code, label) {
  return '<div class="code-block">' +
    (label ? '<div class="code-head"><span class="dot" aria-hidden="true"></span><span>' + esc(label) + "</span></div>" : "") +
    "<pre><code>" + highlightCode(code) + "</code></pre></div>";
}

function progressBar(value, total) {
  var pct = total === 0 ? 0 : Math.round((value / total) * 100);
  return '<div class="bar" role="progressbar" aria-valuenow="' + pct +
    '" aria-valuemin="0" aria-valuemax="100" aria-label="進捗 ' + pct + '%">' +
    '<div style="width:' + pct + '%"></div></div>';
}

function categoryOf(id) {
  return CATEGORIES.filter(function (c) { return c.id === id; })[0];
}
function drillOf(id) {
  return DRILLS.filter(function (d) { return d.id === id; })[0];
}
function projectOf(id) {
  return PROJECTS.filter(function (p) { return p.id === id; })[0];
}

/* ソースファイルの置き場所。プレビュー版では assets/source/、
   GitHub Pages 版では同じフォルダ（空文字）になります。 */
var DOWNLOAD_BASE = window.SOURCE_DOWNLOAD_BASE || "";
var SOURCE_FILES = [
  ["index.html", "ページの入口。これをルートに置くと公開されます"],
  ["style.css", "見た目（色・レイアウト）"],
  ["data.js", "問題データ。問題の追加・修正はここだけ"],
  ["app.js", "画面表示・回答判定・進捗保存"],
  ["README.md", "公開手順と更新方法のメモ"],
];

/* ---------------- 画面状態 ---------------- */

var screen = { kind: "home" };
var drillFilter = "all";
var copiedCode = false;
var confirmingReset = false;
var importMessage = "";

var player = null;
function resetPlayer() {
  player = {
    selected: null, input: "", status: "answering",
    hintShown: false, error: "",
  };
}
resetPlayer();

function go(next) {
  screen = next;
  copiedCode = false;
  confirmingReset = false;
  resetPlayer();
  render();
  window.scrollTo({ top: 0 });
}

function currentTab() {
  if (screen.kind === "home") return "home";
  if (screen.kind === "drills" || screen.kind === "drill") return "drills";
  if (screen.kind === "projects" || screen.kind === "project" || screen.kind === "step") return "projects";
  if (screen.kind === "publish") return "publish";
  return "progress";
}

/* ---------------- 共通パーツ ---------------- */

function projectCard(project) {
  var done = project.steps.filter(function (s) { return isDone(s.id); }).length;
  var complete = done === project.steps.length;
  return '<button type="button" class="card" data-action="go-project" data-id="' + project.id + '"' +
    ' aria-label="' + esc(project.title) + "（" + done + "/" + project.steps.length + 'ステップ完了）">' +
    '<span class="card-top"><span><span style="font-weight:700">' + esc(project.title) + "</span>" +
    (complete ? '<span class="done-label">完成！</span>' : "") +
    '<span class="card-desc" style="display:block">' + esc(project.tagline) + "</span></span>" +
    '<span class="badge">' + esc(project.level) + " ・ 約" + project.minutes + "分</span></span>" +
    '<span class="bar-row">' + progressBar(done, project.steps.length) +
    '<span class="count">' + done + "/" + project.steps.length + "</span></span></button>";
}

function sourceCard() {
  var zip = DOWNLOAD_BASE
    ? '<a class="btn" href="' + DOWNLOAD_BASE + 'csharp-study-github-pages.zip" download>ソース一式をダウンロード（ZIP）</a>'
    : "";
  return '<section class="source-card" aria-labelledby="source-title">' +
    '<h2 id="source-title">GitHub Pages 版ソース</h2>' +
    "<p>このページはサーバーなしで動く静的版です。ソースを GitHub リポジトリに置いて Pages を有効にすると、共有URLで公開できます。進捗は使う人のブラウザごとに保存されます。</p>" +
    '<div class="btn-row">' + zip +
    '<button type="button" class="btn btn-sub" data-action="nav" data-target="publish">公開・更新の手順を見る</button>' +
    "</div></section>";
}

/* ---------------- ホーム ---------------- */

function homeScreen() {
  var s = stats();
  var pct = Math.round((s.totalDone / TOTAL_ITEMS) * 100);
  var ring = 2 * Math.PI * 34;
  var allDone = s.totalDone === TOTAL_ITEMS;
  var nextDrill = DRILLS.filter(function (d) { return !isDone(d.id); })[0];
  var nextStep = null;
  PROJECTS.forEach(function (p) {
    if (nextStep) return;
    var step = p.steps.filter(function (st) { return !isDone(st.id); })[0];
    if (step) nextStep = { project: p, step: step };
  });

  var continueHtml = "";
  if (allDone) {
    continueHtml = '<p class="hero-note">4つのツールをすべて完成させました。プロジェクト画面から完成コードを見直したり、自分のアイデアで改造したりしてみましょう。</p>';
  } else if (nextDrill) {
    continueHtml = '<button type="button" class="continue-btn" data-action="go-drill" data-id="' + nextDrill.id + '">' +
      "<span><span class=\"cap\">つづきから（ドリル）</span>" +
      esc(categoryOf(nextDrill.categoryId).name) + "：" + esc(nextDrill.title) +
      '</span><span class="arrow" aria-hidden="true">→</span></button>';
  } else if (nextStep) {
    continueHtml = '<button type="button" class="continue-btn" data-action="go-step" data-project="' +
      nextStep.project.id + '" data-id="' + nextStep.step.id + '">' +
      "<span><span class=\"cap\">つづきから（プロジェクト）</span>" +
      esc(nextStep.project.title) + "：" + esc(nextStep.step.title) +
      '</span><span class="arrow" aria-hidden="true">→</span></button>';
  }

  var categories = CATEGORIES.map(function (category) {
    var drills = DRILLS.filter(function (d) { return d.categoryId === category.id; });
    var done = drills.filter(function (d) { return isDone(d.id); }).length;
    var first = drills.filter(function (d) { return !isDone(d.id); })[0] || drills[0];
    return '<button type="button" class="card" data-action="go-drill" data-id="' + first.id + '"' +
      ' aria-label="' + esc(category.name) + "のドリルを始める（" + done + "/" + drills.length + '問完了）">' +
      '<span class="card-top"><span class="symbol">' + esc(category.symbol) + "</span>" +
      '<span class="count">' + done + "/" + drills.length + "</span></span>" +
      '<span class="card-title" style="display:block">' + esc(category.name) + "</span>" +
      '<span class="card-desc" style="display:block">' + esc(category.description) + "</span>" +
      '<span class="mt-bar" style="display:block">' + progressBar(done, drills.length) + "</span></button>";
  }).join("");

  return '<section class="hero"><div class="hero-row">' +
    '<div class="ring" aria-hidden="true"><svg viewBox="0 0 88 88">' +
    '<circle cx="44" cy="44" r="34" fill="none" stroke="#322a4d" stroke-width="9"></circle>' +
    '<circle cx="44" cy="44" r="34" fill="none" stroke="#9b7bff" stroke-width="9" stroke-linecap="round" ' +
    'stroke-dasharray="' + ring + '" stroke-dashoffset="' + (ring - (ring * s.totalDone) / TOTAL_ITEMS) + '"></circle></svg>' +
    '<div class="ring-center"><span class="ring-pct">' + pct + '%</span><span class="ring-label">全体の進捗</span></div></div>' +
    '<div><p class="hero-lv">Lv.' + s.level + " ・ " + s.xp + " XP</p>" +
    "<h1>" + (allDone ? "全カリキュラム完了！" : s.totalDone === 0 ? "C# の第一歩を踏み出そう" : "いいペースです。その調子！") + "</h1>" +
    '<p class="hero-sub">ドリル ' + s.drillsDone + "/" + TOTAL_DRILLS + " 問 ・ プロジェクト " +
    s.stepsDone + "/" + TOTAL_STEPS + " ステップ</p></div></div>" + continueHtml + "</section>" +

    sourceCard() +

    '<section class="section" aria-labelledby="home-drills"><div class="section-head">' +
    '<h2 id="home-drills">言語ドリル</h2>' +
    '<button type="button" class="link-btn" data-action="nav" data-target="drills">すべて見る</button></div>' +
    '<p class="section-desc">選択・穴埋め・出力予測の' + TOTAL_DRILLS + "問で、C# の文法を少しずつ体に入れます。</p>" +
    '<div class="grid-2">' + categories + "</div></section>" +

    '<section class="section" aria-labelledby="home-projects"><div class="section-head">' +
    '<h2 id="home-projects">プロジェクト型ドリル</h2>' +
    '<button type="button" class="link-btn" data-action="nav" data-target="projects">すべて見る</button></div>' +
    '<p class="section-desc">ステップを解くたびにコードが組み上がり、最後に動くツールが完成します。</p>' +
    '<div class="stack">' + PROJECTS.map(projectCard).join("") + "</div></section>";
}

/* ---------------- ドリル ---------------- */

function drillListScreen() {
  var chips = [{ id: "all", name: "すべて" }].concat(CATEGORIES).map(function (c) {
    return '<button type="button" class="chip" data-action="filter" data-id="' + c.id +
      '" aria-pressed="' + (drillFilter === c.id) + '">' + esc(c.name) + "</button>";
  }).join("");

  var visible = drillFilter === "all" ? CATEGORIES : CATEGORIES.filter(function (c) { return c.id === drillFilter; });
  var sections = visible.map(function (category) {
    var drills = DRILLS.filter(function (d) { return d.categoryId === category.id; });
    var done = drills.filter(function (d) { return isDone(d.id); }).length;
    var rows = drills.map(function (drill) {
      var finished = isDone(drill.id);
      return '<button type="button" class="list-row" data-action="go-drill" data-id="' + drill.id + '"' +
        ' aria-label="' + esc(drill.title) + "（" + TYPE_LABEL[drill.type] + (finished ? "、クリア済み" : "") + '）">' +
        '<span class="check' + (finished ? " done" : "") + '" aria-hidden="true">✓</span>' +
        '<span class="grow">' + esc(drill.title) + "</span>" +
        '<span class="type">' + TYPE_LABEL[drill.type] + '</span><span class="chev" aria-hidden="true">›</span></button>';
    }).join("");
    return '<section aria-labelledby="cat-' + category.id + '"><div class="cat-head">' +
      '<span class="symbol">' + esc(category.symbol) + '</span><h2 id="cat-' + category.id + '">' +
      esc(category.name) + '</h2><span class="small dim" style="font-weight:600">' +
      done + "/" + drills.length + ' 完了</span></div><div class="list-box">' + rows + "</div></section>";
  }).join("");

  return "<h1>言語ドリル</h1>" +
    '<p class="section-desc">1問ごとに解説つき。間違えても大丈夫、何度でも挑戦できます。</p>' +
    '<div class="chips" role="group" aria-label="カテゴリで絞り込む">' + chips + "</div>" + sections;
}

/* ---------------- 問題プレイヤー ---------------- */

function playerHtml(question, xp, alreadyCompleted, nextAction, nextLabel) {
  var finished = player.status === "correct" || player.status === "revealed";
  var html = '<div class="player"><div class="player-tags">' +
    '<span class="tag-type">' + TYPE_LABEL[question.type] + "</span>" +
    '<span class="tag-xp">+' + xp + " XP</span>" +
    (alreadyCompleted ? '<span class="tag-done">クリア済み</span>' : "") + "</div>" +
    '<p class="prompt">' + esc(question.prompt) + "</p>";

  if (question.code) html += codeBlock(question.code, "Program.cs");

  html += '<form id="answer-form">';
  if (question.type === "fill") {
    html += '<label class="answer-label" for="answer-input">空欄に入る答え</label>' +
      '<input class="answer-input" id="answer-input" value="' + esc(player.input) + '"' +
      (finished ? " disabled" : "") +
      ' autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ここに入力">';
  } else {
    html += '<div class="choices" role="radiogroup" aria-label="選択肢">';
    (question.choices || []).forEach(function (choice, i) {
      var cls = "choice";
      if (finished && i === question.answerIndex) cls += " is-answer";
      else if (player.status === "wrong" && player.selected === i) cls += " is-wrong";
      else if (player.selected === i) cls += " selected";
      html += '<button type="button" class="' + cls + '" role="radio" aria-checked="' +
        (player.selected === i) + '"' + (finished ? " disabled" : "") +
        ' data-action="choice" data-index="' + i + '">' +
        '<span class="letter" aria-hidden="true">' + String.fromCharCode(65 + i) + "</span>" +
        '<span class="ctext">' + esc(choice) + "</span></button>";
    });
    html += "</div>";
  }

  if (player.error) html += '<p class="form-error" role="alert">' + esc(player.error) + "</p>";

  if (player.hintShown && !finished) {
    html += '<p class="hint-box"><strong>ヒント: </strong>' + esc(question.hint) + "</p>";
  }

  if (player.status === "wrong") {
    html += '<div class="wrong-box"><p class="head">惜しい！もう一度考えてみましょう</p>' +
      (player.hintShown ? "" : "<p>" + esc(question.hint) + "</p>") +
      '<button type="button" class="reveal-btn" data-action="reveal">答えと解説を見る</button></div>';
  }

  if (finished) {
    var correct = player.status === "correct";
    html += '<div class="result-box' + (correct ? "" : " revealed") + '" role="status">' +
      '<p class="head">' + (correct ? "正解！ +" + xp + " XP" : "答えはこちら") + "</p>" +
      '<p class="answer">' + esc(question.answerLabel) + "</p>" +
      '<p class="expl">' + esc(question.explanation) + "</p></div>";
  }

  html += '<div class="player-actions">';
  if (!finished) {
    html += '<button type="button" class="btn btn-sub" data-action="hint" aria-expanded="' +
      player.hintShown + '">ヒント</button>' +
      '<button type="submit" class="btn">' +
      (player.status === "wrong" ? "もう一度回答する" : "回答する") + "</button>";
  } else {
    if (player.status === "revealed" && !alreadyCompleted) {
      html += '<button type="button" class="btn btn-sub" data-action="retry">自分で解き直す</button>';
    }
    html += '<button type="button" class="btn" data-action="next" data-next="' +
      esc(JSON.stringify(nextAction)) + '">' + esc(nextLabel) + "</button>";
  }
  html += "</div></form></div>";
  return html;
}

function submitAnswer(question, key) {
  var correct;
  if (question.type === "fill") {
    if (!player.input.trim()) {
      player.error = "答えを入力してください";
      render();
      return;
    }
    player.error = "";
    correct = checkFill(question, player.input);
  } else {
    if (player.selected === null) {
      player.error = "選択肢を1つ選んでください";
      render();
      return;
    }
    player.error = "";
    correct = player.selected === question.answerIndex;
  }
  recordAttempt(key, correct);
  player.status = correct ? "correct" : "wrong";
  render();
}

function drillScreen(id) {
  var drill = drillOf(id);
  if (!drill) return notFound("このドリルは見つかりませんでした。", "drills", "ドリル一覧へ");
  var category = categoryOf(drill.categoryId);
  var siblings = DRILLS.filter(function (d) { return d.categoryId === drill.categoryId; });
  var index = siblings.indexOf(drill);
  var next = siblings[index + 1] ||
    DRILLS.filter(function (d) { return d.id !== drill.id && !isDone(d.id); })[0];
  var nextAction = next ? { kind: "drill", id: next.id } : { kind: "projects" };
  var nextLabel = next ? "次の問題へ：" + next.title : "ドリル制覇！プロジェクトへ";

  return '<button type="button" class="back-btn" data-action="nav" data-target="drills">← ドリル一覧</button>' +
    '<div class="meta-row"><p class="meta-text">' + esc(category.name) + " ・ " +
    (index + 1) + "/" + siblings.length + "問目</p>" +
    progressBar(siblings.filter(function (d) { return isDone(d.id); }).length, siblings.length) + "</div>" +
    "<h1>" + esc(drill.title) + "</h1>" +
    playerHtml(drill, 10, isDone(drill.id), nextAction, nextLabel);
}

/* ---------------- プロジェクト ---------------- */

function projectListScreen() {
  return "<h1>プロジェクト型ドリル</h1>" +
    '<p class="section-desc">小さなツールをステップごとに組み立てます。全ステップを解くと、実行できる完成コードが手に入ります。</p>' +
    '<div class="stack">' + PROJECTS.map(projectCard).join("") + "</div>" +
    '<p class="note-box">おすすめの順番は上から順に。ドリルで覚えた文法が、そのままプロジェクトの部品になります。</p>';
}

function projectScreen(id) {
  var project = projectOf(id);
  if (!project) return notFound("このプロジェクトは見つかりませんでした。", "projects", "プロジェクト一覧へ");
  var doneCount = project.steps.filter(function (s) { return isDone(s.id); }).length;
  var complete = doneCount === project.steps.length;
  var assembled = project.steps
    .filter(function (s) { return isDone(s.id); })
    .map(function (s) { return s.codePiece; }).join("\n\n");

  var steps = project.steps.map(function (step, i) {
    var done = isDone(step.id);
    var unlocked = i === 0 || isDone(project.steps[i - 1].id);
    return "<li><button type=\"button\" class=\"step-row" + (unlocked ? "" : " locked") + '"' +
      (unlocked ? ' data-action="go-step" data-project="' + project.id + '" data-id="' + step.id + '"' : " disabled") +
      ' aria-label="ステップ' + (i + 1) + " " + esc(step.title) +
      (done ? "（完了）" : unlocked ? "" : "（前のステップを終えると解放）") + '">' +
      '<span class="step-num' + (done ? " done" : unlocked ? "" : " locked") + '" aria-hidden="true">' +
      (done ? "✓" : i + 1) + "</span>" +
      '<span class="grow"><span class="stitle">' + esc(step.title) + "</span>" +
      '<span class="ssub">' + (done ? "完了 — 復習できます" : unlocked ? TYPE_LABEL[step.type] : "前のステップを終えると解放") +
      "</span></span>" + (unlocked ? '<span class="chev" aria-hidden="true">›</span>' : "") + "</button></li>";
  }).join("");

  var codeSection;
  if (complete) {
    codeSection = '<p class="success-text">おめでとうございます、' + esc(project.title) + "の完成です！</p>" +
      codeBlock(project.fullCode, "Program.cs（完成版）") +
      '<div class="btn-row"><button type="button" class="btn btn-block" data-action="copy-code" data-id="' +
      project.id + '">' + (copiedCode ? "コピーしました ✓" : "完成コードをコピー") + "</button></div>" +
      '<p class="run-note">' + esc(project.runNote) + "</p>";
  } else if (assembled) {
    codeSection = '<p class="section-desc">クリアしたステップの部品がここに積み上がります。残り' +
      (project.steps.length - doneCount) + "ステップで完成です。</p>" +
      codeBlock(assembled, "Program.cs（作成中）");
  } else {
    codeSection = '<p class="section-desc">ステップ1をクリアすると、最初のコードの部品がここに現れます。</p>';
  }

  return '<button type="button" class="back-btn" data-action="nav" data-target="projects">← プロジェクト一覧</button>' +
    "<h1>" + esc(project.title) + "</h1>" +
    '<p class="dim" style="font-weight:500;margin-top:4px">' + esc(project.tagline) + "</p>" +
    '<p class="small" style="margin-top:12px">' + esc(project.description) + "</p>" +
    '<div class="badge-row"><span class="badge">' + esc(project.level) + " ・ 約" + project.minutes + "分</span>" +
    project.skills.map(function (skill) {
      return '<span class="badge badge-outline">' + esc(skill) + "</span>";
    }).join("") + "</div>" +
    '<div class="bar-row">' + progressBar(doneCount, project.steps.length) +
    '<span class="count">' + doneCount + "/" + project.steps.length + " ステップ</span></div>" +
    '<ol class="step-list">' + steps + "</ol>" +
    '<section class="section" aria-labelledby="assembled-code"><h2 id="assembled-code">' +
    (complete ? "完成コード" : "組み上がったコード") + "</h2>" + codeSection + "</section>";
}

function stepScreen(projectId, stepId) {
  var project = projectOf(projectId);
  var step = project && project.steps.filter(function (s) { return s.id === stepId; })[0];
  if (!project || !step) return notFound("このステップは見つかりませんでした。", "projects", "プロジェクト一覧へ");
  var index = project.steps.indexOf(step);
  var nextStep = project.steps[index + 1];
  var nextAction = nextStep
    ? { kind: "step", projectId: project.id, stepId: nextStep.id }
    : { kind: "project", id: project.id };
  var nextLabel = nextStep ? "次のステップへ：" + nextStep.title : "完成コードを見る";

  return '<button type="button" class="back-btn" data-action="go-project" data-id="' + project.id +
    '">← ' + esc(project.title) + "</button>" +
    '<div class="meta-row"><p class="meta-text">ステップ ' + (index + 1) + "/" + project.steps.length + "</p>" +
    progressBar(project.steps.filter(function (s) { return isDone(s.id); }).length, project.steps.length) + "</div>" +
    "<h1>" + esc(step.title) + "</h1>" +
    '<section class="learn-box" aria-label="このステップで学ぶこと">' +
    '<p class="cap">このステップで学ぶこと</p><p>' + esc(step.learn) + "</p></section>" +
    playerHtml(step, 20, isDone(step.id), nextAction, nextLabel) +
    (isDone(step.id)
      ? '<section class="section" aria-label="このステップで追加されたコード">' +
        "<h2>このステップで追加されたコード</h2>" + codeBlock(step.codePiece, "Program.cs") + "</section>"
      : "");
}

function notFound(message, target, label) {
  return '<div style="padding:64px 0;text-align:center"><p>' + esc(message) + "</p>" +
    '<div class="btn-row" style="justify-content:center">' +
    '<button type="button" class="btn" data-action="nav" data-target="' + target + '">' +
    esc(label) + "</button></div></div>";
}

/* ---------------- 進捗 ---------------- */

function progressScreen() {
  var s = stats();
  var xpInLevel = s.xp % 100;

  var categories = CATEGORIES.map(function (category) {
    var drills = DRILLS.filter(function (d) { return d.categoryId === category.id; });
    var done = drills.filter(function (d) { return isDone(d.id); }).length;
    return '<div class="progress-row"><span class="symbol">' + esc(category.symbol) + "</span>" +
      '<div class="grow"><p class="pname">' + esc(category.name) + "</p>" +
      progressBar(done, drills.length) + "</div>" +
      '<span class="count">' + done + "/" + drills.length + "</span></div>";
  }).join("");

  var resetHtml = confirmingReset
    ? '<div class="danger-box"><p style="font-weight:700">進捗をすべて消して最初からやり直しますか？</p>' +
      '<p class="small dim" style="margin-top:4px">XP やクリア記録は元に戻せません。</p>' +
      '<div class="btn-row"><button type="button" class="btn btn-sub" style="flex:1" data-action="reset-cancel">やめておく</button>' +
      '<button type="button" class="btn btn-danger" style="flex:1" data-action="reset-confirm">リセットする</button></div></div>'
    : '<button type="button" class="reset-link" data-action="reset-ask">進捗をリセットして最初からやり直す</button>';

  return "<h1>学習の進捗</h1>" +
    '<section class="level-panel"><div class="level-top"><div>' +
    '<p class="level-cap">LEVEL</p><p class="level-num">Lv.' + s.level + "</p></div>" +
    '<div><p class="xp-num">' + s.xp + ' XP</p><p class="xp-next">次のレベルまで ' +
    (100 - xpInLevel) + " XP</p></div></div>" +
    '<div class="level-bar"><div style="width:' + xpInLevel + '%"></div></div>' +
    '<div class="stat-grid">' +
    '<div class="stat"><p class="v">' + s.drillsDone + "/" + TOTAL_DRILLS + '</p><p class="k">ドリル</p></div>' +
    '<div class="stat"><p class="v">' + s.stepsDone + "/" + TOTAL_STEPS + '</p><p class="k">プロジェクト</p></div>' +
    '<div class="stat"><p class="v">' + (s.accuracy === null ? "—" : s.accuracy + "%") +
    '</p><p class="k">正答率（' + s.attempts + "回回答）</p></div></div></section>" +

    '<section class="section" aria-labelledby="progress-categories"><h2 id="progress-categories">カテゴリ別</h2>' +
    '<div class="stack">' + categories + "</div></section>" +

    '<section class="section" aria-labelledby="progress-projects"><h2 id="progress-projects">プロジェクト別</h2>' +
    '<div class="stack">' + PROJECTS.map(projectCard).join("") + "</div></section>" +

    '<section class="section" aria-labelledby="progress-data"><h2 id="progress-data">進捗データ</h2>' +
    '<p class="section-desc">進捗はこのブラウザに保存されています。別のブラウザや端末へ移すときは、書き出したファイルを読み込んでください。</p>' +
    '<div class="btn-row"><button type="button" class="btn btn-sub" data-action="export-progress">進捗を書き出す</button>' +
    '<label class="btn btn-sub" for="import-file">進捗を読み込む</label>' +
    '<input type="file" id="import-file" accept="application/json,.json" hidden></div>' +
    (importMessage ? '<p class="small" role="status" style="margin-top:10px">' + esc(importMessage) + "</p>" : "") +
    "</section>" +

    '<section class="section" aria-label="進捗のリセット">' + resetHtml + "</section>";
}

/* ---------------- 公開・更新 ---------------- */

function publishScreen() {
  var files = SOURCE_FILES.map(function (file) {
    return "<li><div class=\"grow\"><p class=\"fname\">" + file[0] + '</p><p class="fdesc">' +
      file[1] + '</p></div><a class="file-dl" href="' + DOWNLOAD_BASE + file[0] +
      '" download>ダウンロード</a></li>';
  }).join("");

  var zip = DOWNLOAD_BASE
    ? '<div class="btn-row"><a class="btn btn-block" href="' + DOWNLOAD_BASE +
      'csharp-study-github-pages.zip" download>ソース一式をダウンロード（ZIP）</a></div>'
    : '<p class="note-box">いま開いているのが GitHub Pages 版そのものです。下のファイルがリポジトリのルートに置かれています。</p>';

  return "<h1>GitHub Pages で公開・更新する</h1>" +
    '<p class="section-desc">サーバーやビルド作業は不要です。ファイルを置くだけで公開でき、進捗は使う人のブラウザごとに保存されます。</p>' +

    '<section class="section" aria-labelledby="pub-files"><h2 id="pub-files">ソースファイル</h2>' + zip +
    '<ul class="file-list">' + files + "</ul></section>" +

    '<section class="section" aria-labelledby="pub-steps"><h2 id="pub-steps">公開の手順</h2>' +
    '<ol class="steps-ol">' +
    "<li>GitHub で新しいリポジトリを作ります（名前は自由。例: <code>csharp-study</code>）。</li>" +
    "<li>ZIP を解凍し、中の5ファイルをリポジトリの<strong>一番上の階層（ルート）</strong>に置きます。ブラウザからなら <code>Add file → Upload files</code> でまとめてアップロードできます。<code>index.html</code> がルート直下にあることが大事です。</li>" +
    "<li>リポジトリの <code>Settings → Pages</code> を開き、<code>Build and deployment</code> の Source で <code>Deploy from a branch</code> を選び、Branch は <code>main</code> / <code>/ (root)</code> にして Save します。</li>" +
    "<li>数分待つと <code>https://&lt;ユーザー名&gt;.github.io/&lt;リポジトリ名&gt;/</code> で公開されます。正確なURLは <code>Settings → Pages</code> の上部に表示されます。</li>" +
    "</ol></section>" +

    '<section class="section" aria-labelledby="pub-update"><h2 id="pub-update">中身を更新するとき</h2>' +
    '<ol class="steps-ol">' +
    "<li>問題の追加・修正は <code>data.js</code> だけを編集します。見た目は <code>style.css</code>、動作は <code>app.js</code> です。</li>" +
    "<li>変更を commit して push します（GitHub の画面上で直接編集して <code>Commit changes</code> でもOK）。</li>" +
    "<li>GitHub Pages が自動で再公開し、<strong>同じURLのまま</strong>中身が新しくなります。反映まで数分かかることがあります。</li>" +
    "<li>古い画面が表示されるときは、ブラウザの再読み込み（キャッシュの更新）を試してください。</li>" +
    "</ol>" +
    '<p class="note-box"><strong>進捗が消えないための約束:</strong> 既存の問題の <code>id</code>（例: <code>d-basics-1</code>）は変更しないでください。学習者の進捗は id で保存されているので、id を変えるとその問題のクリア記録が消えたように見えます。新しい問題には新しい id を付けてください。</p>' +
    "</section>" +

    '<section class="section" aria-labelledby="pub-local"><h2 id="pub-local">手元で確認する</h2>' +
    '<p class="section-desc"><code>index.html</code> をブラウザで開くだけで動作を確認できます。より本番に近い形で見たいときは、フォルダの中で <code>python3 -m http.server</code> を実行して <code>http://localhost:8000</code> を開いてください。</p>' +
    "</section>";
}

/* ---------------- 描画とイベント ---------------- */

function render() {
  var app = document.getElementById("app");
  var html;
  if (screen.kind === "home") html = homeScreen();
  else if (screen.kind === "drills") html = drillListScreen();
  else if (screen.kind === "drill") html = drillScreen(screen.id);
  else if (screen.kind === "projects") html = projectListScreen();
  else if (screen.kind === "project") html = projectScreen(screen.id);
  else if (screen.kind === "step") html = stepScreen(screen.projectId, screen.stepId);
  else if (screen.kind === "publish") html = publishScreen();
  else html = progressScreen();
  app.innerHTML = html;

  var tab = currentTab();
  document.querySelectorAll(".nav-btn").forEach(function (btn) {
    if (btn.getAttribute("data-target") === tab) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
}

function currentQuestion() {
  if (screen.kind === "drill") {
    var drill = drillOf(screen.id);
    return drill && { question: drill, key: drill.id };
  }
  if (screen.kind === "step") {
    var project = projectOf(screen.projectId);
    var step = project && project.steps.filter(function (s) { return s.id === screen.stepId; })[0];
    return step && { question: step, key: step.id };
  }
  return null;
}

document.addEventListener("click", function (event) {
  var el = event.target.closest("[data-action]");
  if (!el) return;
  var action = el.getAttribute("data-action");

  if (action === "nav") go({ kind: el.getAttribute("data-target") });
  else if (action === "go-drill") go({ kind: "drill", id: el.getAttribute("data-id") });
  else if (action === "go-project") go({ kind: "project", id: el.getAttribute("data-id") });
  else if (action === "go-step") go({ kind: "step", projectId: el.getAttribute("data-project"), stepId: el.getAttribute("data-id") });
  else if (action === "filter") { drillFilter = el.getAttribute("data-id"); render(); }
  else if (action === "choice") {
    player.selected = Number(el.getAttribute("data-index"));
    if (player.status === "wrong") player.status = "answering";
    player.error = "";
    render();
  }
  else if (action === "hint") { player.hintShown = !player.hintShown; render(); }
  else if (action === "reveal") { player.status = "revealed"; render(); }
  else if (action === "retry") { resetPlayer(); render(); }
  else if (action === "next") go(JSON.parse(el.getAttribute("data-next")));
  else if (action === "copy-code") {
    var project = projectOf(el.getAttribute("data-id"));
    var done = function () { copiedCode = true; render(); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(project.fullCode).then(done, function () {});
    } else {
      var area = document.createElement("textarea");
      area.value = project.fullCode;
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); done(); } catch (e) { /* コピー不可の環境 */ }
      document.body.removeChild(area);
    }
  }
  else if (action === "reset-ask") { confirmingReset = true; render(); }
  else if (action === "reset-cancel") { confirmingReset = false; render(); }
  else if (action === "reset-confirm") {
    progress = { items: {} };
    saveProgress(progress);
    confirmingReset = false;
    importMessage = "";
    render();
  }
  else if (action === "export-progress") {
    var blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "csharp-study-progress.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
});

document.addEventListener("submit", function (event) {
  if (event.target.id !== "answer-form") return;
  event.preventDefault();
  var current = currentQuestion();
  if (current) submitAnswer(current.question, current.key);
});

document.addEventListener("input", function (event) {
  if (event.target.id === "answer-input") player.input = event.target.value;
});

document.addEventListener("change", function (event) {
  if (event.target.id !== "import-file") return;
  var file = event.target.files && event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function () {
    try {
      var parsed = JSON.parse(String(reader.result));
      if (!parsed || typeof parsed !== "object" || !parsed.items ||
          typeof parsed.items !== "object") throw new Error("format");
      progress = sanitizeProgress(parsed);
      saveProgress(progress);
      importMessage = "進捗を読み込みました。";
    } catch (e) {
      importMessage = "読み込めませんでした。書き出した進捗ファイルを選んでください。";
    }
    render();
  };
  reader.readAsText(file);
});

render();
