# hafez-quran
Quran 
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>حافظ | التسميع الصوتي للقرآن الكريم</title>
  <link rel="preconnect" href="https://googleapis.com" />
  <link rel="preconnect" href="https://gstatic.com" crossorigin />
  <link href="https://googleapis.com" rel="stylesheet" />
  <style>
    :root {
      --bg: #f6f4ee;
      --card: #fffdf9;
      --ink: #1f2a24;
      --muted: #5f6f66;
      --primary: #145a43;
      --primary-hover: #0e4432;
      --accent: #c59b42;
      --ok: #1b7f52;
      --ok-bg: #e3f5ec;
      --err: #b42318;
      --err-bg: #fdecec;
      --border: #e4dfd2;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: "Cairo", system-ui, sans-serif;
      background:
        radial-gradient(circle at top left, rgba(197, 155, 66, 0.12), transparent 36%),
        radial-gradient(circle at bottom right, rgba(20, 90, 67, 0.12), transparent 40%),
        var(--bg);
      color: var(--ink);
      min-height: 100vh;
      padding: 24px 16px 48px;
      line-height: 1.7;
    }

    .container {
      max-width: 900px;
      margin: 0 auto;
    }

    header {
      text-align: center;
      margin-bottom: 22px;
    }

    header h1 {
      font-size: 2rem;
      color: var(--primary);
      font-weight: 700;
    }

    header p {
      color: var(--muted);
      font-size: 0.96rem;
      margin-top: 4px;
    }

    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 20px;
      box-shadow: 0 10px 28px rgba(20, 42, 33, 0.06);
      margin-bottom: 18px;
    }

    .controls-row {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
      justify-content: space-between;
    }

    .field {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    label {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--muted);
    }

    select, input[type="number"], button {
      font-family: inherit;
      font-size: 0.93rem;
      border-radius: 10px;
      border: 1px solid var(--border);
      padding: 8px 12px;
      background: #fff;
      color: var(--ink);
    }

    input[type="number"] {
      width: 78px;
    }

    button {
      cursor: pointer;
      font-weight: 600;
      transition: background 0.18s ease, transform 0.12s ease, opacity 0.18s ease;
    }

    button:active {
      transform: scale(0.98);
    }

    button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .btn-primary {
      background: var(--primary);
      color: #fff;
      border-color: var(--primary);
    }

    .btn-primary:hover:not(:disabled) {
      background: var(--primary-hover);
    }

    .btn-danger {
      background: var(--err);
      color: #fff;
      border-color: var(--err);
    }

    .btn-ghost {
      background: transparent;
      border-color: var(--border);
      color: var(--ink);
    }

    .btn-ghost:hover:not(:disabled) {
      background: #f1ede2;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-top: 16px;
    }

    .stat {
      background: #f8f6f0;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 14px;
      text-align: center;
    }

    .stat .val {
      font-size: 1.32rem;
      font-weight: 700;
      color: var(--primary);
    }

    .stat .lbl {
      font-size: 0.82rem;
      color: var(--muted);
    }

    .progress-track {
      height: 8px;
      background: #ebe6d9;
      border-radius: 999px;
      overflow: hidden;
      margin-top: 14px;
    }

    .progress-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, var(--primary), var(--accent));
      transition: width 0.25s ease;
    }

    .mushaf {
      font-family: "Amiri Quran", serif;
      font-size: 1.95rem;
      line-height: 2.35;
      text-align: justify;
      text-align-last: center;
      padding: 18px 14px;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: #fffcf4;
      min-height: 160px;
      user-select: none;
    }

    .word {
      display: inline-block;
      padding: 0 5px;
      margin: 0 2px;
      border-radius: 8px;
      transition: background 0.18s ease, color 0.18s ease;
    }

    .word.hidden-word {
      color: transparent;
      text-shadow: 0 0 11px rgba(31, 42, 36, 0.35);
      background: #f2ede0;
    }

    .word.current {
      outline: 2px dashed var(--accent);
      outline-offset: 2px;
    }

    .word.correct {
      color: var(--ok);
      background: var(--ok-bg);
      text-shadow: none;
    }

    .word.wrong {
      color: var(--err);
      background: var(--err-bg);
      text-shadow: none;
    }

    .ayah-badge {
      display: inline-block;
      font-family: "Cairo", sans-serif;
      font-size: 0.82rem;
      color: var(--accent);
      border: 1px solid var(--border);
      background: #fff;
      border-radius: 999px;
      padding: 0 8px;
      margin: 0 4px;
      vertical-align: middle;
    }

    .status-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 14px;
      font-size: 0.92rem;
      color: var(--muted);
    }

    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #b8b2a6;
      flex-shrink: 0;
    }

    .dot.live {
      background: var(--err);
      box-shadow: 0 0 0 5px rgba(180, 35, 24, 0.16);
      animation: pulse 1.2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.22); }
    }

    .transcript-box {
      margin-top: 12px;
      padding: 12px 14px;
      border-radius: 10px;
      background: #f8f6f0;
      border: 1px solid var(--border);
      font-size: 0.94rem;
      min-height: 46px;
    }

    h2 {
      font-size: 1.08rem;
      color: var(--primary);
      margin-bottom: 10px;
    }

    .history-list {
      list-style: none;
      display: grid;
      gap: 8px;
      margin-top: 8px;
    }

    .history-item {
      background: #f8f6f0;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 0.9rem;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px;
    }

    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }

    .chip {
      background: var(--err-bg);
      color: var(--err);
      border: 1px solid #f5c2c0;
      border-radius: 999px;
      padding: 2px 10px;
      font-size: 0.85rem;
    }

    .empty-text {
      color: var(--muted);
      font-size: 0.9rem;
    }

    @media (max-width: 640px) {
      .stats {
        grid-template-columns: 1fr;
      }
      .mushaf {
        font-size: 1.6rem;
        line-height: 2.1;
      }
    }
  </style>
</head>
<body>
  <main class="container">
    <header>
      <h1>حافظ</h1>
      <p>تسميع صوتي للـ 114 سورة مع تحديد نطاق الآيات وحفظ سجل المراجعة محليًا</p>
    </header>

    <section class="card">
      <div class="controls-row">
        <div class="field">
          <label for="surahSelect">السورة:</label>
          <select id="surahSelect"></select>
        </div>

        <div class="field">
          <label for="fromAyah">من آية:</label>
          <input id="fromAyah" type="number" min="1" value="1" />
          <label for="toAyah">إلى:</label>
          <input id="toAyah" type="number" min="1" value="7" />
          <button id="applyRangeBtn" class="btn-ghost" type="button">تحميل النطاق</button>
        </div>
      </div>

      <div class="controls-row" style="margin-top: 12px;">
        <div class="field">
          <label for="langSelect">لهجة التعرف:</label>
          <select id="langSelect">
            <option value="ar-EG">العربية (مصر)</option>
            <option value="ar-SA">العربية (السعودية)</option>
          </select>
        </div>

        <div class="field">
          <button id="toggleHideBtn" class="btn-ghost" type="button">وضع التسميع (إخفاء الكلمات)</button>
        </div>
      </div>

      <div class="stats">
        <div class="stat">
          <div class="val" id="matchedCount">0 / 0</div>
          <div class="lbl">الكلمات الصحيحة</div>
        </div>
        <div class="stat">
          <div class="val" id="accuracyVal">100%</div>
          <div class="lbl">الدقة</div>
        </div>
        <div class="stat">
          <div class="val" id="mistakesVal">0</div>
          <div class="lbl">التنبيهات</div>
        </div>
      </div>

      <div class="progress-track">
        <div class="progress-fill" id="progressFill"></div>
      </div>
    </section>

    <section class="card">
      <div class="mushaf" id="mushaf">جاري تحميل النص القرآني...</div>

      <div class="controls-row" style="margin-top: 16px;">
        <div class="field">
          <button id="startBtn" class="btn-primary" type="button">ابدأ التسميع الصوتي</button>
          <button id="stopBtn" class="btn-danger" type="button" disabled>إيقاف</button>
          <button id="hintBtn" class="btn-ghost" type="button">إظهار الكلمة الحالية</button>
          <button id="resetBtn" class="btn-ghost" type="button">إعادة النطاق</button>
        </div>
      </div>

      <div class="status-bar">
        <span class="dot" id="micDot"></span>
        <span id="statusText">جاهز لبدء الاستماع.</span>
      </div>

      <div class="transcript-box" id="transcriptBox">
        النص الملتقط من الميكروفون هيظهر هنا أثناء التلاوة...
      </div>
    </section>

    <section class="card">
      <div class="controls-row">
        <h2>الكلمات الأكثر احتياجًا للمراجعة</h2>
