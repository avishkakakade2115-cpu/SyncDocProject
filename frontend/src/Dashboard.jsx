import React from "react";
import "./Dashboard.css";

function Dashboard() {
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
          <input type="search" placeholder="Search your documents..." />
          <div className="profile">U</div>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Welcome to SyncDoc!</h1>
            <p>Manage your documents and collaborate with your team.</p>
          </div>
          <button className="create-btn">+ Create Document</button>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total Documents</span>
            <h2>0</h2>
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
            <button className="view-btn">View all</button>
          </div>

          <div className="empty-state">
            <div className="document-icon">▤</div>
            <h3>No documents yet</h3>
            <p>Create your first document and start collaborating.</p>
            <button className="create-btn">+ Create your first document</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
