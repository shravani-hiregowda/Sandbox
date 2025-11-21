import React, { useState } from "react";
import Chat from "./components/Chat";
import Sandbox from "./components/Sandbox";
import "./styles.css";

export default function App() {
  const [previewMode, setPreviewMode] = useState(false);
  const [sandboxCode, setSandboxCode] = useState("");
  const [sandboxLang, setSandboxLang] = useState("python");
  const [autoRunTrigger, setAutoRunTrigger] = useState(0);

  const openPreviewWithCode = (codeToRun, lang = "python") => {
  console.log("APP RECEIVED CODE:", codeToRun, lang);
  setSandboxCode(codeToRun || "");
  setSandboxLang(lang);
  setPreviewMode(true);
  setAutoRunTrigger((t) => t + 1);
};


  const closePreview = () => {
    setPreviewMode(false);
    setSandboxCode("");
  };

  return (
    <div className="app-root">
      <div className="topbar">
        <div className="brand">Chatbot + Sandbox</div>
      </div>

      <div className={previewMode ? "split animated" : "single animated"}>
        <div className="pane left-pane">
          <Chat onRunRequest={openPreviewWithCode} />
        </div>

        {previewMode && (
          <div className="pane right-pane">
            <Sandbox
              // force re-init when new run requested
              initialCode={sandboxCode}
              initialLang={sandboxLang}
              autoRunTrigger={autoRunTrigger}
              onClose={closePreview}
            />
          </div>
        )}
      </div>
    </div>
  );
}
