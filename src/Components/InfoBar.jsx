import React from "react";
import { Link } from "react-router-dom";

const InfoBar = () => {
  return (
    <>
      <div className="infobar">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="cta-box">
                <div className="row align-items-center">
                  <div className="col-lg-4">
                    <div className="cta-image">
                      <figure className="image-anime">
                        <img src="/assets/images/cta-image.jpg" alt="" />
                      </figure>
                    </div>
                  </div>

                  <div className="col-lg-8">
                    <div className="cta-content">
                      <div className="phone-icon">
                        <figure>
                          <img src="/assets/images/icon-cta-phone.svg" alt="" />
                        </figure>
                      </div>
                      <h3 className="text-anime">
                        Have Questions? <span>Call Us</span> +92-312-7055444{" "}
                      </h3>
                      <p className="wow fadeInUp" data-wow-delay="0.25s">
                        We're ready to help with any questions you may have.
                        Don't hesitate to reach out—your inquiries are important
                        to us!
                      </p>
                    </div>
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

export default InfoBar;
