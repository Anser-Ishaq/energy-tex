import React from "react";
import ServicesCard1 from "./ServicesCard1";
import { Link } from "react-router-dom";

import { ServicesData1 } from "../Static/Service.Static";

const Services = () => {
  return (
    <>
      <div className="services-layout2">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="wow fadeInUp">Our Services</h3>
                <h2 className="text-anime">Best Offer For Renewable Energy</h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-12">
              <div className="services-layout2-slider">
                <div className="swiper">
                  <div className="swiper-wrapper">
                    {ServicesData1.map((item) => (
                      <ServicesCard1 key={item.id} item={item} />
                    ))}
                  </div>

                  <div className="swiper-pagination"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
