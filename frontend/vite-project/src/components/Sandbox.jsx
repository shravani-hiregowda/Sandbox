import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import Editor from "@monaco-editor/react";

export default function Sandbox({
  initialCode = "",
  initialLang = "python",
  autoRunTrigger = 0,
  onClose,
}) {
  const [code, setCode] = useState(initialCode);
  const [lang, setLang] = useState(initialLang);
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const previousTrigger = useRef(autoRunTrigger);
  const outRef = useRef(null);

  // Auto-run when a new "Run from chat" request arrives
  useEffect(() => {
    if (autoRunTrigger !== previousTrigger.current) {
      previousTrigger.current = autoRunTrigger;
      setCode(initialCode);
      setLang(initialLang);
      runCodeDirect(initialCode, initialLang);
    }
  }, [autoRunTrigger, initialCode, initialLang]);

  // Smooth auto-scroll of the output panel
  useEffect(() => {
    if (outRef.current) {
      outRef.current.scrollTop = outRef.current.scrollHeight;
    }
  }, [output]);

  async function runCodeDirect(codeString, languageString) {
    setRunning(true);
    setOutput("Running...");

    try {
      const res = await axios.post(
        "/api/run",
        { language: languageString, code: codeString },
        { timeout: 25000 }
      );

      const { stdout = "", stderr = "" } = res.data || {};
      setOutput(stderr.trim() ? stderr : stdout);
    } catch (err) {
      setOutput("Run failed: " + err.message);
    } finally {
      setRunning(false);
    }
  }

  function runCode() {
    runCodeDirect(code, lang);
  }

  function clearConsole() {
    setOutput("");
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
        padding: "10px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontWeight: 700, fontSize: "18px" }}>
            Sandbox Preview
          </span>

          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{
              padding: "6px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          >
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={runCode}
            disabled={running}
            style={{
              padding: "8px 14px",
              background: "#1677ff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {running ? "Running..." : "Run Now"}
          </button>

          <button
            onClick={clearConsole}
            style={{
              padding: "8px 14px",
              background: "#eee",
              border: "1px solid #ccc",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Clear Console
          </button>

          <button
            onClick={onClose}
            style={{
              padding: "8px 14px",
              background: "#ddd",
              border: "1px solid #aaa",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div
        style={{
          flex: 1,
          minHeight: "0",
          border: "1px solid #ddd",
          borderRadius: "8px",
          overflow: "hidden",
          marginBottom: "10px",
        }}
      >
        <Editor
          value={code}
          language={lang}
          theme="vs-light"
          onChange={(value) => setCode(value || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 15,
            smoothScrolling: true,
            scrollBeyondLastLine: false,
          }}
        />
      </div>

      {/* Output */}
      <div style={{ fontWeight: 600 }}>Output</div>

      <pre
        ref={outRef}
        style={{
          background: "#0d1117",
          color: "#00ff90",
          padding: "10px",
          borderRadius: "8px",
          height: "180px",
          overflowY: "auto",
          whiteSpace: "pre-wrap",
        }}
      >
        {output.trim() === "" ? "▶ Run code to see the output here..." : output}
      </pre>
    </div>
  );
}
