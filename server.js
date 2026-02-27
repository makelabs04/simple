const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>MAKE Labs</title>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&display=swap" rel="stylesheet"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --brand: #00adee;
      --brand-dark: #0090c8;
      --brand-light: #e6f7fd;
      --text: #1a1a2e;
      --muted: #555;
      --white: #ffffff;
    }
    html { scroll-behavior: smooth; }
    body { font-family: 'Poppins', sans-serif; background: var(--white); color: var(--text); }

    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: var(--white);
      box-shadow: 0 2px 16px rgba(0,173,238,0.10);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 48px; height: 68px;
    }
    .nav-logo { font-size: 1.5rem; font-weight: 800; color: var(--brand); letter-spacing: -0.5px; }
    .nav-logo span { color: var(--text); }
    nav ul { list-style: none; display: flex; gap: 32px; }
    nav ul a { text-decoration: none; color: var(--text); font-weight: 600; font-size: 0.9rem; transition: color 0.2s; }
    nav ul a:hover { color: var(--brand); }

    .hero {
      margin-top: 68px;
      background: linear-gradient(135deg, var(--brand) 0%, #0090c8 60%, #005f8a 100%);
      color: var(--white); padding: 100px 48px 80px; text-align: center; position: relative; overflow: hidden;
    }
    .hero::before {
      content: ''; position: absolute; inset: 0;
      background-image: radial-gradient(circle at 20% 50%, rgba(255,255,255,0.07) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 40%);
      pointer-events: none;
    }
    .hero-tag {
      display: inline-block; background: rgba(255,255,255,0.15);
      border: 1px solid rgba(255,255,255,0.3); border-radius: 100px;
      padding: 6px 20px; font-size: 0.78rem; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 24px;
    }
    .hero h1 { font-size: clamp(2.4rem, 6vw, 4rem); font-weight: 800; line-height: 1.1; margin-bottom: 20px; }
    .hero h1 span { color: #b3ecff; }
    .hero p { max-width: 620px; margin: 0 auto 36px; font-size: 1.05rem; font-weight: 300; line-height: 1.75; opacity: 0.9; }
    .hero-btn {
      display: inline-block; background: var(--white); color: var(--brand);
      font-weight: 700; font-size: 0.9rem; padding: 14px 36px; border-radius: 100px;
      text-decoration: none; letter-spacing: 0.5px;
      box-shadow: 0 4px 24px rgba(0,0,0,0.15); transition: transform 0.2s, box-shadow 0.2s;
    }
    .hero-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,0,0,0.2); }

    section { padding: 80px 48px; max-width: 1100px; margin: 0 auto; }
    .section-label { font-size: 0.75rem; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: var(--brand); margin-bottom: 10px; }
    .section-title { font-size: clamp(1.8rem, 4vw, 2.6rem); font-weight: 800; color: var(--text); margin-bottom: 24px; line-height: 1.2; }
    .divider { width: 56px; height: 4px; background: var(--brand); border-radius: 2px; margin-bottom: 32px; }

    #about p { font-size: 1.05rem; line-height: 1.9; color: var(--muted); margin-bottom: 18px; }
    #about p:last-child { margin-bottom: 0; }

    .why-section { background: var(--brand-light); padding: 80px 0; }
    .why-inner { max-width: 1100px; margin: 0 auto; padding: 0 48px; }

    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 28px; margin-top: 8px; }
    .card {
      background: var(--white); border-radius: 16px; padding: 36px 32px;
      border-top: 4px solid var(--brand);
      box-shadow: 0 4px 20px rgba(0,173,238,0.08); transition: transform 0.25s, box-shadow 0.25s;
    }
    .card:hover { transform: translateY(-6px); box-shadow: 0 12px 36px rgba(0,173,238,0.16); }
    .card-icon {
      width: 52px; height: 52px; background: var(--brand-light); border-radius: 12px;
      display: flex; align-items: center; justify-content: center; margin-bottom: 20px; font-size: 1.5rem;
    }
    .card h3 { font-size: 1rem; font-weight: 700; color: var(--brand); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }
    .card p { font-size: 0.92rem; line-height: 1.8; color: var(--muted); }

    footer { background: var(--text); color: rgba(255,255,255,0.6); text-align: center; padding: 36px 24px; font-size: 0.88rem; }
    footer span { color: var(--brand); font-weight: 700; }

    @media (max-width: 640px) {
      nav { padding: 0 20px; } nav ul { gap: 16px; }
      .hero { padding: 70px 24px 60px; }
      section { padding: 60px 24px; }
      .why-inner { padding: 0 24px; }
    }
  </style>
</head>
<body>

  <nav>
    <div class="nav-logo">MAKE <span>Labs</span></div>
    <ul>
      <li><a href="#about">About</a></li>
      <li><a href="#why">Why Us</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>

  <div class="hero">
    <div class="hero-tag">Est. 2017 &bull; Krishnagiri &amp; Bangalore</div>
    <h1>Bringing Your Ideas<br/><span>To Life</span></h1>
    <p>MAKE Labs is a web design and product development company driven by passion and creativity — crafting innovative digital solutions that make your brand stand out.</p>
    <a href="#about" class="hero-btn">Discover More</a>
  </div>

  <section id="about">
    <div class="section-label">Who We Are</div>
    <h2 class="section-title">About MAKE Labs</h2>
    <div class="divider"></div>
    <p>MAKE Labs, a startup incorporated in 2017, is a web design and product development company based in Krishnagiri and Bangalore. We are driven by passion and creativity, aiming to bring your ideas to life through innovative solutions.</p>
    <p>We specialize in creating catchy logos, ecommerce websites, student projects, workshops, seminars, and eye-catching posters and flyers. Explore our portfolio to witness our creative prowess and discover why we are your best choice.</p>
    <p>Join us in transforming your vision into reality.</p>
  </section>

  <div class="why-section" id="why">
    <div class="why-inner">
      <div class="section-label">Our Strengths</div>
      <h2 class="section-title">Why Choose Us</h2>
      <div class="divider"></div>
      <div class="cards-grid">

        <div class="card">
          <div class="card-icon">&#127912;</div>
          <h3>Passion</h3>
          <p>Out of the interest for colors and designs came the formation of MAKE Labs. Passion is central to making decisions in the long-term interest of the customer and company, establishing sustainability and longevity for your brand.</p>
        </div>

        <div class="card">
          <div class="card-icon">&#128241;</div>
          <h3>Responsive Layout &amp; Clean Code</h3>
          <p>We create web pages that are easily navigable on screens of any size and device. Technically, this is called responsive web development — ensuring your site looks perfect everywhere, from mobile to desktop.</p>
        </div>

        <div class="card">
          <div class="card-icon">&#128161;</div>
          <h3>Innovative Projects</h3>
          <p>The one thing we love most at MAKE Labs is creativity. Our bright imagination and open visualization help us devise original ideas that work. Each design is a product of deep thought from a full team of creative thinkers.</p>
        </div>

        <div class="card">
          <div class="card-icon">&#129504;</div>
          <h3>Importance to Ideas</h3>
          <p>We keep your ideas in mind and combine them with ours to bring your thoughts to life. Specify your requirements and our skillful experts will provide you with a professional and customized solution.</p>
        </div>

        <div class="card">
          <div class="card-icon">&#129309;</div>
          <h3>Support</h3>
          <p>MAKE Labs provides great customer support. Clients and users can enquire or clarify their information at any time. We are always here when you need us, every step of the way.</p>
        </div>

      </div>
    </div>
  </div>

  <footer id="contact">
    <p>&copy; 2024 <span>MAKE Labs</span>. All rights reserved. &bull; Krishnagiri &amp; Bangalore</p>
    <p style="margin-top:8px;">Transforming your vision into reality.</p>
  </footer>

</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`MAKE Labs server running at http://localhost:${PORT}`);
});
