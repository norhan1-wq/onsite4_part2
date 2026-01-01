import React from "react";

function About() {
  return (
    <>
      <style>{`
        /* Page */
        .about-page {
          min-height: 100vh;
          background: radial-gradient(circle at top, #1a1a2e, #0f0c29);
          color: #e5e7eb;
          overflow: hidden;
        }

        /* Luxury Text Gradient */
        .text-gradient {
          background: linear-gradient(90deg, #facc15, #e879f9, #38bdf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Glass Card */
        .glass-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(14px);
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 30px 80px rgba(0,0,0,0.4);
        }

        .glass-card li {
          background: transparent;
          color: #e5e7eb;
          border: none;
          padding: 12px 10px;
        }

        /* Headings */
        h1, h3 {
          letter-spacing: 0.5px;
        }

        /* Animations */
        .fade-down {
          animation: fadeDown 1.1s cubic-bezier(.4,0,.2,1);
        }

        .fade-up {
          animation: fadeUp 1.1s cubic-bezier(.4,0,.2,1);
        }

        .slide-left {
          animation: slideLeft 1.1s cubic-bezier(.4,0,.2,1);
        }

        .slide-right {
          animation: slideRight 1.1s cubic-bezier(.4,0,.2,1);
        }

        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slideRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }

        /* Accent Divider */
        .lux-divider {
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #facc15, #e879f9);
          border-radius: 20px;
          margin: 20px auto;
        }
      `}</style>

      <div className="about-page">
        <div className="container py-5">
          
          {/* Title */}
          <div className="text-center mb-5 fade-down">
            <h1 className="fw-bold text-gradient display-5">
              About FakeStore
            </h1>
            <div className="lux-divider"></div>
            <p className="opacity-75 mt-3">
              A premium React e-commerce experience
            </p>
          </div>

          {/* Content */}
          <div className="row align-items-center">
            
            <div className="col-md-6 mb-4 slide-left">
              <h3 className="fw-semibold mb-3 text-gradient">
                Who We Are
              </h3>
              <p className="opacity-75">
                FakeStore is a luxury-inspired e-commerce demo built with
                React, focusing on performance, aesthetics, and clean
                architecture.
              </p>
              <p className="opacity-75">
                Designed to showcase modern UI patterns, smooth animations,
                and scalable React structure.
              </p>
            </div>

            <div className="col-md-6 slide-right">
              <h3 className="fw-semibold mb-3 text-gradient">
                Why Choose Us
              </h3>
              <ul className="list-group list-group-flush glass-card p-4">
                <li className="list-group-item">✨ Premium dark UI</li>
                <li className="list-group-item">⚡ Ultra fast performance</li>
                <li className="list-group-item">🎨 Elegant animations</li>
                <li className="list-group-item">🚀 Scalable architecture</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default About;
