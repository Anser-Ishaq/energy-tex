import React from "react";
// import { Link } from 'react-router-dom';
import Preloader from "../Components/Preloader";
import TopLinks from "../Components/TopLinks";
import Header from "../Components/Header";
// import HeroImage1 from "../Components/HeroImage1";
// import HeroImage2 from '../../Components/HeroImage2'
import About from "../Components/About";
import Services from "../Components/Services";
import OurProcess from "../Components/OurProcess";
// import IntroVideo from '../../Components/IntroVideo'
import OurSkills from "../Components/OurSkills";
import InfoBar from "../Components/InfoBar";
import WhyChooseUs from "../Components/WhyChooseUs";
import Achivements from "../Components/Achivements";
// import SolarCalculator from '../../Components/SolarCalculator'
// import News from '../../Components/News'
import FooterTicker from "../Components/FooterTicker";
import FooterUserInfo from "../Components/FooterUserInfo";
import FooterLinks from "../Components/FooterLinks";
import { about, ServicesData1 } from "../Static/Service.Static";
import { Link } from "react-router-dom";
import Test from "../Components/Test";
import Ourbrands from "../Components/Ourbrands";

const Home = () => {
  return (
    <div className="tt-magic-cursor">
      {/* <Preloader /> */}
      {/* <TopLinks />
      <Header />
      <HeroImage1 /> */}
      <Test />
      <About item={about[0]} />
      {/* About Us */}
      <Services />
      <OurProcess />
      {/* <IntroVideo /> */}
      <OurSkills />
      <Ourbrands />
      <InfoBar />

      <WhyChooseUs />
      <Achivements />
      {/* <SolarCalculator /> */}
      {/* <News /> */}
      <FooterTicker />
      <footer className="main-footer">
        <FooterUserInfo />

        <FooterLinks />
      </footer>
    </div>
  );
};

export default Home;
