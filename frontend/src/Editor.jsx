import React, { useEffect, useRef, useState } from "react";
import "./Editor.css";

function Editor({ document, onBack, onSave }) {
  const [title, setTitle] = useState(document.title);
  const [content, setContent] = useState(document.content || "");
  const [saveStatus, setSaveStatus] = useState("Saved");
  const editorRef = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    setTitle(document.title);
    setContent(document.content || "");
    if (editorRef.current) {
      editorRef.current.innerHTML = document.content || "";
    }
    initialized.current = true;
  }, [document.id]);

  useEffect(() => {
    if (!initialized.current) return;

    setSaveStatus("Unsaved changes");

    const timer = setTimeout(() => {
      setSaveStatus("Saving...");

      onSave({
        ...document,
        title,
        content,
      });

      setSaveStatus("Saved");
    }, 700);

    return () => clearTimeout(timer);
  }, [title, content]);

  const updateContent = () => {
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
    }
  };

  const formatText = (command, value = null) => {
    editorRef.current?.focus();
    window.document.execCommand(command, false, value);
    updateContent();
  };

  const getPlainText = () => {
    return editorRef.current?.innerText || "";
  };

  const plainText = getPlainText();
  const words = plainText.trim()
    ? plainText.trim().split(/\s+/).length
    : 0;

  return (
    <div className="editor-page">
      <header className="editor-header">
        <button onClick={onBack} className="back-btn">
          ← Dashboard
        </button>

        <div className="editor-brand">SyncDoc.</div>

        <span className="save-status">{saveStatus}</span>
      </header>

      <main className="editor-workspace">
        <input
          className="editor-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Untitled Document"
        />

        <div className="editor-toolbar">
          <span className="writing-mode">✎ Writing Mode</span>

          <div className="format-buttons">
            <button onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatText("bold")} title="Bold">
              <b>B</b>
            </button>

            <button onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatText("italic")} title="Italic">
              <i>I</i>
            </button>

            <button onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatText("underline")} title="Underline">
              <u>U</u>
            </button>

            <button onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatText("formatBlock", "h2")} title="Heading">
              H2
            </button>

            <button onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatText("insertUnorderedList")} title="Bullet list">
              • List
            </button>

            <button onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatText("insertOrderedList")} title="Numbered list">
              1. List
            </button>
          </div>
        </div>

        <div
          ref={editorRef}
          className="editor-content"
          contentEditable
          suppressContentEditableWarning
          data-placeholder="Start writing your document here..."
          onInput={updateContent}
        />

        <footer className="editor-footer">
          <span>{words} words · {plainText.length} characters</span>
          <span>SyncDoc Editor</span>
        </footer>
      </main>
    </div>
  );
}

export default Editor;
