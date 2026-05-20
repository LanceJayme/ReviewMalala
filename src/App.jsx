import { useState, useEffect, useCallback, useRef } from "react";

// ─── IndexedDB helpers ───────────────────────────────────────────────────────
const DB_NAME = "ReviewerDB";
const DB_VERSION = 1;
const STORE_SETS = "questionSets";

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_SETS)) {
        db.createObjectStore(STORE_SETS, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function dbGetAll() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_SETS, "readonly");
    const req = tx.objectStore(STORE_SETS).getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function dbPut(item) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_SETS, "readwrite");
    const req = tx.objectStore(STORE_SETS).put(item);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function dbDelete(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_SETS, "readwrite");
    const req = tx.objectStore(STORE_SETS).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// ─── Claude API ──────────────────────────────────────────────────────────────
async function extractQuestionsFromContent(content, isImage, mediaType) {
  const userContent = isImage
    ? [
        { type: "image", source: { type: "base64", media_type: mediaType, data: content } },
        { type: "text", text: `Extract all questions from this image. For each question, identify:
1. The question text
2. Multiple choice options (if any, label them A, B, C, D)
3. The correct answer (if visible/inferable)
4. A brief explanation (if available or you can provide one)

Return ONLY a JSON array like:
[{"question":"...","options":["A. ...","B. ...","C. ...","D. ..."],"answer":"A","explanation":"...","type":"multiple_choice"}]
For open-ended questions use type "open_ended" and omit options.
Return ONLY valid JSON, no markdown, no preamble.` }
      ]
    : [
        { type: "text", text: `From the following document content, extract ALL questions. For each:
1. The question text
2. Multiple choice options (if any, as array ["A. ...", "B. ...", ...])
3. The correct answer letter or text
4. A brief explanation

Return ONLY a JSON array:
[{"question":"...","options":["A. ...","B. ...","C. ...","D. ..."],"answer":"A","explanation":"...","type":"multiple_choice"}]
For open-ended questions use type "open_ended" and omit options.
Return ONLY valid JSON, no markdown, no preamble.

Document content:
${content}` }
      ];

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4000,
      system: "You are a question extraction assistant. Extract questions from documents and return ONLY valid JSON arrays. Never include markdown code fences or any text outside the JSON.",
      messages: [{ role: "user", content: userContent }],
    }),
  });
  const data = await response.json();
  const raw = data.content?.map(b => b.text || "").join("").trim();
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

async function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsText(file);
  });
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #12121a;
    --surface2: #1a1a26;
    --border: #2a2a3d;
    --accent: #7c5cfc;
    --accent2: #fc5c7d;
    --accent3: #5cf4c8;
    --text: #e8e8f0;
    --muted: #6b6b8a;
    --success: #5cf4c8;
    --danger: #fc5c7d;
    --warn: #fcdc5c;
  }

  body { background: var(--bg); color: var(--text); font-family: 'DM Mono', monospace; min-height: 100vh; }

  .app {
    min-height: 100vh;
    background: var(--bg);
    background-image:
      radial-gradient(ellipse 80% 50% at 20% -10%, rgba(124,92,252,0.15) 0%, transparent 60%),
      radial-gradient(ellipse 60% 40% at 80% 110%, rgba(252,92,125,0.1) 0%, transparent 60%);
  }

  /* NAV */
  .nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 28px; border-bottom: 1px solid var(--border);
    background: rgba(10,10,15,0.8); backdrop-filter: blur(12px);
    position: sticky; top: 0; z-index: 50;
  }
  .nav-logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.2rem; letter-spacing: -0.02em; }
  .nav-logo span { color: var(--accent); }
  .nav-tabs { display: flex; gap: 4px; }
  .nav-tab {
    padding: 7px 16px; border-radius: 8px; border: none; cursor: pointer;
    font-family: 'DM Mono', monospace; font-size: 0.78rem; font-weight: 500;
    background: transparent; color: var(--muted); transition: all 0.2s;
    letter-spacing: 0.03em;
  }
  .nav-tab:hover { background: var(--surface2); color: var(--text); }
  .nav-tab.active { background: var(--accent); color: #fff; }

  /* MAIN */
  .main { max-width: 900px; margin: 0 auto; padding: 32px 20px; }

  /* UPLOAD ZONE */
  .upload-zone {
    border: 2px dashed var(--border); border-radius: 16px;
    padding: 48px 32px; text-align: center; cursor: pointer;
    transition: all 0.25s; background: var(--surface);
    position: relative; overflow: hidden;
  }
  .upload-zone::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(circle at 50% 50%, rgba(124,92,252,0.06) 0%, transparent 70%);
    opacity: 0; transition: opacity 0.3s;
  }
  .upload-zone:hover, .upload-zone.drag { border-color: var(--accent); }
  .upload-zone:hover::before, .upload-zone.drag::before { opacity: 1; }
  .upload-zone.drag { transform: scale(1.01); }
  .upload-icon { font-size: 2.5rem; margin-bottom: 12px; }
  .upload-title { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; margin-bottom: 6px; }
  .upload-sub { color: var(--muted); font-size: 0.78rem; }
  .upload-types { display: flex; gap: 8px; justify-content: center; margin-top: 16px; flex-wrap: wrap; }
  .type-badge {
    padding: 3px 10px; border-radius: 20px; font-size: 0.7rem; font-weight: 500;
    border: 1px solid var(--border); color: var(--muted);
  }

  /* CARDS */
  .card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; padding: 24px; margin-bottom: 16px;
    transition: border-color 0.2s;
  }
  .card:hover { border-color: var(--accent); }
  .card-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
  .card-title { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700; }
  .card-meta { color: var(--muted); font-size: 0.72rem; margin-top: 4px; }
  .card-actions { display: flex; gap: 8px; flex-shrink: 0; }

  /* BUTTONS */
  .btn {
    padding: 8px 18px; border-radius: 9px; border: none; cursor: pointer;
    font-family: 'DM Mono', monospace; font-size: 0.8rem; font-weight: 500;
    transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px;
    letter-spacing: 0.02em;
  }
  .btn-primary { background: var(--accent); color: #fff; }
  .btn-primary:hover { background: #9070ff; transform: translateY(-1px); box-shadow: 0 4px 20px rgba(124,92,252,0.4); }
  .btn-secondary { background: var(--surface2); color: var(--text); border: 1px solid var(--border); }
  .btn-secondary:hover { border-color: var(--accent); color: var(--accent); }
  .btn-danger { background: transparent; color: var(--danger); border: 1px solid rgba(252,92,125,0.3); }
  .btn-danger:hover { background: rgba(252,92,125,0.1); }
  .btn-success { background: var(--accent3); color: #0a0a0f; }
  .btn-success:hover { filter: brightness(1.1); transform: translateY(-1px); }
  .btn-sm { padding: 5px 12px; font-size: 0.72rem; }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none !important; }

  /* PROCESSING */
  .processing {
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 16px; padding: 32px; text-align: center; margin-bottom: 16px;
  }
  .spinner {
    width: 36px; height: 36px; border: 3px solid var(--border);
    border-top-color: var(--accent); border-radius: 50%;
    animation: spin 0.8s linear infinite; margin: 0 auto 16px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .processing-name { font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 600; }
  .processing-status { color: var(--muted); font-size: 0.75rem; margin-top: 6px; }

  /* QUIZ */
  .quiz-header {
    margin-bottom: 28px;
  }
  .quiz-title { font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 800; margin-bottom: 4px; }
  .quiz-progress-bar {
    height: 4px; background: var(--border); border-radius: 2px; margin-top: 12px; overflow: hidden;
  }
  .quiz-progress-fill {
    height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent2));
    border-radius: 2px; transition: width 0.4s ease;
  }
  .question-counter { color: var(--muted); font-size: 0.75rem; margin-top: 6px; }

  .question-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 20px; padding: 32px; margin-bottom: 20px;
  }
  .question-text {
    font-family: 'Syne', sans-serif; font-size: 1.05rem; font-weight: 600;
    line-height: 1.6; margin-bottom: 24px;
  }
  .options { display: flex; flex-direction: column; gap: 10px; }
  .option {
    padding: 14px 18px; border-radius: 12px; border: 1.5px solid var(--border);
    cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 12px;
    font-size: 0.88rem; line-height: 1.5;
    background: var(--surface2);
  }
  .option:hover:not(.disabled) { border-color: var(--accent); background: rgba(124,92,252,0.08); }
  .option.selected { border-color: var(--accent); background: rgba(124,92,252,0.15); }
  .option.correct { border-color: var(--success); background: rgba(92,244,200,0.1); color: var(--success); }
  .option.wrong { border-color: var(--danger); background: rgba(252,92,125,0.1); color: var(--danger); }
  .option.disabled { cursor: default; }
  .option-letter {
    width: 28px; height: 28px; border-radius: 7px; display: flex; align-items: center;
    justify-content: center; font-weight: 700; font-size: 0.75rem; flex-shrink: 0;
    background: var(--border); font-family: 'Syne', sans-serif;
  }
  .option.correct .option-letter { background: var(--success); color: #0a0a0f; }
  .option.wrong .option-letter { background: var(--danger); color: #fff; }
  .option.selected .option-letter { background: var(--accent); color: #fff; }

  .explanation {
    margin-top: 16px; padding: 14px 18px; border-radius: 10px;
    background: rgba(92,244,200,0.06); border: 1px solid rgba(92,244,200,0.2);
    font-size: 0.8rem; color: var(--accent3); line-height: 1.6;
    animation: fadeIn 0.3s ease;
  }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

  .open-answer { width: 100%; padding: 14px 18px; border-radius: 12px;
    border: 1.5px solid var(--border); background: var(--surface2); color: var(--text);
    font-family: 'DM Mono', monospace; font-size: 0.85rem; resize: vertical; min-height: 100px;
    transition: border-color 0.2s; outline: none;
  }
  .open-answer:focus { border-color: var(--accent); }

  /* RESULTS */
  .results-hero {
    text-align: center; padding: 40px 20px;
    background: var(--surface); border-radius: 20px;
    border: 1px solid var(--border); margin-bottom: 24px;
  }
  .score-circle {
    width: 100px; height: 100px; border-radius: 50%; margin: 0 auto 16px;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif; font-size: 1.8rem; font-weight: 800;
    border: 4px solid var(--accent);
    background: radial-gradient(circle, rgba(124,92,252,0.2), transparent);
  }
  .score-label { font-family: 'Syne', sans-serif; font-size: 1.3rem; font-weight: 700; margin-bottom: 6px; }
  .score-sub { color: var(--muted); font-size: 0.8rem; }
  .result-breakdown { display: flex; gap: 12px; justify-content: center; margin-top: 20px; flex-wrap: wrap; }
  .result-stat {
    padding: 10px 20px; border-radius: 10px; border: 1px solid var(--border);
    font-size: 0.8rem; text-align: center; background: var(--surface2);
  }
  .result-stat-num { font-family: 'Syne', sans-serif; font-size: 1.2rem; font-weight: 700; }

  /* REVIEW LIST */
  .review-item { border-radius: 12px; padding: 18px; margin-bottom: 10px; }
  .review-item.pass { background: rgba(92,244,200,0.05); border: 1px solid rgba(92,244,200,0.2); }
  .review-item.fail { background: rgba(252,92,125,0.05); border: 1px solid rgba(252,92,125,0.2); }
  .review-q { font-weight: 500; font-size: 0.85rem; margin-bottom: 6px; }
  .review-ans { font-size: 0.78rem; color: var(--muted); }
  .review-ans span { font-weight: 600; }
  .correct-ans { color: var(--success); }
  .wrong-ans { color: var(--danger); }

  /* EMPTY */
  .empty { text-align: center; padding: 60px 20px; }
  .empty-icon { font-size: 3rem; margin-bottom: 12px; opacity: 0.4; }
  .empty-text { color: var(--muted); font-size: 0.85rem; }

  /* SECTION TITLE */
  .section-title {
    font-family: 'Syne', sans-serif; font-size: 0.7rem; font-weight: 700;
    letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);
    margin-bottom: 16px; margin-top: 32px;
    display: flex; align-items: center; gap: 10px;
  }
  .section-title::after { content: ''; flex: 1; height: 1px; background: var(--border); }

  /* TOAST */
  .toast-wrap { position: fixed; bottom: 24px; right: 24px; z-index: 999; display: flex; flex-direction: column; gap: 8px; }
  .toast {
    padding: 12px 20px; border-radius: 10px; font-size: 0.8rem;
    animation: slideIn 0.25s ease; max-width: 320px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  }
  .toast.success { background: var(--surface2); border: 1px solid var(--success); color: var(--success); }
  .toast.error { background: var(--surface2); border: 1px solid var(--danger); color: var(--danger); }
  .toast.info { background: var(--surface2); border: 1px solid var(--accent); color: var(--accent); }
  @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: none; } }

  /* BADGE */
  .badge {
    display: inline-block; padding: 2px 8px; border-radius: 5px;
    font-size: 0.68rem; font-weight: 600;
  }
  .badge-purple { background: rgba(124,92,252,0.2); color: var(--accent); }
  .badge-green { background: rgba(92,244,200,0.15); color: var(--accent3); }

  @media (max-width: 600px) {
    .nav { flex-direction: column; gap: 12px; padding: 12px 16px; }
    .main { padding: 20px 12px; }
    .question-card { padding: 20px 16px; }
  }
`;

// ─── Toast ────────────────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((msg, type = "info") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);
  return { toasts, toast };
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function ReviewerApp() {
  const [tab, setTab] = useState("library");
  const [sets, setSets] = useState([]);
  const [processing, setProcessing] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const { toasts, toast } = useToast();
  const fileRef = useRef();

  useEffect(() => {
    dbGetAll().then(setSets).catch(() => {});
  }, []);

  const refreshSets = async () => {
    const all = await dbGetAll();
    setSets(all);
  };

  // FILE UPLOAD
  const handleFiles = async (files) => {
    for (const file of Array.from(files)) {
      const allowed = ["application/pdf", "image/png", "image/jpeg", "image/jpg",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain"];
      const isImage = file.type.startsWith("image/");
      const isPDF = file.type === "application/pdf";
      const isDocx = file.name.endsWith(".docx");
      const isTxt = file.type === "text/plain";

      if (!isImage && !isPDF && !isDocx && !isTxt) {
        toast(`Unsupported: ${file.name}`, "error");
        continue;
      }

      const procId = Date.now() + Math.random();
      setProcessing(p => [...p, { id: procId, name: file.name, status: "Extracting questions with AI..." }]);

      try {
        let questions;
        if (isImage) {
          const b64 = await readFileAsBase64(file);
          questions = await extractQuestionsFromContent(b64, true, file.type);
        } else if (isPDF) {
          // For PDF we send as base64 document
          const b64 = await readFileAsBase64(file);
          const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              model: "claude-sonnet-4-20250514",
              max_tokens: 4000,
              system: "You are a question extraction assistant. Extract questions from documents and return ONLY valid JSON arrays. Never include markdown code fences or any text outside the JSON.",
              messages: [{
                role: "user", content: [
                  { type: "document", source: { type: "base64", media_type: "application/pdf", data: b64 } },
                  { type: "text", text: `Extract ALL questions from this PDF. Return ONLY a JSON array:
[{"question":"...","options":["A. ...","B. ...","C. ...","D. ..."],"answer":"A","explanation":"...","type":"multiple_choice"}]
For open-ended use type "open_ended" and omit options. Return ONLY valid JSON.` }
                ]
              }],
            }),
          });
          const data = await response.json();
          const raw = data.content?.map(b => b.text || "").join("").trim();
          questions = JSON.parse(raw.replace(/```json|```/g, "").trim());
        } else {
          const text = await readFileAsText(file);
          questions = await extractQuestionsFromContent(text, false, null);
        }

        if (!questions || questions.length === 0) {
          toast(`No questions found in ${file.name}`, "error");
          setProcessing(p => p.filter(x => x.id !== procId));
          continue;
        }

        const set = {
          id: Date.now() + Math.random() + "",
          name: file.name.replace(/\.[^.]+$/, ""),
          createdAt: new Date().toISOString(),
          questions,
          fileName: file.name,
          fileType: isImage ? "image" : isPDF ? "pdf" : isDocx ? "docx" : "txt",
        };

        await dbPut(set);
        await refreshSets();
        toast(`✓ ${questions.length} questions extracted from ${file.name}`, "success");
      } catch (err) {
        console.error(err);
        toast(`Failed to process ${file.name}: ${err.message}`, "error");
      } finally {
        setProcessing(p => p.filter(x => x.id !== procId));
      }
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const deleteSet = async (id) => {
    await dbDelete(id);
    await refreshSets();
    toast("Set deleted", "info");
  };

  const startQuiz = (set) => {
    const shuffled = [...set.questions].sort(() => Math.random() - 0.5);
    setActiveQuiz({ set, questions: shuffled, idx: 0, answers: {}, done: false });
    setTab("quiz");
  };

  if (activeQuiz && tab === "quiz") {
    return (
      <>
        <style>{styles}</style>
        <div className="app">
          <nav className="nav">
            <div className="nav-logo">re<span>VIEW</span></div>
            <button className="btn btn-secondary btn-sm" onClick={() => { setActiveQuiz(null); setTab("library"); }}>
              ← Back to Library
            </button>
          </nav>
          <div className="main">
            <QuizView
              quiz={activeQuiz}
              onUpdate={setActiveQuiz}
              onFinish={(result) => setActiveQuiz({ ...activeQuiz, ...result, done: true })}
              toast={toast}
            />
          </div>
        </div>
        <Toasts toasts={toasts} />
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <nav className="nav">
          <div className="nav-logo">re<span>VIEW</span></div>
          <div className="nav-tabs">
            <button className={`nav-tab ${tab === "library" ? "active" : ""}`} onClick={() => setTab("library")}>
              Library
            </button>
            <button className={`nav-tab ${tab === "upload" ? "active" : ""}`} onClick={() => setTab("upload")}>
              + Upload
            </button>
          </div>
        </nav>

        <div className="main">
          {tab === "upload" && (
            <>
              <div className="section-title">Upload Materials</div>
              <div
                className="upload-zone"
                onClick={() => fileRef.current.click()}
                onDragOver={e => { e.preventDefault(); e.currentTarget.classList.add("drag"); }}
                onDragLeave={e => e.currentTarget.classList.remove("drag")}
                onDrop={(e) => { e.currentTarget.classList.remove("drag"); handleDrop(e); }}
              >
                <div className="upload-icon">📎</div>
                <div className="upload-title">Drop files or click to upload</div>
                <div className="upload-sub">AI will automatically extract questions and create a practice test</div>
                <div className="upload-types">
                  {["PDF", "DOCX", "PNG", "JPG", "TXT"].map(t => (
                    <span key={t} className="type-badge">{t}</span>
                  ))}
                </div>
                <input
                  ref={fileRef} type="file" style={{ display: "none" }} multiple
                  accept=".pdf,.docx,.png,.jpg,.jpeg,.txt"
                  onChange={e => handleFiles(e.target.files)}
                />
              </div>

              {processing.map(p => (
                <div key={p.id} className="processing">
                  <div className="spinner" />
                  <div className="processing-name">{p.name}</div>
                  <div className="processing-status">{p.status}</div>
                </div>
              ))}
            </>
          )}

          {tab === "library" && (
            <>
              <div className="section-title">Question Sets ({sets.length})</div>

              {sets.length === 0 && processing.length === 0 && (
                <div className="empty">
                  <div className="empty-icon">📚</div>
                  <div className="empty-text">No question sets yet.<br />Go to Upload to add study materials.</div>
                </div>
              )}

              {processing.map(p => (
                <div key={p.id} className="processing">
                  <div className="spinner" />
                  <div className="processing-name">{p.name}</div>
                  <div className="processing-status">{p.status}</div>
                </div>
              ))}

              {sets.map(set => (
                <div key={set.id} className="card">
                  <div className="card-header">
                    <div>
                      <div className="card-title">{set.name}</div>
                      <div className="card-meta">
                        {set.questions.length} questions · {set.fileType?.toUpperCase()} ·{" "}
                        {new Date(set.createdAt).toLocaleDateString()}
                      </div>
                      <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
                        <span className="badge badge-purple">
                          {set.questions.filter(q => q.type === "multiple_choice").length} MCQ
                        </span>
                        {set.questions.filter(q => q.type === "open_ended").length > 0 && (
                          <span className="badge badge-green">
                            {set.questions.filter(q => q.type === "open_ended").length} Open
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="card-actions">
                      <button className="btn btn-primary btn-sm" onClick={() => startQuiz(set)}>
                        ▶ Practice
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteSet(set.id)}>
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
      <Toasts toasts={toasts} />
    </>
  );
}

// ─── Quiz View ────────────────────────────────────────────────────────────────
function QuizView({ quiz, onUpdate, onFinish, toast }) {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [openText, setOpenText] = useState("");
  const [showResults, setShowResults] = useState(quiz.done);
  const [answers, setAnswers] = useState(quiz.answers || {});

  const { questions, idx } = quiz;
  const q = questions[idx];
  const total = questions.length;
  const isMCQ = q?.type === "multiple_choice" || (q?.options && q?.options.length > 0);

  const handleSelect = (opt) => {
    if (revealed) return;
    setSelected(opt);
  };

  const handleReveal = () => {
    if (!isMCQ && !openText.trim()) return;
    setRevealed(true);
  };

  const handleNext = () => {
    const ans = isMCQ ? selected : openText;
    const correct = isMCQ
      ? selected && (selected.startsWith(q.answer) || q.answer === selected || selected === q.answer)
      : true; // open-ended always counts as attempted

    const newAnswers = { ...answers, [idx]: { answer: ans, correct } };
    setAnswers(newAnswers);

    if (idx + 1 >= total) {
      const score = Object.values(newAnswers).filter(a => a.correct).length;
      onFinish({ answers: newAnswers, score, total, questions });
      setShowResults(true);
    } else {
      onUpdate({ ...quiz, idx: idx + 1, answers: newAnswers });
      setSelected(null);
      setRevealed(false);
      setOpenText("");
    }
  };

  if (showResults || quiz.done) {
    return <ResultsView quiz={quiz} onRetry={() => {
      onUpdate({ ...quiz, idx: 0, answers: {}, done: false });
      setSelected(null); setRevealed(false); setOpenText("");
      setAnswers({}); setShowResults(false);
    }} />;
  }

  const correctOption = isMCQ ? q.options?.find(o => o.startsWith(q.answer) || o === q.answer) : null;

  return (
    <>
      <div className="quiz-header">
        <div className="quiz-title">{quiz.set.name}</div>
        <div className="question-counter">Question {idx + 1} of {total}</div>
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${((idx + 1) / total) * 100}%` }} />
        </div>
      </div>

      <div className="question-card">
        <div className="question-text">{q.question}</div>

        {isMCQ ? (
          <div className="options">
            {q.options.map((opt, i) => {
              const letter = opt.charAt(0);
              const isCorrect = opt === correctOption;
              const isSelected = selected === opt;
              let cls = "option";
              if (revealed) {
                cls += " disabled";
                if (isCorrect) cls += " correct";
                else if (isSelected && !isCorrect) cls += " wrong";
              } else if (isSelected) {
                cls += " selected";
              }
              return (
                <div key={i} className={cls} onClick={() => handleSelect(opt)}>
                  <span className="option-letter">{letter}</span>
                  <span>{opt.slice(2).trim()}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <textarea
            className="open-answer"
            placeholder="Type your answer here..."
            value={openText}
            onChange={e => setOpenText(e.target.value)}
            disabled={revealed}
          />
        )}

        {revealed && q.explanation && (
          <div className="explanation">
            💡 {q.explanation}
          </div>
        )}

        {revealed && !isMCQ && q.answer && (
          <div className="explanation">
            ✓ Model answer: {q.answer}
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        {!revealed ? (
          <button
            className="btn btn-primary"
            onClick={handleReveal}
            disabled={isMCQ ? !selected : !openText.trim()}
          >
            Check Answer
          </button>
        ) : (
          <button className="btn btn-success" onClick={handleNext}>
            {idx + 1 >= total ? "See Results →" : "Next Question →"}
          </button>
        )}
        <button className="btn btn-secondary" onClick={() => {
          const newAnswers = { ...answers, [idx]: { answer: null, correct: false, skipped: true } };
          setAnswers(newAnswers);
          if (idx + 1 >= total) {
            const score = Object.values(newAnswers).filter(a => a.correct).length;
            onFinish({ answers: newAnswers, score, total, questions });
            setShowResults(true);
          } else {
            onUpdate({ ...quiz, idx: idx + 1, answers: newAnswers });
            setSelected(null); setRevealed(false); setOpenText("");
          }
        }}>
          Skip
        </button>
      </div>
    </>
  );
}

// ─── Results View ─────────────────────────────────────────────────────────────
function ResultsView({ quiz, onRetry }) {
  const { score, total, answers, questions } = quiz;
  const pct = Math.round((score / total) * 100);
  const emoji = pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "📚";
  const label = pct >= 80 ? "Excellent!" : pct >= 60 ? "Good job!" : "Keep studying!";

  return (
    <>
      <div className="results-hero">
        <div className="score-circle">{pct}%</div>
        <div className="score-label">{emoji} {label}</div>
        <div className="score-sub">You got {score} out of {total} correct</div>
        <div className="result-breakdown">
          <div className="result-stat">
            <div className="result-stat-num" style={{ color: "var(--success)" }}>{score}</div>
            <div style={{ color: "var(--muted)", fontSize: "0.7rem" }}>Correct</div>
          </div>
          <div className="result-stat">
            <div className="result-stat-num" style={{ color: "var(--danger)" }}>{total - score}</div>
            <div style={{ color: "var(--muted)", fontSize: "0.7rem" }}>Incorrect</div>
          </div>
          <div className="result-stat">
            <div className="result-stat-num">{total}</div>
            <div style={{ color: "var(--muted)", fontSize: "0.7rem" }}>Total</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        <button className="btn btn-primary" onClick={onRetry}>↺ Retry</button>
      </div>

      <div className="section-title">Review Answers</div>
      {questions.map((q, i) => {
        const a = answers[i];
        const pass = a?.correct;
        return (
          <div key={i} className={`review-item ${pass ? "pass" : "fail"}`}>
            <div className="review-q">{i + 1}. {q.question}</div>
            <div className="review-ans">
              {a?.skipped ? (
                <span style={{ color: "var(--warn)" }}>Skipped</span>
              ) : (
                <>
                  Your answer: <span className={pass ? "correct-ans" : "wrong-ans"}>{a?.answer || "—"}</span>
                  {!pass && q.answer && (
                    <> · Correct: <span className="correct-ans">{q.answer}</span></>
                  )}
                </>
              )}
            </div>
            {q.explanation && <div className="review-ans" style={{ marginTop: 4, color: "var(--muted)" }}>💡 {q.explanation}</div>}
          </div>
        );
      })}
    </>
  );
}

// ─── Toasts ───────────────────────────────────────────────────────────────────
function Toasts({ toasts }) {
  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>{t.msg}</div>
      ))}
    </div>
  );
}
