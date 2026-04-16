import React from "react";
import { Link } from "react-router-dom";

const OurProcess = () => {
  return (
    <>
      <div className="our-process">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="wow fadeInUp">Our Latest Process</h3>
                <h2 className="text-anime">Our Work Process</h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4">
              <div
                className="step-item step-1 wow fadeInUp"
                data-wow-delay="0.25s"
              >
                <div className="step-header">
                  <div className="step-icon">
                    <figure>
                      <img src="/assets/images/icon-step-1.svg" alt="" />
                    </figure>
                    <span className="step-no">01</span>
                  </div>
                </div>

                <div className="step-content">
                  <h3>Project Planing</h3>
                  <p>
                    Strategic project planning to ensure timely and successful
                    delivery.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div
                className="step-item step-2 wow fadeInUp"
                data-wow-delay="0.5s"
              >
                <div className="step-header">
                  <div className="step-icon">
                    <figure>
                      <img src="/assets/images/icon-step-2.svg" alt="" />
                    </figure>
                    <span className="step-no">02</span>
                  </div>
                </div>

                <div className="step-content">
                  <h3>Research & Analysis</h3>
                  <p>
                    Thorough research and analysis to inform data-driven
                    decisions.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="step-item wow fadeInUp" data-wow-delay="0.75s">
                <div className="step-header">
                  <div className="step-icon">
                    <figure>
                      <img src="/assets/images/icon-step-3.svg" alt="" />
                    </figure>
                    <span className="step-no">03</span>
                  </div>
                </div>

                <div className="step-content">
                  <h3>Energy Implementation</h3>
                  <p>
                    Expert implementation of sustainable energy systems to meet
                    diverse needs.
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

export default OurProcess;
