import { useNavigate } from "react-router-dom";
import "./home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      {/* HEADER */}
      <header className="header">
        <h2 className="logo">Built by Saif Ali</h2>

        <div className="nav-buttons">
          <button className="btn login" onClick={() => navigate("/auth")}>
            Login
          </button>
          <button
            className="btn signup"
            onClick={() => navigate("/auth", { state: { flip: true } })}
          >
            Sign In
          </button>
        </div>
      </header>

      {/* MAIN SECTION */}
      <main className="main">
        <div className="hero-box">
          <h1 className="hero-title">Welcome to FutureXcel Company</h1>
          <p className="hero-text">
            Building the next generation of digital experiences with innovation,
            creativity and power.
          </p>

          <div className="hero-actions">
            <button className="btn start" onClick={() => navigate("/auth")}>
              Login
            </button>
            <button
              className="btn learn"
              onClick={() => navigate("/auth", { state: { flip: true } })}
            >
              Sign In
            </button>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <h1>© 2025 My-App — All Rights Reserved.</h1>
      </footer>
    </div>
  );
}

export default Home;
