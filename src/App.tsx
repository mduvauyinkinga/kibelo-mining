import './App.css';

function App() {
  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-brand">KIBELO MINING</div>
        <ul className="navbar-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#fleet">Equipment</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Header / Hero Section */}
      <header id="home" className="header">
        {/* Floating particles */}
        <div className="particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
        
        <h1>Kibelo Mining (Pty) Ltd</h1>
        <p className="tagline">TLB and Plant Machinery Specialists</p>
        
        <div className="header-cta">
          <a href="#services" className="cta-button">Our Services</a>
          <a href="#contact" className="cta-button secondary">Get Quote</a>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="hero fade-in">
        <h2>Welcome to the Future of Mining</h2>
        <div className="hero-content">
          <p className="paragraph">
            We provide reliable TLB services and plant machinery solutions across South Africa. 
            With cutting-edge equipment and a commitment to excellence, we deliver results that 
            set new industry standards.
          </p>
          <p className="paragraph">
            Our mission is to deliver sustainable mining practices with modern equipment and 
            professional expertise. We combine traditional reliability with futuristic innovation 
            to build the infrastructure of tomorrow.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats fade-in">
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">15+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">500+</span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">50+</span>
            <span className="stat-label">Heavy Machines</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Client Satisfaction</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services fade-in">
        <h3>Our Services</h3>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🚜</div>
            <h4>TLB Hire & Operations</h4>
            <p>Professional TLB (Tractor-Loader-Backhoe) hire services with experienced operators for all your construction and mining needs.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">⚙️</div>
            <h4>Plant Machinery Supply</h4>
            <p>Supply of high-quality plant machinery and equipment from leading manufacturers for efficient project execution.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🏗️</div>
            <h4>Mining Infrastructure</h4>
            <p>Comprehensive mining infrastructure development services including road construction, earthworks, and site preparation.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔧</div>
            <h4>Maintenance & Support</h4>
            <p>24/7 maintenance and technical support services to ensure your equipment operates at peak performance.</p>
          </div>
        </div>
      </section>

      {/* Fleet / Equipment Section */}
      <section id="fleet" className="fleet fade-in">
        <h3>Our Equipment Fleet</h3>
        <div className="fleet-grid">
          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">🚜</span>
            </div>
            <div className="fleet-info">
              <h4>TLB Machines</h4>
              <p>Versatile Tractor-Loader-Backhoe units for excavation, loading, and earthmoving operations.</p>
            </div>
          </div>
          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">🚛</span>
            </div>
            <div className="fleet-info">
              <h4>Articulated Dump Trucks</h4>
              <p>High-capacity haul trucks for efficient material transport across mining sites.</p>
            </div>
          </div>
          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">🏗️</span>
            </div>
            <div className="fleet-info">
              <h4>Excavators</h4>
              <p>Heavy-duty excavators ranging from mini to large-scale for precision earthmoving.</p>
            </div>
          </div>
          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">�.loader</span>
            </div>
            <div className="fleet-info">
              <h4>Wheel Loaders</h4>
              <p>Efficient wheel loaders for material handling and loading operations.</p>
            </div>
          </div>
          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">🚧</span>
            </div>
            <div className="fleet-info">
              <h4>Bull Dozers</h4>
              <p>Powerful bulldozers for grading, clearing, and pushing large quantities of material.</p>
            </div>
          </div>
          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">⚒️</span>
            </div>
            <div className="fleet-info">
              <h4>Graders</h4>
              <p>Precision road graders for creating smooth, level surfaces and road construction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact fade-in">
        <h3>Contact Us</h3>
        <div className="contact-container">
          <div className="contact-card">
            <div className="contact-icon">✉️</div>
            <h4>Email</h4>
            <p><a href="mailto:info@kibelomining.co.za">info@kibelomining.co.za</a></p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <h4>Phone</h4>
            <p><a href="tel:+27123456789">+27 12 345 6789</a></p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h4>Location</h4>
            <p>Emalahleni, Mpumalanga<br/>South Africa</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 <span className="footer-brand">Kibelo Mining (Pty) Ltd</span>. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

