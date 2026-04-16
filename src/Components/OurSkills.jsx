import React from "react";
import { Link } from "react-router-dom";

const OurSkills = () => {
  return (
    <>
      <div className="our-skills">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="section-title">
                <h3 className="wow fadeInUp">Energy Progress</h3>
                <h2 className="text-anime">Transform Your Energy Experience</h2>
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  Embrace the future with our pioneering energy solutions,
                  crafted to enhance efficiency and sustainability for a
                  cleaner, brighter world.
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="skills-box">
                <div className="skillbar" data-percent="95%">
                  <div className="skill-data">
                    <div className="title">Solar Panels</div>
                    <div className="count">95%</div>
                  </div>
                  <div className="skill-progress">
                    <div className="count-bar" style={{ width: "95%" }}></div>
                  </div>
                </div>

                <div className="skillbar" data-percent="80%">
                  <div className="skill-data">
                    <div className="title">Hybrid Energy</div>
                    <div className="count">80%</div>
                  </div>
                  <div className="skill-progress">
                    <div className="count-bar" style={{ width: "80%" }}></div>
                  </div>
                </div>

                <div className="skillbar" data-percent="70%">
                  <div className="skill-data">
                    <div className="title">Marketing</div>
                    <div className="count">70%</div>
                  </div>
                  <div className="skill-progress">
                    <div className="count-bar" style={{ width: "70%" }}></div>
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

export default OurSkills;
