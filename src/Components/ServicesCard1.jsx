import React from "react";
import { Link } from "react-router-dom";
const ServicesCard1 = ({ item }) => {
  return (
    <div className="swiper-slide">
      <div className="services-layout2-slide">
        <div className="service-image">
          <figure className="image-anime">
            <img src={item.Image1} alt="" />
          </figure>
        </div>

        <div className="service-content">
          <div className="service-info">
            <h3>{item.heading}</h3>
            <p className="card-paragraph">{item.paragraph}</p>
          </div>

          <div className="icon-box">
            <Link to={`/ServicesDetail/${item.id}`}>
              <img src="/assets/images/icon-right-2.svg" alt="" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesCard1;
