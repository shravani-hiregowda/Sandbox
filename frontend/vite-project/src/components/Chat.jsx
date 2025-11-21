import React, { useState, useEffect, useRef } from "react";
import Message from "./Message";
import axios from "axios";

/*
Props:
 - onRunRequest(code): function to call when user clicks Run ▶ on a bot message
*/

export default function Chat({ onRunRequest }) {
  const [messages, setMessages] = useState([
    { id: 1, role: "bot", text: "Hello, boss — ask me anything." }
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef(null);
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  async function send() {
    const text = input.trim();
    if (!text) return;
    const userMsg = { id: Date.now(), role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    // Call backend chat API (proxy) - implementation in backend below
    try {
      const res = await axios.post("/api/chat", { message: text }, { timeout: 20000 });
      // support openai-like response or raw text
      let botText = "";
      if (res.data?.choices?.[0]?.message?.content) {
        botText = res.data.choices[0].message.content;
      } else if (res.data?.answer) {
        botText = res.data.answer;
      } else if (typeof res.data === "string") {
        botText = res.data;
      } else {
        botText = JSON.stringify(res.data);
      }
      const botMsg = { id: Date.now() + 1, role: "bot", text: botText };
      setMessages((m) => [...m, botMsg]);
    } catch (err) {
      // fallback local responder
      const fallback = localBotReply(text);
      const botMsg = { id: Date.now() + 1, role: "bot", text: fallback };
      setMessages((m) => [...m, botMsg]);
    }
  }

  function localBotReply(userText) {
    if (/sum|add|two numbers|add two numbers|add numbers|sum of/i.test(userText)) {
      return "Sure. Example in Python:\n\n```python\n# sum of two numbers\nx = 5\ny = 7\nprint(x + y)\n```";
    }
    if (/space|what is space/i.test(userText)) {
      return "Space (outer space) is the near-vacuum between celestial bodies.";
    }
    return "I received: " + userText + "\n\n(If you asked for code, I can include a code block.)";
  }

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
          placeholder="Type your message (press Enter to send)..."
          onKeyDown={(e) => { if (e.key === "Enter") send(); }}
        />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}
