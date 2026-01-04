
"use client";
import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [url, setUrl] = useState("");

  async function createPaste() {
    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content })
    });
    const data = await res.json();
    setUrl(data.url);
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Pastebin Lite</h1>
        <textarea rows={8} value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Enter text..." />
        <button onClick={createPaste}>Create Paste</button>
        {url && <p>{url}</p>}
      </div>
    </div>
  );
}
