import React, { useState, useEffect, useRef } from "react";
import Message from "./Message";
import axios from "axios";

/* -----------
 PRODUCTION BACKEND URL
----------- */
const PROD_BACKEND = "https://sandbox-backend-production-e55d.up.railway.app";

/* -----------
 AUTOMATIC BASE URL
 - If running locally → use local backend
 - If deployed → use Railway backend
----------- */
const API_BASE =
  window.location.hostname === "localhost"
    ? "http://localhost:4000"
    : PROD_BACKEND;

export default function Chat({ onRunRequest }) {
  const [messages, setMessages] = useState([
    { id: 1, role: "bot", text: "Hello, boss — ask me anything." },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef(null);

  /* Auto-scroll */
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  /* Send message */
  async function send() {
    const text = input.trim();
    if (!text) return;

    const userMsg = { id: Date.now(), role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    try {
      const res = await axios.post(
        `${API_BASE}/api/chat`,
        { message: text },
        { timeout: 20000 }
      );

      let botText = "";

      if (res.data?.answer) botText = res.data.answer;
      else if (typeof res.data === "string") botText = res.data;
      else botText = JSON.stringify(res.data);

      const botMsg = {
        id: Date.now() + 1,
        role: "bot",
        text: botText,
      };

      setMessages((m) => [...m, botMsg]);
    } catch (err) {
      const fallback = localBotReply(text);
      const botMsg = { id: Date.now() + 1, role: "bot", text: fallback };
      setMessages((m) => [...m, botMsg]);
    }
  }

  /* Local fallback if backend fails */
  function localBotReply(userText) {
    if (/sum|add|two numbers/i.test(userText)) {
      return (
        "Your backend is offline, boss. Here's a local example:\n\n" +
        "```python\nx = 5\ny = 7\nprint(x + y)\n```"
      );
    }
    return "Backend unreachable — responding locally.";
  }

  /* Run button click */
  function handleRunClick(extractedCode, lang) {
    if (onRunRequest) onRunRequest(extractedCode, lang);
  }

  return (
    <div className="chat-root">
      <div className="messages-list" ref={listRef}>
        {messages.map((m) => (
          <Message key={m.id} message={m} onRunClick={handleRunClick} />
        ))}
      </div>

      <div className="composer">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message (press Enter to send)…"
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
        />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}
