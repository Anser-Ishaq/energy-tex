import React, { useEffect, useState } from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import Header from "../Components/Header";
import FooterTicker from "../Components/FooterTicker";
import FooterLinks from "../Components/FooterLinks";
import FooterUserInfo from "../Components/FooterUserInfo";
import TopLinks from "../Components/TopLinks";
import InfoBar from "../Components/InfoBar";
import WhyChooseUs from "../Components/WhyChooseUs";

import ServicesCard1 from "../Components/ServicesCard1";

import { ServicesData1, ServicesData3 } from "../Static/Service.Static";
import { ServicesData2 } from "../Static/Service.Static";

const Servicespage = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const handleClick = (path) => {
    if (location.pathname === path) {
      window.scrollTo(0, 0);
    } else {
      window.location.href = path; // This will trigger a full page reload
    }
  };
  return (
    <>
      <TopLinks />

      <Header />

      <div className="page-header parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="page-header-box">
                <h1 className="text-anime">Our Services</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-services">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="services-layout2-slider">
                <div className="swiper">
                  <div className="swiper-wrapper">
                    {ServicesData3.map((item) => (
                      <ServicesCard1 key={item.id} item={item} />
                    ))}
                  </div>

                  <div className="swiper-pagination"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-12">
              <div className="services-layout2-slider">
                <div className="swiper">
                  <div className="swiper-wrapper">
                    {ServicesData2.map((item) => (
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

      <InfoBar />

      <WhyChooseUs />

      <FooterTicker />

      <footer className="main-footer">
        <FooterUserInfo />

        <FooterLinks />
      </footer>
    </>
  );
};

export default Servicespage;
