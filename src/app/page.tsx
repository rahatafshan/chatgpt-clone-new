"use client";  // Needed for client-side interactivity (hooks, events)

import React, { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { from: "user" | "bot"; text: string }[]
  >([]);

async function handleSend() {
  if (!input.trim()) return;

  setMessages((prev) => [...prev, { from: "user", text: input }]);
  const userMessage = input;
  setInput("");

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage }),
    });

    const data = await res.json();

    if (res.ok) {
      setMessages((prev) => [...prev, { from: "bot", text: data.reply }]);
    } else {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: `Error: ${data.error}` },
      ]);
    }
  } catch (error) {
    setMessages((prev) => [
      ...prev,
      { from: "bot", text: `Error: ${(error as Error).message}` },
    ]);
  }
}


  return (
    <div className="container py-3" style={{ maxWidth: 480 }}>
      <h3 className="text-center mb-4">ChatGPT Mobile Clone</h3>

      <div
        className="border rounded p-3 mb-3"
        style={{ height: "400px", overflowY: "auto", background: "#f8f9fa" }}
      >
        {messages.length === 0 && (
          <p className="text-muted text-center">Start chatting below...</p>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`d-flex mb-2 ${
              msg.from === "user" ? "justify-content-end" : "justify-content-start"
            }`}
          >
            <div
              className={`p-2 rounded ${
                msg.from === "user" ? "bg-primary text-white" : "bg-light"
              }`}
              style={{ maxWidth: "75%" }}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />
        <button className="btn btn-primary" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}
