import './App.css'

function App() {
  return (
    <div className="app-wrapper">
      <div className="top-bar">
        <header className="header">
          <div className="logo-icon">✦</div>
          <h1>AI Web Generator</h1>
        </header>

        <nav className="navigation">
          <ul>
            <li><a href="#home">Trang chủ</a></li>
            <li><a href="#features">Tính năng</a></li>
            <li><a href="#contact">Liên hệ</a></li>
          </ul>
        </nav>
      </div>

      <main className="main-content">
        <section className="hero-section" id="home">
          <div className="hero-glow"></div>
          <h2>Tạo website bằng <span>AI</span></h2>
          <p>Nhập mô tả để AI tạo website cho bạn chỉ trong chớp mắt.</p>

          <div className="input-group">
            <input type="text" placeholder="Nhập prompt của bạn vào đây..." />
            <button className="generate-btn">
              Generate
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </button>
          </div>
        </section>

        <section className="features-section" id="features">
          <h3>Tính năng nổi bật</h3>
          <ul className="features-grid">
            <li className="feature-card">
              <div className="feature-icon">⚡</div>
              <h4>Tạo web tự động</h4>
              <p>Mã nguồn được sinh ra hoàn toàn bởi AI chính xác, không cần viết code thủ công.</p>
            </li>
            <li className="feature-card">
              <div className="feature-icon">✨</div>
              <h4>Giao diện đẹp</h4>
              <p>Thiết kế tinh tế, hỗ trợ Dark Mode và Glassmorphism mang lại cảm giác cao cấp.</p>
            </li>
            <li className="feature-card">
              <div className="feature-icon">🎯</div>
              <h4>Dễ sử dụng</h4>
              <p>Chỉ cần nhập mô tả yêu cầu dưới dạng văn bản (prompt), hệ thống sẽ làm phần còn lại.</p>
            </li>
          </ul>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-content">
          <p>© 2026 AI Web Generator - Nền tảng thiết kế tự động.</p>
        </div>
      </footer>
    </div>
  )
}

export default App