import React from "react";
// import { useParams } from 'react-router-dom';
import { projects } from "../Static/Service.Static";
import Header from "../Components/Header";
import FooterTicker from "../Components/FooterTicker";
import FooterLinks from "../Components/FooterLinks";
import FooterUserInfo from "../Components/FooterUserInfo";
import TopLinks from "../Components/TopLinks";
import ServicesCard1 from "../Components/ServicesCard1";
import Project1 from "../Components/ProjectsCard";
import ProjectsCard from "../Components/ProjectsCard";

const Projectpage = () => {
  return (
    <>
      <TopLinks />

      <Header />

      <div className="page-header parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="page-header-box">
                <h1 className="text-anime">Our Projects</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="page-services">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="services-layout2-slider">
                <div className="swiper">
                  <div className="swiper-wrapper">
                    {projects1.map((item) => (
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
                    {projects2.map((item) => (
                      <ServicesCard1 key={item.id} item={item} />
                    ))}
                  </div>

                  <div className="swiper-pagination"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      <div className="our-projects">
        <div className="container">
          <div className="row">
            {projects.map((item) => (
              <ProjectsCard key={item.id} item={item} />
            ))}
          </div>

          {/* <div className="row">
            <div className="col-md-12">
              <div
                className="post-pagination wow fadeInUp"
                data-wow-delay="1.5s"
              >
                <ul className="pagination">
                  <li>
                    <a href="#">
                      <i className="fa-solid fa-arrow-left-long"></i>
                    </a>
                  </li>
                  <li className="active">
                    <a href="#">1</a>
                  </li>
                  <li>
                    <a href="#">2</a>
                  </li>
                  <li>
                    <a href="#">3</a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fa-solid fa-arrow-right-long"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div> */}
        </div>
      </div>

      <FooterTicker />

      <footer className="main-footer">
        <FooterUserInfo />

        <FooterLinks />
      </footer>
    </>
  );
};

export default Projectpage;
