import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image13 from '../assets/images/about.jpg';


function About() {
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

      <h2 className="text-center fw-bold mb-4 mt-2">About</h2>
<div class="container my-5">
  <div class="row align-items-center g-4">

   
    <div class="col-md-6"data-aos="flip-left">
      <img 
        src={image13}
        class="img-fluid rounded-4 shadow" 
        alt="Lamp Lights About"/>
    </div>

   
    <div class="col-md-6">
      <h1 class="fw-bold">About LumiGlow Lamp Lights</h1>
      <p class="text-muted">
        At <strong>LumiGlow Lamp Lights</strong>, we believe that lighting is more than just brightness –  
        it creates mood, comfort, and beauty in every space.
      </p>

      <p>
        Our lamps are carefully designed to blend modern style with warm illumination, 
        making your home, office, and living spaces feel cozy and elegant.
      </p>

      <p>
        We focus on quality materials, energy-efficient LED technology, and stylish designs 
        to deliver lighting solutions that last long and look beautiful.
      </p>

      <ul class="list-unstyled">
        <li>✔ Premium quality lamps</li>
        <li>✔ Energy-saving LED lights</li>
        <li>✔ Modern & traditional designs</li>
        <li>✔ Affordable pricing</li>
        <li>✔ Fast & safe delivery</li>
      </ul>

      <button class="btn btn-success">Explore Our Collection</button>
    </div>

  </div>
</div>
<div className="row g-3 justify-content-center">


<div className="col-6 col-md-4">
  <div className="card h-100 border-0 shadow-sm text-center p-4">
    <div className="fs-1 mb-2">💡</div>
    <h5 className="fw-bold">Table Lamps</h5>
    <p className="text-muted small">
      Stylish table lamps that provide warm, focused lighting for bedrooms,
      study tables, and cozy corners of your home.
    </p>
  </div>
</div>

<div className="col-6 col-md-4">
  <div className="card h-100 border-0 shadow-sm text-center p-4">
    <div className="fs-1 mb-2">🛋️</div>
    <h5 className="fw-bold">Floor Lamps</h5>
    <p className="text-muted small">
      Elegant standing lamps designed to brighten living rooms and add a
      modern decorative touch to your space.
    </p>
  </div>
</div>

<div className="col-6 col-md-4">
  <div className="card h-100 border-0 shadow-sm text-center p-4">
    <div className="fs-1 mb-2">🧱</div>
    <h5 className="fw-bold">Wall Lamps</h5>
    <p className="text-muted small">
      Space-saving wall-mounted lamps that create beautiful ambient lighting
      for hallways, bedrooms, and decor walls.
    </p>
  </div>
</div>

<div className="col-6 col-md-4">
  <div className="card h-100 border-0 shadow-sm text-center p-4">
    <div className="fs-1 mb-2">🏠</div>
    <h5 className="fw-bold">Ceiling Lamps</h5>
    <p className="text-muted small">
      Bright and stylish ceiling lamps that light up your entire room with
      elegant and modern designs.
    </p>
  </div>
</div>

<div className="col-6 col-md-4">
  <div className="card h-100 border-0 shadow-sm text-center p-4">
    <div className="fs-1 mb-2">📖</div>
    <h5 className="fw-bold">Study Lamps</h5>
    <p className="text-muted small">
      Focused desk lamps for reading and work, offering adjustable brightness
      for eye comfort and productivity.
    </p>
  </div>
</div>

<div className="col-6 col-md-4">
  <div className="card h-100 border-0 shadow-sm text-center p-4">
    <div className="fs-1 mb-2">🌙</div>
    <h5 className="fw-bold">Bedside Lamps</h5>
    <p className="text-muted small">
      Soft-glow bedside lamps that create a calm and relaxing mood for peaceful
      nights and cozy evenings.
    </p>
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

export default About;