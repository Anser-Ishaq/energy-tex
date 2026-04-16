import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { SlidesData } from "../Static/Service.Static";
import TopLinks from "./TopLinks";
import Header from "./Header";

const Test = () => {
  const location = useLocation(); // Get the current location

  // Scroll to top whenever the location changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]); // Dependency array includes location

  const handleClick = (path) => {
    if (location.pathname === path) {
      // If the current path matches the clicked path, scroll to the top
      window.scrollTo(0, 0);
    }
  };
  return (
    <div>
      <TopLinks />

      <Header />

      <div className="hero hero-slider">
        <div className="hero-slider-layout1">
          <div className="swiper">
            <div className="swiper-wrapper">
              {SlidesData.map((slide, index) => (
                <div className="swiper-slide" key={index}>
                  <div className="hero-slide">
                    <div className="hero-slider-image">
                      <img
                        style={{ height: "110%" }}
                        src={slide.image}
                        alt=""
                      />
                    </div>

                    <div className="container">
                      <div className="row align-items-center">
                        <div className="col-lg-7">
                          <div className="hero-content">
                            <div className="section-title">
                              <h3>{slide.title}</h3>
                              <h1
                                dangerouslySetInnerHTML={{
                                  __html: slide.subtitle,
                                }}
                              />
                            </div>
                            <div className="hero-content-body">
                              <p>{slide.description}</p>
                            </div>

                            <div className="hero-content-footer">
                              <Link to="/Servicespage" className="btn-default">
                                Our Services
                              </Link>
                              <a
                                href="https://wa.me/923127055444"
                                className="btn-default btn-border"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Contact Now
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-button-prev"></div>
            <div className="hero-button-next"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Test;
