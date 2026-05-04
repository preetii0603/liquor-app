import React from "react";
import "./Footer.css";
const Footer = () => {
  return (
    <footer className="bg text-light py-12 mt-1">
      <div className="container">
        <div className="row mt-5">

          {/* 1. About */}
          <div className="col-md-3  mb-4">
            <h4>Liquor Store</h4>
            <p className="txt" style={{ fontSize: "18px" }}>
             Far far away, behind the word mountains, far from the countries.
            </p>
             <div className="">
            <a href="#" className="text-light me-3 fs-5">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" className="text-light me-3 fs-5">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-light me-3 fs-5">
              <i className="fab fa-instagram"></i>
            </a>
            
          </div>
          </div>

          {/* 2. Quick Links */}
          <div className="col-md-2 mb-4">
            <h4>My Accounts</h4>
            <ul className="list-unstyled "style={{ fontSize: "18px" }}>
              <li><a href="#" className=" txt text-decoration-none">My Account</a></li>
              <li><a href="#" className="txt text-decoration-none">Register</a></li>
              <li><a href="#" className="txt text-decoration-none">Log In</a></li>
              <li><a href="#" className="txt text-decoration-none">My Order</a></li>
            </ul>
          </div>
          {/* 3. Services */}
          <div className="col-md-2 mb-4">
            <h4>Information</h4>
            <ul className="list-unstyled txt" style={{ fontSize: "18px" }}>
              <li><a href="#" className="txt text-decoration-none">About us</a></li>
              <li><a href="#" className="txt text-decoration-none">Catalog</a></li>
              <li><a href="#" className="txt text-decoration-none">Contact us</a></li>
              <li><a href="#" className="txt text-decoration-none">Term & Conditions</a></li></ul>
          </div>


          {/* 4. Contact */}
          <div className="col-md-2 mb-4">
            <h4>Quick Link</h4>
            <ul className="list-unstyled txt "style={{ fontSize: "18px" }}>
              <li><a href="#" className="txt text-decoration-none">New User</a></li>
              <li><a href="#" className="txt text-decoration-none">Help Center</a></li>
              <li><a href="#" className="txt text-decoration-none">Report Spam</a></li>
              <li><a href="#" className="txt text-decoration-none">Faq's</a></li>
            </ul>
          </div>

          {/* 5. Social Media */}
         <div className="col-md-3 mb-4">
            <h4>Have a Questions?</h4>
            <p className="txt" style={{ fontSize: "18px" }}>
                📍 203 Fake St. Mountain<br />
                    203 Fake St. Mountain<br />
                    California, USA
            </p>
            <a href="#" className="txt text-decoration-none">📞 	+2 392 3929 210</a><br />
            <a href="#" className="txt text-decoration-none">📧 	info@yourdomain.com</a>
          </div>

        </div>

        {/* Bottom line */}
        <div className="text-center pt-3 border-top mt-9 ">
          <p className="mb-0 mt-4" style={{ fontSize: "16px" }}>
            © 2026 🍷 LiquorX  | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;