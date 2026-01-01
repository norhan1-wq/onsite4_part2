import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <style>{`
        .notfound-page {
          min-height: 100vh;
          background: radial-gradient(circle at top, #1a1a2e, #0f0c29);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #e5e7eb;
          text-align: center;
          padding: 20px;
        }

        .notfound-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(16px);
          border-radius: 22px;
          padding: 50px 35px;
          max-width: 420px;
          width: 100%;
          box-shadow: 0 30px 80px rgba(0,0,0,0.45);
          border: 1px solid rgba(255,255,255,0.12);
          animation: fadeUp 1.1s cubic-bezier(.4,0,.2,1);
        }

        .notfound-title {
          font-size: 90px;
          font-weight: 900;
          line-height: 1;
          background: linear-gradient(90deg, #facc15, #e879f9, #38bdf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 10px;
        }

        .notfound-subtitle {
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .notfound-text {
          font-size: 14px;
          color: #9ca3af;
          margin-bottom: 30px;
        }

        .home-btn {
          display: inline-block;
          padding: 12px 26px;
          border-radius: 14px;
          background: linear-gradient(135deg, #facc15, #e879f9);
          color: #111827;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.35s ease;
        }

        .home-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(250,204,21,0.4);
          color: #111827;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="notfound-page">
        <div className="notfound-card">
          <div className="notfound-title">404</div>
          <div className="notfound-subtitle">Page Not Found</div>
          <p className="notfound-text">
            The page you’re looking for doesn’t exist or has been moved.
          </p>

          <Link to="/" className="home-btn">
            Back to Home
          </Link>
        </div>
      </div>
    </>
  );
}
