import React from "react";
import { Link } from "react-router-dom";

const FooterUserInfo = () => {
  return (
    <>
      <div className="footer-contact">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div
                className="footer-contact-box wow fadeInUp"
                data-wow-delay="0.25s"
              >
                <div className="contact-icon-box">
                  <img src="/assets/images/icon-email.svg" alt="" />
                </div>

                <div className="footer-contact-info">
                  <h3>Support & Email</h3>
                  <p>energytex607@gmail.com</p>
                  <p>m.arshad@energytex.com</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div
                className="footer-contact-box wow fadeInUp"
                data-wow-delay="0.5s"
              >
                <div className="contact-icon-box">
                  <img src="/assets/images/icon-phone.svg" alt="" />
                </div>

                <div className="footer-contact-info">
                  <h3>Customer Support</h3>
                  <p>+92-312-7055444</p>
                  <p>+92-332-9130208</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div
                className="footer-contact-box wow fadeInUp"
                data-wow-delay="0.75s"
              >
                <div className="contact-icon-box">
                  <img src="/assets/images/icon-location.svg" alt="" />
                </div>

                <div className="footer-contact-info">
                  <h3>Our Location</h3>
                  <p>
                    EnergyTex Office, Near Al-Aziz Goods Bahawalpur Bypass
                    Chowk, Tehsil & District Multan. Pakistan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FooterUserInfo;
