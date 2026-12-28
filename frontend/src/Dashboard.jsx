import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import Editor from "./Editor";

function Dashboard() {
  const [documents, setDocuments] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("syncdoc-documents")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [documentTitle, setDocumentTitle] = useState("");
  const [selectedDocument, setSelectedDocument] = useState(null);

  useEffect(() => {
    localStorage.setItem("syncdoc-documents", JSON.stringify(documents));
  }, [documents]);

  const createDocument = (event) => {
    event.preventDefault();

    if (!documentTitle.trim()) return;

    const newDocument = {
      id: Date.now(),
      title: documentTitle.trim(),
      content: "",
      date: new Date().toLocaleDateString(),
    };

    setDocuments((previous) => [newDocument, ...previous]);
    setDocumentTitle("");
    setShowForm(false);
    setSelectedDocument(newDocument);
  };

  const saveDocument = (updatedDocument) => {
    setDocuments((previous) =>
      previous.map((doc) =>
        doc.id === updatedDocument.id ? updatedDocument : doc
      )
    );

    setSelectedDocument(updatedDocument);
  };

  const deleteDocument = (id) => {
    setDocuments((previous) =>
      previous.filter((doc) => doc.id !== id)
    );
  };

  const filteredDocuments = documents.filter((document) =>
    document.title.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedDocument) {
    return (
      <Editor
        document={selectedDocument}
        onBack={() => setSelectedDocument(null)}
        onSave={saveDocument}
      />
    );
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">SyncDoc.</h2>

        <nav>
          <a className="active">⌂ Dashboard</a>
          <a>▤ My Documents</a>
          <a>♧ Shared with Me</a>
          <a>★ Starred</a>
          <a>⚙ Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <p>SyncDoc Workspace</p>
          <small>Collaborate. Create. Connect.</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <input
            type="search"
            placeholder="Search your documents..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className="profile">U</div>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Welcome to SyncDoc!</h1>
            <p>Manage your documents and collaborate with your team.</p>
          </div>

          <button
            className="create-btn"
            onClick={() => setShowForm(true)}
          >
            + Create Document
          </button>
        </section>

        {showForm && (
          <section className="create-form">
            <h2>Create a New Document</h2>

            <form onSubmit={createDocument}>
              <input
                type="text"
                placeholder="Enter document title"
                value={documentTitle}
                onChange={(event) => setDocumentTitle(event.target.value)}
                autoFocus
                required
              />

              <button type="submit" className="create-btn">
                Create
              </button>

              <button
                type="button"
                className="view-btn"
                onClick={() => {
                  setShowForm(false);
                  setDocumentTitle("");
                }}
              >
                Cancel
              </button>
            </form>
          </section>
        )}

        <section className="stats">
          <div className="stat-card">
            <span>Total Documents</span>
            <h2>{documents.length}</h2>
          </div>

          <div className="stat-card">
            <span>Shared Documents</span>
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <span>Starred Documents</span>
            <h2>0</h2>
          </div>
        </section>

        <section className="documents">
          <div className="section-heading">
            <div>
              <h2>Recent Documents</h2>
              <p>Your recently accessed files appear here.</p>
            </div>

            <button
              className="view-btn"
              onClick={() => setSearch("")}
            >
              View all
            </button>
          </div>

          {filteredDocuments.length > 0 ? (
            <div className="document-list">
              {filteredDocuments.map((document) => (
                <div className="document-item" key={document.id}>
                  <div className="document-icon">▤</div>

                  <div className="document-info">
                    <h3>
                      <button
                        className="document-open-btn"
                        onClick={() => setSelectedDocument(document)}
                      >
                        {document.title}
                      </button>
                    </h3>
                    <p>Created on {document.date}</p>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteDocument(document.id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="document-icon">▤</div>
              <h3>
                {search ? "No matching documents" : "No documents yet"}
              </h3>
              <p>
                {search
                  ? "Try searching with another title."
                  : "Create your first document and start collaborating."}
              </p>

              {!search && (
                <button
                  className="create-btn"
                  onClick={() => setShowForm(true)}
                >
                  + Create your first document
                </button>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
