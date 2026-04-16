import React from "react";
import { Link } from "react-router-dom";

const FooterLinks = () => {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="mega-footer">
              <div className="row">
                <div className="col-lg-3 col-md-12">
                  <div className="footer-about">
                    <figure>
                      <img
                        src="/assets/images/WhiteLogo.png"
                        alt=""
                        style={{
                          width: "150px",
                          height: "110px",
                          objectFit: "cover",
                        }}
                      />
                    </figure>
                    <p>
                      At Energy Tex, we’re dedicated to exceptional service.
                      Contact our team for product inquiries, technical support,
                      or customized solutions.
                    </p>
                  </div>

                  <div className="footer-social-links">
                    <ul>
                      <li>
                        <Link to="#">
                          <i className="fa-brands fa-facebook-f"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <i className="fab fa-twitter"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <i className="fa-brands fa-linkedin-in"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <i className="fa-brands fa-instagram"></i>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="col-lg-3 col-md-4">
                  <div className="footer-links">
                    <h2>Quick Links</h2>
                    <ul>
                      <li>
                        <Link to="/">Home</Link>
                      </li>
                      <li>
                        <Link to="/AboutUs">About Us</Link>
                      </li>
                      <li>
                        <Link to="/ServicesPage">Services</Link>
                      </li>
                      <li>
                        <Link to="/ProjectPage">Projects</Link>
                      </li>
                      <li>
                        <Link to="/ContactUs">Contact Us</Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="col-lg-3 col-md-4">
                  <div className="footer-links">
                    <h2>Services</h2>
                    <ul>
                      <li>
                        <Link to="/ServicesDetail/1">
                          Home Automation and BMS
                        </Link>
                      </li>
                      <li>
                        <Link to="/ServicesDetail/2">
                          Industrial Automation
                        </Link>
                      </li>
                      <li>
                        <Link to="/ServicesDetail/3">Consultancy Services</Link>
                      </li>
                      <li>
                        <Link to="/ServicesDetail/4">Solar Energy</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4">
                  <div className="footer-links">
                    <h2>Products</h2>
                    <ul>
                      <li>
                        <Link to="/products/mechanical">Mechanical</Link>
                      </li>
                      <li>
                        <Link to="/products/electrical">Electrical</Link>
                      </li>
                      <li>
                        <Link to="/products/machinery">Machinery</Link>
                      </li>
                      <li></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-copyright">
              <div className="row">
                <div className="col-md-12">
                  <div className="footer-copyright-text">
                    <p>Copyright © 2024 CoreKode. All rights reserved</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FooterLinks;
