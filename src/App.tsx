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
          <li><a href="#quote">Get Quote</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Header */}
      <header id="home" className="header">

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
          <a href="#quote" className="cta-button secondary">Get Quote</a>
        </div>

      </header>


      {/* About */}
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


      {/* Stats */}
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


      {/* Quote Section */}
      <section id="quote" className="quote fade-in">

        <h3>Request a Quote</h3>

        <form className="quote-form">

          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" required />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" placeholder="Enter your phone number" required />
          </div>

          <div className="form-group">
            <label>Service Type</label>
            <select required>
              <option value="">Select a service</option>
              <option>TLB Hire</option>
              <option>Plant Machinery Supply</option>
              <option>Mining Infrastructure</option>
              <option>Equipment Maintenance</option>
            </select>
          </div>

          <div className="form-group">
            <label>Project Description</label>
            <textarea placeholder="Describe your project in detail..." required></textarea>
          </div>

          <button type="submit" className="cta-button">
            Request Quote
          </button>

        </form>

      </section>


      {/* Services */}
      <section id="services" className="services fade-in">

        <h3>Our Services</h3>

        <div className="services-grid">

          <div className="service-card">
            <div className="service-icon">🚜</div>
            <h4>TLB Hire & Operations</h4>
            <p>Professional TLB hire services with experienced operators.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">⚙️</div>
            <h4>Plant Machinery Supply</h4>
            <p>High-quality machinery from trusted manufacturers.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🏗️</div>
            <h4>Mining Infrastructure</h4>
            <p>Road construction, earthworks, and mining preparation.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🔧</div>
            <h4>Maintenance & Support</h4>
            <p>24/7 maintenance support to keep your equipment running.</p>
          </div>

        </div>

      </section>


      {/* Equipment */}
      <section id="fleet" className="fleet fade-in">

        <h3>Our Equipment Fleet</h3>

        <div className="fleet-grid">

          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">🚜</span>
            </div>
            <div className="fleet-info">
              <h4>TLB Machines</h4>
              <p>Excavation and earthmoving operations.</p>
            </div>
          </div>

          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">🚛</span>
            </div>
            <div className="fleet-info">
              <h4>Dump Trucks</h4>
              <p>High capacity material transport trucks.</p>
            </div>
          </div>

          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">🏗️</span>
            </div>
            <div className="fleet-info">
              <h4>Excavators</h4>
              <p>Precision earthmoving equipment.</p>
            </div>
          </div>

          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">🚜</span>
            </div>
            <div className="fleet-info">
              <h4>Wheel Loaders</h4>
              <p>Efficient material handling machines.</p>
            </div>
          </div>

          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">🚧</span>
            </div>
            <div className="fleet-info">
              <h4>Bulldozers</h4>
              <p>Grading and pushing heavy materials.</p>
            </div>
          </div>

          <div className="fleet-card">
            <div className="fleet-image">
              <span className="fleet-icon">⚒️</span>
            </div>
            <div className="fleet-info">
              <h4>Graders</h4>
              <p>Road leveling and surface preparation.</p>
            </div>
          </div>

        </div>

      </section>


      {/* Contact */}
      <section id="contact" className="contact fade-in">

        <h3>Contact Us</h3>

        <div className="contact-info">
          <p>We'd love to hear from you. Reach out for inquiries, quotes, or support.</p>
          <div className="contact-container">
            <div className="contact-card">
              <div className="contact-icon">✉️</div>
              <h5>Email</h5>
              <p>
                <a href="mailto:info@kibelomining.co.za">
                  info@kibelomining.co.za
                </a>
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h5>Phone</h5>
              <p>
                <a href="tel:+27123456789">
                  +27 12 345 6789
                </a>
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h5>Location</h5>
              <p>
                Emalahleni, Mpumalanga <br />
                South Africa
              </p>
            </div>
          </div>
        </div>

 


      </section>


      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 <span className="footer-brand">Kibelo Mining (Pty) Ltd</span>.
          All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;