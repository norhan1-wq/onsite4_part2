import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to FakeStore</h1>
      <p style={styles.subtitle}>Discover amazing products!</p>

      <Link to="/products" style={styles.button} className="animated-btn">
        Go to Products
      </Link>

      {/* Inline CSS Animation */}
      <style>{`
        .animated-btn {
          transition: all 0.3s ease;
        }

        .animated-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 0 20px #6366f1, 0 0 30px #38bdf8;
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at top, #1a1a2e, #0f0c29)",
    color: "#fff",
    fontFamily: "Segoe UI, sans-serif",
    textAlign: "center",
    padding: "20px",
  },
  title: {
    fontSize: "48px",
    marginBottom: "20px",
    background: "linear-gradient(90deg,#facc15,#e879f9,#38bdf8)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    fontSize: "20px",
    marginBottom: "40px",
    color: "#d1d5db",
  },
  button: {
    padding: "12px 30px",
    borderRadius: "8px",
    background: "#6366f1",
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default Home;
