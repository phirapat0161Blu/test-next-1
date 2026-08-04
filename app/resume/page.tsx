"use client"

import React, { useEffect, useState } from "react";

export default function ResumeEditor() {
  const [content, setContent] = useState<string>("");
  const [status, setStatus] = useState<string>("Loading...");

  useEffect(() => {
    fetch('/api/resume')
      .then((r) => r.json())
      .then((data) => {
        setContent(data.content || '');
        setStatus('');
      })
      .catch(() => setStatus('Failed to load'));
  }, []);

  async function save() {
    setStatus('Saving...');
    try {
      const res = await fetch('/api/resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      if (res.ok) setStatus('Saved'); else setStatus('Save failed');
    } catch (e) {
      setStatus('Save failed');
    }
    setTimeout(() => setStatus(''), 2000);
  }

  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: '0 auto' }}>
      <h1>Resume Editor</h1>
      <p style={{ color: '#666' }}>Edit your resume below and click Save. Activities and promo video section are left for you to fill.</p>

      <div style={{ marginBottom: 12 }}>
        <button onClick={save} style={{ padding: '8px 12px', marginRight: 8 }}>Save</button>
        <span>{status}</span>
      </div>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ width: '100%', height: '520px', fontFamily: 'monospace', fontSize: 14 }}
      />

      <h2 style={{ marginTop: 20 }}>Preview (plain text)</h2>
      <pre style={{ whiteSpace: 'pre-wrap', background: '#fafafa', padding: 12, borderRadius: 6 }}>{content}</pre>
    </div>
  );
}
