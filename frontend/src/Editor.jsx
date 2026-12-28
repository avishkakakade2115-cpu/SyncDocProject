import React, { useEffect, useState } from "react";
import "./Editor.css";

function Editor({ document, onBack, onSave }) {
  const [title, setTitle] = useState(document.title);
  const [content, setContent] = useState(document.content || "");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSave({ ...document, title, content });
    }, 700);

    return () => clearTimeout(timer);
  }, [title, content]);

  return (
    <div className="editor-page">
      <header className="editor-header">
        <button onClick={onBack} className="back-btn">
          ← Dashboard
        </button>
        <div className="editor-brand">SyncDoc.</div>
        <span className="save-status">Auto-save enabled</span>
      </header>

      <main className="editor-workspace">
        <input
          className="editor-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Untitled Document"
        />

        <div className="editor-toolbar">
          <span>✎ Writing Mode</span>
          <span>Auto Save</span>
        </div>

        <textarea
          className="editor-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing your document here..."
        />

        <footer className="editor-footer">
          <span>
            {content.trim() ? content.trim().split(/\s+/).length : 0} words
          </span>
          <span>SyncDoc Editor</span>
        </footer>
      </main>
    </div>
  );
}

export default Editor;
