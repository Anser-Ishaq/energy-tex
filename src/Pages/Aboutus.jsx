import React from "react";
import Header from "../Components/Header";
import FooterTicker from "../Components/FooterTicker";
import FooterLinks from "../Components/FooterLinks";
import FooterUserInfo from "../Components/FooterUserInfo";
import TopLinks from "../Components/TopLinks";
import InfoBar from "../Components/InfoBar";
import WhyChooseUs from "../Components/WhyChooseUs";
import ServicesCard1 from "../Components/ServicesCard1";
import OurProcess from "../Components/OurProcess";
import About from "../Components/About";
import { about } from "../Static/Service.Static";
import { projects } from "../Static/Service.Static";
import Latestprojects from "../Components/Latestprojects";
import Statcontainer from "../Components/Statcontainer";
import Testimonials from "../Components/Testimonials";
import Ourteam from "../Components/Ourteam";
import ProjectsCard from "../Components/ProjectsCard";

const Aboutus = () => {
  return (
    <>
      <TopLinks />
      <Header />
      <div className="page-header parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="page-header-box">
                <h1 className="text-anime">About us</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <About item={about[0]} /> {/* About Us */}
      <WhyChooseUs /> {/* Render Why Choose Us section */}
      <About item={about[1]} /> {/* Our Vision */}
      <OurProcess /> {/* Render Our Process section */}
      <About item={about[2]} /> {/* Our Mission */}
      <InfoBar /> {/* Render Info Bar section */}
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
            {projects.slice(0, 4).map((item) => (
              <ProjectsCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
      <Statcontainer />
      <Testimonials />
      <Ourteam />
      <FooterTicker />
      <footer className="main-footer">
        <FooterUserInfo />

        <FooterLinks />
      </footer>
    </>
  );
};

export default Aboutus;
