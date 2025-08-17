// App.js
import React from 'react';
import './index.css'; // Make sure this CSS file exists and is imported
import { FaLaptopCode, FaMobileAlt, FaRocket, FaExpandAlt } from 'react-icons/fa'; // Importing icons

function App() {
  return (
    <div className="App">
      {/* Background Animation - Using a simple CSS animation */}
      <div className="background-animation"></div>

      <header className="header">
        <h1>PixelBloom</h1>
        <nav className="navbar">
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>
      <main className="main">
        <section id="about" className="about">
          <h2>About Us</h2>
          <p>We are a passionate team of developers and designers dedicated to creating modern, user-friendly websites. Our mission is to transform ideas into captivating digital experiences.</p>
          <img src="https://via.placeholder.com/600x400?text=About+Us+Image" alt="About Us" className="about-image"/> {/* Adding an image */}
        </section>
        <section id="features" className="features">
          <h2>Our Features</h2>
          <div className="feature-grid">
            <div className="feature">
              <FaRocket className="feature-icon" /> {/* Adding an icon */}
              <h3>Fast Performance</h3>
              <p>Optimized for speed and performance, ensuring a smooth user experience.</p>
            </div>
            <div className="feature">
              <FaMobileAlt className="feature-icon" />
              <h3>Responsive Design</h3>
              <p>Looks great on all devices, from desktops to smartphones.</p>
            </div>
            <div className="feature">
              <FaLaptopCode className="feature-icon" />
              <h3>Intuitive Interface</h3>
              <p>User-friendly design for effortless navigation and engagement.</p>
            </div>
            <div className="feature">
              <FaExpandAlt className="feature-icon" />
              <h3>Scalable Solutions</h3>
              <p>Our websites grow with your business, adapting to future needs.</p>
            </div>
          </div>
        </section>
        <section id="contact" className="contact">
          <h2>Contact Us</h2>
          <p>Ready to bring your ideas to life? Reach out to us!</p>
          <a href="mailto:contact@example.com" className="btn">Email Us</a>
        </section>
      </main>
      <footer className="footer">
        <p>&copy; 2024 PixelBloom. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
