const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Node.js Working</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Syne:wght@700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          min-height: 100vh;
          background: #0d1117;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Share Tech Mono', monospace;
          overflow: hidden;
        }

        /* Animated grid background */
        body::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(rgba(67,233,123,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(67,233,123,0.05) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: gridMove 20s linear infinite;
          pointer-events: none;
        }

        @keyframes gridMove {
          0%   { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }

        .card {
          position: relative;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(67,233,123,0.25);
          border-radius: 16px;
          padding: 56px 64px;
          text-align: center;
          max-width: 520px;
          width: 90vw;
          box-shadow:
            0 0 60px rgba(67,233,123,0.08),
            inset 0 0 40px rgba(67,233,123,0.03);
          animation: fadeUp 0.8s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Glowing corner accents */
        .card::before, .card::after {
          content: '';
          position: absolute;
          width: 24px; height: 24px;
          border-color: #43e97b;
          border-style: solid;
        }
        .card::before { top: -1px; left: -1px; border-width: 2px 0 0 2px; border-radius: 16px 0 0 0; }
        .card::after  { bottom: -1px; right: -1px; border-width: 0 2px 2px 0; border-radius: 0 0 16px 0; }

        .logo-wrap {
          margin-bottom: 28px;
          animation: fadeUp 0.8s 0.2s ease both;
          opacity: 0;
        }

        .logo-wrap img {
          width: 100px;
          height: 100px;
          object-fit: contain;
          filter: drop-shadow(0 0 20px rgba(67,233,123,0.4));
          transition: transform 0.3s ease;
        }

        .logo-wrap img:hover {
          transform: scale(1.08) rotate(-3deg);
        }

        .badge {
          display: inline-block;
          font-size: 11px;
          letter-spacing: 3px;
          color: #43e97b;
          text-transform: uppercase;
          border: 1px solid rgba(67,233,123,0.3);
          border-radius: 4px;
          padding: 4px 12px;
          margin-bottom: 20px;
          animation: fadeUp 0.8s 0.35s ease both;
          opacity: 0;
        }

        h1 {
          font-family: 'Syne', sans-serif;
          font-size: 2.6rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.1;
          letter-spacing: -1px;
          margin-bottom: 16px;
          animation: fadeUp 0.8s 0.45s ease both;
          opacity: 0;
        }

        h1 span {
          color: #43e97b;
          text-shadow: 0 0 20px rgba(67,233,123,0.5);
        }

        .status {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: rgba(255,255,255,0.45);
          font-size: 13px;
          margin-top: 28px;
          animation: fadeUp 0.8s 0.6s ease both;
          opacity: 0;
        }

        .dot {
          width: 8px; height: 8px;
          background: #43e97b;
          border-radius: 50%;
          box-shadow: 0 0 8px #43e97b;
          animation: pulse 1.5s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.7); }
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="logo-wrap">
          <img
            src="https://nodejs.org/static/images/logo.svg"
            alt="Node.js Logo"
          />
        </div>
        <div class="badge">&#9679; Runtime Environment</div>
        <h1>Node.js <span>Working</span></h1>
        <div class="status">
          <div class="dot"></div>
          Server running on port ${PORT}
        </div>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});