import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/hom.jpg';
import image2 from '../assets/images/img2.jpg';
import image3 from '../assets/images/img3.jpg';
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
      
      

    
      <div className="text-dark">

      
        <section
          className="text-center text-white d-flex align-items-center justify-content-center"
          style={{
            backgroundImage: `url(${image1})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '90vh',
          }}
        >
          <div class="container">
    <div class="row">
      <div class="col-md-6">
        <h1 class="fw-bold">Warm & Elegant Lighting</h1>
        <p>Light up your home with premium designer lamps.</p>
        <Link to="/Products" class="btn btn-warning badge-btn">shop Now</Link>
        
      </div>
    </div>
  </div>
</section>
<section className="container my-5">
  <div className="row align-items-center">

    {/* Left Content */}
    <div className="col-md-6 order-2 order-md-1 text-center text-md-start">
      <h2 className="fw-bold">A Lamp Like a Dream ✨</h2>
      <p className="text-muted mt-3">
        Discover premium lamps and lighting solutions crafted to add warmth,
    elegance, and comfort to your home every day.</p>

      <ul className="list-unstyled mt-3">
    <li> 💡Warm & Eye-Comfort Lighting</li>
    <li> 💎Premium Quality Materials</li>
    <li> 🏡 Perfect for Every Room</li>
      </ul>

      
    </div>

    {/* Right Image */}
    <div className="col-md-6 order-1 order-md-2 text-center mb-4 mb-md-0">
      <img
        src={image2}
        alt="Cosmetics Model"
        className="img-fluid rounded-4 shadow"
        style={{ maxHeight: "420px", objectFit: "cover" }}
      />
    </div>

  </div>
</section>
<div class="container py-5">
  <div class="row g-3 justify-content-center">

<div class="col-md-2 col-6">
  <div class="card text-center p-3 h-100">
    <div class="icon-box ">
      🔌
      <h5 class="mt-2">Easy Plug & Use</h5>
      <p>Quick setup anywhere</p>
    </div>
  </div>
</div>



    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100 bg-success text-white">
       <div class="icon-box">
        ⭐
        <h5 class="mt-2">Premium Quality</h5>
        <p>Long lasting materials</p>
      </div>
    </div>
    </div>

    
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
        <div class="icon-box">
     👁️
        <h5 class="mt-2">Eye-Comfort Lighting</h5>
        <p>Soft glare-free light.</p>
      </div>
    </div>
    </div>

    
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
        <div class="icon-box">
        🌙
        <h5 class="mt-2">Warm Lighting</h5>
        <p>Relaxing ambience</p>
      </div>
      </div>
    </div>


    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
        <div class="icon-box">
        💡
        <h5 class="mt-2">Elegant Design</h5>
        <p>Modern & vintage styles</p>
      </div>
    </div>
    </div>

  </div>
</div>


<h3 class="text-center mb-3">Discover the Lamp Atmosphere</h3>
  <img src={image3} className="img-fluid rounded-4 mb-5 d-block w-100"></img>


  <div class="container py-5">
  <div class="row g-3 justify-content-center">

  
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
        <i class="bi bi-lightbulb fs-3"></i>
        <p>Warm Light</p>
      </div>
    </div>

    
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100 ">
        <i class="bi bi-plug fs-3"></i>
        <p>Low Power</p>
      </div>
    </div>

    
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
        <i class="bi bi-palette fs-3"></i>
        <p>Modern Design</p>
      </div>
    </div>

    
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
         <i class="bi bi-shield-check fs-3"></i>
        <p>Safe Use</p>
      </div>
    </div>


    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
       <i class="bi bi-truck fs-3"></i>
        <p>Free Delivery</p>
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

      </div>
    </>
  );
}

export default Home;