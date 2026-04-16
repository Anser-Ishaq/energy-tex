import React from "react";
import { Link } from "react-router-dom";

const Latestprojects = () => {
  return (
    <>
      <div className="latest-projects">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="wow fadeInUp">Latest Project</h3>
                <h2 className="text-anime">Our Latest Projects</h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="project-item wow fadeInUp" data-wow-delay="0.25s">
                <div className="project-image">
                  <figure>
                    <img src="/assets/images/project-1.jpg" alt="" />
                  </figure>
                </div>

                <div className="project-content">
                  <h2>
                    <Link to="#">Photon Fusion</Link>
                  </h2>
                  <p>Solar Power</p>
                </div>

                <div className="project-link">
                  <Link to="#">
                    <img src="/assets/images/icon-link.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="project-item wow fadeInUp" data-wow-delay="0.5s">
                <div className="project-image">
                  <figure>
                    <img src="/assets/images/project-2.jpg" alt="" />
                  </figure>
                </div>

                <div className="project-content">
                  <h2>
                    <Link to="#">LuxSolar Dynamics</Link>
                  </h2>
                  <p>Wind Energy</p>
                </div>

                <div className="project-link">
                  <Link to="#">
                    <img src="/assets/images/icon-link.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="project-item wow fadeInUp" data-wow-delay="0.75s">
                <div className="project-image">
                  <figure>
                    <img src="/assets/images/project-3.jpg" alt="" />
                  </figure>
                </div>

                <div className="project-content">
                  <h2>
                    <Link to="#">HelioHarbor Dynamics</Link>
                  </h2>
                  <p>Geothermal Energy</p>
                </div>

                <div className="project-link">
                  <Link to="#">
                    <img src="/assets/images/icon-link.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="project-item wow fadeInUp" data-wow-delay="1.0s">
                <div className="project-image">
                  <figure>
                    <img src="/assets/images/project-4.jpg" alt="" />
                  </figure>
                </div>

                <div className="project-content">
                  <h2>
                    <Link to="#">SolarLoom Energy</Link>
                  </h2>
                  <p>Solar Power</p>
                </div>

                <div className="project-link">
                  <Link to="#">
                    <img src="/assets/images/icon-link.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Latestprojects;
