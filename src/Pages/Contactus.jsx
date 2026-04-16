import React from "react";
import TopLinks from "../Components/TopLinks";
import Header from "../Components/Header";
import FooterTicker from "../Components/FooterTicker";
import FooterUserInfo from "../Components/FooterUserInfo";
import FooterLinks from "../Components/FooterLinks";
import { Link } from "react-router-dom";
import Contactinfo from "../Components/Contactinfo";
import Contactfields from "../Components/Contactfields";

const Contactus = () => {
  return (
    <>
      <TopLinks />

      <Header />

      <div className="page-header parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="page-header-box">
                <h1 className="text-anime">Contact us</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Contactinfo />

      <div className="google-map-form">
        <div className="google-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27598.256606206338!2d71.5025835711612!3d30.15764593448046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b3723f7a98585%3A0x7427a40f27fb5b03!2sAziz%20Goods%20Transport%20Company!5e0!3m2!1sen!2s!4v1727630526618!5m2!1sen!2s"
            width="600"
            height="450"
            style={{ border: "0" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          {/* <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d16390.712467881556!2d71.48743378713743!3d30.273477283651367!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b35b71e9dfc1d%3A0x6d4c19a15f207744!2sPower%20Next%20Solar%20Wearhouse%20Multan!5e0!3m2!1sen!2s!4v1727629915366!5m2!1sen!2s" width="600" height="450" style={{ border: "0" }} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
        </div>

        <Contactfields />
      </div>

      <FooterTicker />

      <footer className="main-footer">
        <FooterUserInfo />

        <FooterLinks />
      </footer>
    </>
  );
};

export default Contactus;
