import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import icon from '../assets/images/icon.jpg';
import image4 from '../assets/images/p1.jpg';
import image5 from '../assets/images/p2.jpg';
import image6 from '../assets/images/p3.jpg';
import image7 from '../assets/images/p4.jpg';
import image8 from '../assets/images/p5.jpg';
import image9 from '../assets/images/p6.jpg';
import image10 from '../assets/images/p7.jpg';
import image11 from '../assets/images/p8.jpg';
import image12 from '../assets/images/p9.jpg';
import image16 from '../assets/images/insta1.jpg';
import image17 from '../assets/images/insta2.jpg';
import image18 from '../assets/images/insta3.jpg';
import image19 from '../assets/images/insta4.jpg';




function Product() {

    useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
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
      <div class="container my-5">
  <h2 class="text-center mb-4">Our Lamps Collection</h2>

  <div class="row g-4">

  
    <div class="col-md-4 col-6 mb-4 mt-3" data-aos="slide-right">
      <div class="card position-relative h-100">
        <img src={image4}
             class="img-fluid rounded-circle mb-3" alt="Table Lamp"/>
        <h5>Modern Table Lamp</h5>
        <p class="text-muted">Soft warm LED light</p>
        <button class="btn btn-success btn-sm">Buy Now</button>
      </div>
    </div>

    <div class="col-md-4 col-6 mb-4 mt-3" data-aos="slide-right">
      <div class="card position-relative h-100">
        <img src={image5}
             class="img-fluid rounded-circle mb-3" alt="Floor Lamp"/>
        <h5>Elegant Floor Lamp</h5>
        <p class="text-muted">Perfect for living room</p>
        <button class="btn btn-success btn-sm">Buy Now</button>
      </div>
    </div>
    <div class="col-md-4 col-6 mb-4 mt-3" data-aos="slide-right">
      <div class="card position-relative h-100">
        <img src={image6}
             class="img-fluid rounded-circle mb-3" alt="Bedside Lamp"/>
        <h5>Bedside Night Lamp</h5>
        <p class="text-muted">Calm night lighting</p>
        <button class="btn btn-success btn-sm">Buy Now</button>
      </div>
    </div>
    <div class="col-md-4 col-6 mb-4 mt-3" data-aos="slide-right">
      <div class="card position-relative h-100">
        <img src={image7}
             class="img-fluid rounded-circle mb-3" alt="Wall Lamp"/>
        <h5>Decorative Wall Lamp</h5>
        <p class="text-muted">Modern wall design</p>
        <button class="btn btn-success btn-sm">Buy Now</button>
      </div>
    </div>

    
    <div class="col-md-4 col-6 mb-4 mt-3" data-aos="slide-right">
      <div class="card position-relative h-100">
        <img src={image8}
             class="img-fluid rounded-circle mb-3" alt="Study Lamp"/>
        <h5>Study Table Lamp</h5>
        <p class="text-muted">Bright focus light</p>
        <button class="btn btn-success btn-sm">Buy Now</button>
      </div>
    </div>


    <div class="col-md-4 col-6 mb-4 mt-3" data-aos="slide-right">
      <div class="card position-relative h-100">
        <img src={image9}
             class="img-fluid rounded-circle mb-3" alt="Wooden Lamp"/>
        <h5>Wooden Base Lamp</h5>
        <p class="text-muted">Natural wooden finish</p>
        <button class="btn btn-success btn-sm">Buy Now</button>
      </div>
    </div>

    
    <div class="col-md-4 col-6 mb-4 mt-3" data-aos="slide-right">
      <div class="card position-relative h-100">
        <img src={image10}
             class="img-fluid rounded-circle mb-3" alt="Office Lamp"/>
        <h5>Office Desk Lamp</h5>
        <p class="text-muted">Adjustable brightness</p>
        <button class="btn btn-success btn-sm">Buy Now</button>
      </div>
    </div>

    
    <div class="col-md-4 col-6 mb-4 mt-3" data-aos="slide-right">
      <div class="card position-relative h-100">
        <img src={image11}
             class="img-fluid rounded-circle mb-3" alt="Kids Lamp"/>
        <h5>Kids Night Lamp</h5>
        <p class="text-muted">Soft & safe light</p>
        <button class="btn btn-success btn-sm">Buy Now</button>
      </div>
    </div>

    
    <div class="col-md-4 col-6 mb-4 mt-3" data-aos="slide-right">
      <div class="card position-relative h-100">
        <img src={image12}
             class="img-fluid rounded-circle mb-3" alt="Outdoor Lamp"/>
        <h5>Outdoor Garden Lamp</h5>
        <p class="text-muted">Weather resistant</p>
        <button class="btn btn-success btn-sm">Buy Now</button>
      </div>
    </div>
</div>
</div>

 <h2 class="text-center mb-4">Our Lamps services</h2>
<div className="row g-3 justify-content-center">

  <div className="col-6 col-md-2">
    <div className="card h-100 border-0 shadow-sm text-center p-4">
      <div className="fs-1 mb-2">🏠</div>
      <h5 className="fw-bold">Home Consultation</h5>
      <p className="text-muted small">
        Expert lighting advice to choose the perfect lamps for your rooms.
      </p>
    </div>
  </div>

  <div className="col-6 col-md-2">
    <div className="card h-100 border-0 shadow-sm text-center p-4">
      <div className="fs-1 mb-2">🎨</div>
      <h5 className="fw-bold">Custom Design</h5>
      <p className="text-muted small">
        Personalized lamp designs that match your interior style.
      </p>
    </div>
  </div>

  <div className="col-6 col-md-2">
    <div className="card h-100 border-0 shadow-sm text-center p-4">
      <div className="fs-1 mb-2">🔧</div>
      <h5 className="fw-bold">Installation</h5>
      <p className="text-muted small">
        Safe and quick lamp installation at your home or office.
      </p>
    </div>
  </div>

  <div className="col-6 col-md-2">
    <div className="card h-100 border-0 shadow-sm text-center p-4">
      <div className="fs-1 mb-2">🛠️</div>
      <h5 className="fw-bold">Repair Service</h5>
      <p className="text-muted small">
        Fast repair and maintenance for damaged or old lamps.
      </p>
    </div>
  </div>

  <div className="col-6 col-md-2">
    <div className="card h-100 border-0 shadow-sm text-center p-4">
      <div className="fs-1 mb-2">💡</div>
      <h5 className="fw-bold">LED Upgrade</h5>
      <p className="text-muted small">
        Upgrade your lamps to energy-saving LED lighting.
      </p>
    </div>
  </div>

  <div className="col-6 col-md-2">
    <div className="card h-100 border-0 shadow-sm text-center p-4">
      <div className="fs-1 mb-2">📦</div>
      <h5 className="fw-bold">Bulk Orders</h5>
      <p className="text-muted small">
        Special pricing for offices, hotels, and bulk lamp orders.
      </p>
    </div>
  </div>

</div>
<section class="container my-5">

  <h4 class="text-center mb-4 fw-bold">Get Lamps</h4>

  <div class="row g-3 justify-content-center">

   
    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image16} class="img-fluid rounded" alt="Instagram 1"/>
    </div>


    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image17} class="img-fluid rounded" alt="Instagram 2"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image18} class="img-fluid rounded" alt="Instagram 3"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image19} class="img-fluid rounded" alt="Instagram 4"/>
    </div>

  </div>
</section>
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

export default Product;