import './App.css'

function App() {
  return (
    <div className="app">
      {/* Hero Section with Book a Call CTA */}
      <section className="hero-section">
        <button className="cta-button-top">
          📞 Book a Call Now!
        </button>
        
        {/* <svg className="squiggly-arrow" viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
          <path d="M 50 220 Q 120 180, 180 200 T 300 180 T 420 80" stroke="#FF1493" strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M 420 80 L 405 90 M 420 80 L 410 70" stroke="#FF1493" strokeWidth="5" fill="none" strokeLinecap="round"/>
        </svg> */}
        
        <div className="hero-content">
          <h1 className="brand-name">Hook Street Media</h1>
          {/* <p className="tagline">Amplifying Sorority Voices Through Creative Content</p> */}
          <p className="main-pitch">Turn college girls into your marketing <span className="army-text">army.</span></p>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="video-showcase">
        <h2 className="section-title">Our Work</h2>
        <p className="section-subtitle">Case Studies & Success Stories</p>
        
        <div className="video-grid">
          <div className="video-card">
            <div className="video-placeholder">
              <span className="play-icon">▶</span>
            </div>
            <h3>Recruitment Video</h3>
            <p>Alpha Chi Omega - 500K+ views</p>
          </div>
          
          <div className="video-card">
            <div className="video-placeholder">
              <span className="play-icon">▶</span>
            </div>
            <h3>Brand Partnership</h3>
            <p>Kappa Kappa Gamma x Lululemon</p>
          </div>
          
          <div className="video-card">
            <div className="video-placeholder">
              <span className="play-icon">▶</span>
            </div>
            <h3>Philanthropy Campaign</h3>
            <p>Delta Delta Delta - $50K raised</p>
          </div>
          
          <div className="video-card">
            <div className="video-placeholder">
              <span className="play-icon">▶</span>
            </div>
            <h3>Event Coverage</h3>
            <p>Pi Beta Phi Spring Formal</p>
          </div>
          
          <div className="video-card">
            <div className="video-placeholder">
              <span className="play-icon">▶</span>
            </div>
            <h3>Social Media Series</h3>
            <p>Gamma Phi Beta - 10M impressions</p>
          </div>
          
          <div className="video-card">
            <div className="video-placeholder">
              <span className="play-icon">▶</span>
            </div>
            <h3>Brand Awareness</h3>
            <p>Chi Omega National Campaign</p>
          </div>
        </div>
      </section>

      {/* Sororities Section */}
      <section className="sororities-section">
        <h2 className="section-title">Sororities We Work With</h2>
        <p className="section-subtitle">Building partnerships across the Greek community</p>
        
        <div className="sororities-grid">
          <div className="sorority-badge">Alpha Chi Omega</div>
          <div className="sorority-badge">Kappa Kappa Gamma</div>
          <div className="sorority-badge">Delta Delta Delta</div>
          <div className="sorority-badge">Pi Beta Phi</div>
          <div className="sorority-badge">Gamma Phi Beta</div>
          <div className="sorority-badge">Chi Omega</div>
          <div className="sorority-badge">Alpha Delta Pi</div>
          <div className="sorority-badge">Zeta Tau Alpha</div>
          <div className="sorority-badge">Alpha Phi</div>
          <div className="sorority-badge">Kappa Delta</div>
          <div className="sorority-badge">Delta Gamma</div>
          <div className="sorority-badge">Alpha Gamma Delta</div>
        </div>
      </section>

      {/* Packages Section */}
      {/* <section className="packages-section">
        <h2 className="section-title">Our Packages</h2>
        <p className="section-subtitle">Choose the perfect plan for your brand</p>
        
        <div className="packages-grid">
          <div className="package-card starter">
            <div className="package-icon">✨</div>
            <h3>Starter Package</h3>
            <ul className="package-features">
              <li>2 Video Projects</li>
              <li>Social Media Assets</li>
              <li>Basic Editing</li>
              <li>1 Revision Round</li>
              <li>2-Week Delivery</li>
            </ul>
            <button className="package-button">Get Started</button>
          </div>
          
          <div className="package-card growth featured">
            <div className="featured-badge">MOST POPULAR</div>
            <div className="package-icon">💎</div>
            <h3>Growth Package</h3>
            <ul className="package-features">
              <li>5 Video Projects</li>
              <li>Complete Social Suite</li>
              <li>Advanced Editing & Effects</li>
              <li>3 Revision Rounds</li>
              <li>Priority Delivery</li>
              <li>Monthly Strategy Call</li>
            </ul>
            <button className="package-button">Get Started</button>
          </div>
          
          <div className="package-card premium">
            <div className="package-icon">👑</div>
            <h3>Premium Package</h3>
            <ul className="package-features">
              <li>Unlimited Videos</li>
              <li>Full Campaign Management</li>
              <li>Cinematic Production</li>
              <li>Unlimited Revisions</li>
              <li>Same-Day Turnaround</li>
              <li>Dedicated Account Manager</li>
              <li>Quarterly Performance Reports</li>
            </ul>
            <button className="package-button">Get Started</button>
          </div>
        </div>
      </section> */}

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2 className="section-title">What Brands Are Saying</h2>
        <p className="section-subtitle">Trusted by leading brands in the sorority space</p>
        
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "Hope Street Media completely transformed our recruitment campaign! Their videos 
              went viral and we saw a 300% increase in engagement. Absolutely incredible work!"
            </p>
            <div className="testimonial-author">
              <strong>Sarah Johnson</strong>
              <span>Marketing Director, Lululemon Greek Life</span>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "Working with Hope Street Media was a game-changer. They understand sorority 
              culture and created content that resonated perfectly with our audience."
            </p>
            <div className="testimonial-author">
              <strong>Emily Chen</strong>
              <span>Brand Manager, Tarte Cosmetics</span>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "The ROI on our Hope Street Media campaign exceeded all expectations. They're 
              creative, professional, and delivered stunning content on time and on budget."
            </p>
            <div className="testimonial-author">
              <strong>Madison Roberts</strong>
              <span>CMO, PINK by Victoria's Secret</span>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "Best decision we made was partnering with Hope Street Media. Their content 
              helped us reach thousands of sorority women and drive real sales."
            </p>
            <div className="testimonial-author">
              <strong>Olivia Martinez</strong>
              <span>Social Media Lead, Sephora College</span>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "Hope Street Media brings an authentic voice to sorority marketing. Their team 
              is responsive, talented, and a joy to work with. Highly recommend!"
            </p>
            <div className="testimonial-author">
              <strong>Jessica Taylor</strong>
              <span>Partnerships Manager, Amazon Campus</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <h3>Hook Street Media</h3>
          <p>Connecting brands with sorority communities nationwide</p>
          <button className="cta-button secondary">📞 Book Your Strategy Call</button>
          <div className="footer-links">
            <a href="#work">Our Work</a>
            <a href="#sororities">Sororities</a>
            <a href="#packages">Packages</a>
            <a href="#testimonials">Testimonials</a>
          </div>
          <p className="copyright">© 2025 Hope Street Media. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
