import "./Layout.css";

function Layout({ children }) {
  return (
    <main className="layout">
      <header className="layout-header">
        <h1 className="layout-title">
          <span className="layout-emoji" aria-hidden="true">🐱</span>
          춤추는 고양이
        </h1>
        <p className="layout-subtitle">버튼을 눌러 고양이와 함께 춤춰봐요!</p>
      </header>
      <section className="layout-content">{children}</section>
      <footer className="layout-footer">
        <small>Made with React + Vite · CSS keyframes</small>
      </footer>
    </main>
  );
}

export default Layout;
