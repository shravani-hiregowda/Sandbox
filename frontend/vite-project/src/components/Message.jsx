import React from "react";
export default function Message({ message, onRunClick }) {
  const isBot = message.role === "bot";
  const content = message.text || "";

  const blocks = extractCodeBlocks(content);

  return (
    <div className={`msg ${isBot ? "msg-bot" : "msg-user"}`}>
      <div className="msg-body">

        {/* Render Plain Text */}
        {blocks.textParts.map((t, i) => (
          <div key={"t" + i} className="msg-text">{t}</div>
        ))}

        {/* Render Code Sections */}
        {blocks.codeParts.map((c, i) => (
          <div key={"c" + i} className="code-block-wrapper">
            <div className="code-toolbar">
              <div className="code-lang">{c.lang || "code"}</div>

              {isBot && (
                <button
                className="run-button"
                onClick={() => {
                  console.log("RUN CLICKED — SENDING TO APP:", c.code, c.lang);
                  onRunClick(c.code, c.lang || "python");
                }}
              >
                ▶ Run
              </button>

              )}
            </div>

            <pre className="msg-code"><code>{c.code}</code></pre>
          </div>
        ))}

      </div>
    </div>
  );
}

/* ---------------- CODE EXTRACTION ENGINE ---------------- */

function extractCodeBlocks(text) {
  const codeParts = [];
  const textParts = [];

  /* 1️⃣ Detect fenced code blocks */
  const fencedRE = /```(\w+)?\n([\s\S]*?)```/g;
  let last = 0;
  let m;

  while ((m = fencedRE.exec(text)) !== null) {
    const lang = (m[1] || "").toLowerCase();
    const code = m[2].trim();

    if (m.index > last) textParts.push(text.slice(last, m.index));

    codeParts.push({ code, lang });
    last = fencedRE.lastIndex;
  }

  if (last < text.length) textParts.push(text.slice(last));

  /* 2️⃣ If NO fenced blocks — detect "loose code" */
  if (codeParts.length === 0) {
    const lines = text.split("\n");
    let buffer = [];

    for (let line of lines) {
      if (looksLikeCode(line)) {
        buffer.push(line);
      }
    }

    if (buffer.length > 0) {
      codeParts.push({
        code: buffer.join("\n"),
        lang: detectLang(buffer.join("\n"))
      });
      textParts.length = 0; // treat the rest as code
    }
  }

  return { textParts, codeParts };
}

/* -------------- Heuristics for detecting code -------------- */

function looksLikeCode(line) {
  return (
    line.trim().match(
      /^(def |class |print|return |let |const |var |console\.log|#include|public |import |from )/
    ) ||
    line.includes("=") ||
    line.includes("(")
  );
}

function detectLang(code) {
  code = code.toLowerCase();

  if (code.includes("print") || code.includes("def ")) return "python";
  if (code.includes("console.log") || code.includes("let ")) return "javascript";
  if (code.includes("#include")) return "cpp";

  return "python";
}