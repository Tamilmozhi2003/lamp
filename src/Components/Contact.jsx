import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image14 from '../assets/images/img4.jpg';


function Home() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'brown' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
          LAMPIFY
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
              </li>
           <li className="nav-item mx-2">
                <Link to="/Products" className="nav-link text-black d-flex align-items-center">products</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
              </li>
              
              <li className="nav-item mx-2">
                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
              </li>
               
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
      <li className="nav-item mx-2 py-2">
          <a href="tel:+919488748528" className="btn btn-success">
            📞 Call Us: +91 9488748528
          </a>
        </li>
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <h2 className="mt-2">Contact</h2>
      <div className="mt-3 mb-3">
  < img src={image14} className="d-block w-100" alt="lamp"/>
         </div>

<div className="container my-5">
  <div className="row align-items-center g-4">

    {/* Left: Get in Touch */}
    <div className="col-12 col-md-6">
      <h2 className="fw-bold mb-3">Get in Touch 💬</h2>
      <p className="text-muted mb-3">
         Have questions about our lamps or need help choosing the right lighting?
        Our team is happy to assist you with product details, custom orders,
        and service support.
      </p>

      <ul className="list-unstyled">
        <li className="mb-2">📍 <strong>Address:</strong> Chennai, India</li>
        <li className="mb-2">📞 <strong>Phone:</strong> +91 76887 48528</li>
        <li className="mb-2">✉️ <strong>Email:</strong> lamplight@gmail.com</li>
        <li className="mb-2">⏰ <strong>Hours:</strong> Mon – Sat, 10 AM – 7 PM</li>
      </ul>

      <p className="small text-muted">
        Follow us on Instagram for new launches.
      </p>
    </div>

    {/* Right: Contact Form */}
    <div className="col-12 col-md-6">
      <div className="card border-0 shadow-sm p-4">
        <h5 className="fw-bold mb-3">Send Us a Message</h5>

        <form>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" placeholder="Enter your email" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4" placeholder="Write your message..." required></textarea>
          </div>

          <button type="submit" className="btn btn-dark w-100 rounded-pill">
            Submit Message
          </button>
        </form>
      </div>
    </div>

  </div>
</div>
<footer className="footer mt-5">
          <div className="footer-container">

            <div className="footer-col">
              <h4>About Us</h4>
              <p>Modern lamps crafted to light your home with comfort, style, and efficiency..</p>
              <p class="small mb-0">© 2026 LumiGlow Lamps. All rights reserved.</p>
            </div>

           
            <div className="footer-col">
              <h4>New lamps</h4>
              <ul>
                <li>Lumio</li>
                <li>Glowzy</li>
                <li>Lxon</li>
                <li>Glimmer</li>
                <li>BeamX</li>
            
              </ul>
            </div>
<div className="footer-col">
              <h4>services</h4>
              <ul>
                <li>Custom Lamp Design</li>
                <li>Bulb Replacement</li>
                <li>Repair & Maintenance</li>
                <li>Bulb Replacement</li>
                <li>Smart Lamp Setup</li>
            
              </ul>
            </div>
        

            <div className="footer-col">
               <h6 class="fw-bold">Connect</h6>
        <p class="small mb-1">📞 +91 94887 48528</p>
        <p class="small mb-1">✉️ support@aurahaus.com</p>
        <p class="small">📸 Follow us on Instagram</p>
            </div>

          </div>
        </footer>


      </>
  );
}

export default Home;