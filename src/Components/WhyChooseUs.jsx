import React from "react";
import { Link } from "react-router-dom";

const WhyChooseUs = () => {
  return (
    <>
      <div className="whychooseus">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="wow fadeInUp">Why Choose Us</h3>
                <h2 className="text-anime">Providing Energy Solutions</h2>
              </div>
            </div>
          </div>

          <div className="row" style={{ marginBottom: "30px" }}>
            <div className="col-lg-3 col-md-6">
              <div
                className="why-choose-item wow fadeInUp"
                data-wow-delay="0.25s"
              >
                <div className="why-choose-image">
                  <img src="/assets/images/whyus-1.jpg" alt="" />
                </div>

                <div className="why-choose-content">
                  <div className="why-choose-icon">
                    <img src="/assets/images/icon-whyus-1.svg" alt="" />
                  </div>

                  <h3>Efficiency & Power</h3>
                  <p>
                    Experience unmatched efficiency that amplifies your power
                    and performance.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div
                className="why-choose-item wow fadeInUp"
                data-wow-delay="0.5s"
              >
                <div className="why-choose-image">
                  <img src="/assets/images/whyus-2.jpg" alt="" />
                </div>

                <div className="why-choose-content">
                  <div className="why-choose-icon">
                    <img src="/assets/images/icon-whyus-2.svg" alt="" />
                  </div>

                  <h3>Trust & Warranty</h3>
                  <p>
                    Trust backed by a strong warranty guarantees your
                    satisfaction.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div
                className="why-choose-item wow fadeInUp"
                data-wow-delay="0.75s"
              >
                <div className="why-choose-image">
                  <img src="/assets/images/whyus-3.jpg" alt="" />
                </div>

                <div className="why-choose-content">
                  <div className="why-choose-icon">
                    <img src="/assets/images/icon-whyus-3.svg" alt="" />
                  </div>

                  <h3>High Quality Work</h3>
                  <p>Delivering high-quality work that exceeds expectations.</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div
                className="why-choose-item wow fadeInUp"
                data-wow-delay="1.0s"
              >
                <div className="why-choose-image">
                  <img src="/assets/images/whyus-4.jpg" alt="" />
                </div>

                <div className="why-choose-content">
                  <div className="why-choose-icon">
                    <img src="/assets/images/icon-whyus-4.svg" alt="" />
                  </div>

                  <h3>24*7 Support</h3>
                  <p>Reliable 24/7 support to assist you anytime.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhyChooseUs;
