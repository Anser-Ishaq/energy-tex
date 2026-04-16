import React from "react";
// import { about } from "../Static/Service.Static";
import { Link } from "react-router-dom";

// import About from '../../Components/About';

const About = ({ item }) => (
  <div className="about-us">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="about-image">
            <div className="about-img-1">
              <figure>
                <img src={item.Image3} alt="" />
              </figure>
            </div>

            <div className="about-img-2">
              <figure>
                <img src={item.Image4} alt="" />
              </figure>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="section-title">
            <h3 className="wow fadeInUp">{item.sub_heading}</h3>
            <h2 className="text-anime">{item.heading}</h2>
          </div>

          <div className="about-content wow fadeInUp" data-wow-delay="0.25s">
            <p>{item.paragraph2}</p>

            {item.heading === "About Us" && (
              <ul>
                <li>{item.list1}</li>
                <li>{item.list2}</li>
                <li>{item.list3}</li>
                <li>{item.list4}</li>
                <li>{item.list5}</li>
                <li>{item.list6}</li>
              </ul>
            )}

            <Link to="/AboutUs" className="btn-default">
              More About
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default About;
