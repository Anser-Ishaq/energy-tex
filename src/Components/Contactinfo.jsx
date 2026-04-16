import React from "react";
import { Link } from "react-router-dom";

const Contactinfo = () => {
  return (
    <>
      <div className="contact-information">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="wow fadeInUp">Contact Details</h3>
                <h2 className="text-anime">
                  Happy to Answer All Your Questions
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div
                className="contact-info-item wow fadeInUp"
                data-wow-delay="0.25s"
              >
                <div className="contact-image">
                  <figure className="image-anime">
                    <img src="/assets/images/location-img.jpg" alt="" />
                  </figure>
                </div>

                <div className="contact-info-content">
                  <h3>Our Addresses:</h3>
                  <p>EnergyTex Office, Tehsil & District Multan. Pakistan</p>
                </div>

                <div className="contact-icon">
                  <img src="/assets/images/icon-location.svg" alt="" />
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div
                className="contact-info-item wow fadeInUp"
                data-wow-delay="0.5s"
              >
                <div className="contact-image">
                  <figure className="image-anime">
                    <img src="/assets/images/email-img.jpg" alt="" />
                  </figure>
                </div>

                <div className="contact-info-content">
                  <h3>Emails:</h3>
                  <p>
                    energytex607@gmail.com
                    <br />
                    m.arshad@energytex.com
                  </p>
                </div>

                <div className="contact-icon">
                  <img src="/assets/images/icon-mail.svg" alt="" />
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div
                className="contact-info-item wow fadeInUp"
                data-wow-delay="0.75s"
              >
                <div className="contact-image">
                  <figure className="image-anime">
                    <img src="/assets/images/phone-img.jpg" alt="" />
                  </figure>
                </div>

                <div className="contact-info-content">
                  <h3>Phones:</h3>
                  <p>
                    +92-312-7055444
                    <br />
                    +92-332-9130208
                  </p>
                </div>

                <div className="contact-icon">
                  <img src="/assets/images/icon-phone.svg" alt="" />
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div
                className="contact-info-item wow fadeInUp"
                data-wow-delay="1.0s"
              >
                <div className="contact-image">
                  <figure className="image-anime">
                    <img src="/assets/images/follow-img.jpg" alt="" />
                  </figure>
                </div>

                <div className="contact-info-content">
                  <h3>Follow Us:</h3>
                  <ul>
                    <li>
                      <Link to="#">
                        <i className="fa-brands fa-facebook-f"></i>
                      </Link>
                    </li>
                    <li>
                      <Link to="#">
                        <i className="fa-brands fa-twitter"></i>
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

                <div className="contact-icon">
                  <img src="/assets/images/icon-follow.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contactinfo;
