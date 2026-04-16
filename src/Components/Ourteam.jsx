import React from "react";
import { Link } from "react-router-dom";

const Ourteam = () => {
  return (
    <>
      <div className="our-team">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="wow fadeInUp">Our Team</h3>
                <h2 className="text-anime">Our Best Experts</h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="team-item wow fadeInUp" data-wow-delay="0.25s">
                <div className="team-image">
                  <figure className="image-anime">
                    <img src="/assets/images/team-1.jpg" alt="" />
                  </figure>
                </div>

                <div className="team-content">
                  <h2>John Doe</h2>
                  <p>Solar Engineer</p>
                  <Link to="#" className="btn-team-link">
                    <img src="/assets/images/icon-link-dark.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="team-item wow fadeInUp" data-wow-delay="0.5s">
                <div className="team-image">
                  <figure className="image-anime">
                    <img src="/assets/images/team-2.jpg" alt="" />
                  </figure>
                </div>

                <div className="team-content">
                  <h2>Arita Benson</h2>
                  <p>Solar Engineer</p>
                  <Link to="#" className="btn-team-link">
                    <img src="/assets/images/icon-link-dark.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="team-item wow fadeInUp" data-wow-delay="0.75s">
                <div className="team-image">
                  <figure className="image-anime">
                    <img src="/assets/images/team-3.jpg" alt="" />
                  </figure>
                </div>

                <div className="team-content">
                  <h2>W. S. Gilbert</h2>
                  <p>Solar Engineer</p>
                  <Link to="#" className="btn-team-link">
                    <img src="/assets/images/icon-link-dark.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="team-item wow fadeInUp" data-wow-delay="1.0s">
                <div className="team-image">
                  <figure className="image-anime">
                    <img src="/assets/images/team-4.jpg" alt="" />
                  </figure>
                </div>

                <div className="team-content">
                  <h2>Alpa Silva</h2>
                  <p>Solar Engineer</p>
                  <Link to="#" className="btn-team-link">
                    <img src="/assets/images/icon-link-dark.svg" alt="" />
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

export default Ourteam;
