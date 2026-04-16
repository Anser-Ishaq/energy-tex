import React from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { ServicesData1, ServicesData2 } from "../Static/Service.Static";
import Header from "../Components/Header";
import FooterTicker from "../Components/FooterTicker";
import FooterLinks from "../Components/FooterLinks";
import FooterUserInfo from "../Components/FooterUserInfo";
import TopLinks from "../Components/TopLinks";
import Faqs from "../Components/Faqs";
const ServicesDetail = () => {
  const { id } = useParams();
  const combinedServicesData = [...ServicesData1, ...ServicesData2];
  const item = combinedServicesData.find((item) => item.id === parseInt(id));

  return (
    <>
      <TopLinks />

      <Header />

      <div className="page-header parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="page-header-box">
                <h1 className="text-anime">{item.heading}</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-service-single">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="service-sidebar">
                <div className="services-list-box wow fadeInUp">
                  <ul>
                    {ServicesData1.concat(ServicesData2).map((item) => (
                      <li key={item.id}>
                        <Link to={`/ServicesDetail/${item.id}`}>
                          {item.heading}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sidebar-cta-box wow fadeInUp">
                  <div className="cta-image">
                    <figure className="image-anime">
                      <img src="/assets/images/service-cta.jpg" alt="" />
                    </figure>
                  </div>

                  <div className="cta-content">
                    <div className="cta-icon">
                      <img src="/assets/images/icon-phone.svg" alt="" />
                    </div>

                    <h3>Get Professional Help</h3>
                    <p>+92-312-7055444</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-8">
              <div className="service-content">
                <div className="service-featured-image">
                  <figure className="image-anime">
                    <img src={item.Image1} alt="" />
                  </figure>
                </div>

                <div className="service-entry">
                  <p>{item.paragraph}</p>
                </div>

                <div
                  style={{ marginTop: "30px", marginBottom: "30px" }}
                  className="hero-content-footer"
                >
                  <a
                    href="mailto:m.arshad@energytex.com"
                    className="btn-default"
                  >
                    Mail Us
                  </a>
                  <a
                    href="https://wa.me/923127055444"
                    className="btn-default btn-border"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Contact Now
                  </a>
                  <div id="msgSubmit" className="h3 text-left hidden"></div>
                </div>

                <div className="service-benefits">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="service-benefits-title">
                        <h2 className="text-anime">Benefits of Solar Energy</h2>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-lg-4 col-md-6">
                      <div className="benefits-item">
                        <div className="icon-box">
                          <img
                            src="/assets/images/icon-benefits-1.svg"
                            alt=""
                          />
                        </div>

                        <h3>Renewable Energy</h3>
                        <p>
                          Renewable energy uses naturally replenished resources
                          like sunlight, wind, and water for sustainable power.
                        </p>
                      </div>
                    </div>

                    <div className="col-lg-4 col-md-6">
                      <div className="benefits-item">
                        <div className="icon-box">
                          <img
                            src="/assets/images/icon-benefits-2.svg"
                            alt=""
                          />
                        </div>

                        <h3>Energy Saving</h3>
                        <p>
                          Energy saving reduces consumption through efficient
                          practices to conserve resources and cut costs.
                        </p>
                      </div>
                    </div>

                    <div className="col-lg-4 col-md-6">
                      <div className="benefits-item">
                        <div className="icon-box">
                          <img
                            src="/assets/images/icon-benefits-3.svg"
                            alt=""
                          />
                        </div>

                        <h3>Easy Installation</h3>
                        <p>
                          Easy installation simplifies setup processes, allowing
                          quick and hassle-free integration of systems or
                          devices.
                        </p>
                      </div>
                    </div>

                    <div className="col-lg-4 col-md-6">
                      <div className="benefits-item">
                        <div className="icon-box">
                          <img
                            src="/assets/images/icon-benefits-4.svg"
                            alt=""
                          />
                        </div>

                        <h3>Energy Solution</h3>
                        <p>
                          Energy solutions provide tailored strategies and
                          technologies to optimize energy use and enhance
                          sustainability.
                        </p>
                      </div>
                    </div>

                    <div className="col-lg-4 col-md-6">
                      <div className="benefits-item">
                        <div className="icon-box">
                          <img
                            src="/assets/images/icon-benefits-5.svg"
                            alt=""
                          />
                        </div>

                        <h3>Technical Support</h3>
                        <p>
                          Technical support provides expert assistance to
                          resolve issues and ensure optimal performance.
                        </p>
                      </div>
                    </div>

                    <div className="col-lg-4 col-md-6">
                      <div className="benefits-item">
                        <div className="icon-box">
                          <img
                            src="/assets/images/icon-benefits-6.svg"
                            alt=""
                          />
                        </div>

                        <h3>Solar Maintenance</h3>
                        <p>
                          Solar maintenance keeps systems performing optimally
                          through regular inspections and repairs.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="service-features">
                  <div className="row align-items-center">
                    {/* <div className="col-md-6">
                      <div className="service-feature-image">
                        <figure className="image-anime">
                          <img src="/assets/images/planning.jpg" alt="" />
                        </figure>
                      </div>
                    </div> */}

                    <div className="col-md-6">
                      <div className="service-feature-content">
                        <h2>Planning & Strategy</h2>
                        <p>
                          Planning and strategy involve developing structured
                          approaches to achieve goals and optimize resources
                          effectively.
                        </p>
                        <ul>
                          <li>Research beyond the business plan</li>
                          <li>Marketing options and rates</li>
                          <li>The ability to turn around consulting</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <Faqs />
              </div>
            </div>
          </div>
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

export default ServicesDetail;
