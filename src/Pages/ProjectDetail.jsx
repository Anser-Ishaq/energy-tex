import React from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { projects } from "../Static/Service.Static";
import Header from "../Components/Header";
import FooterTicker from "../Components/FooterTicker";
import FooterLinks from "../Components/FooterLinks";
import FooterUserInfo from "../Components/FooterUserInfo";
import TopLinks from "../Components/TopLinks";
import Faqs from "../Components/Faqs";

const ProjectDetail = () => {
  const { id } = useParams();
  const item = projects.find((item) => item.id === parseInt(id));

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

      <div className="page-project-single">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="project-sidebar">
                <div className="about-project-box wow fadeInUp">
                  <h2>About the project</h2>

                  <div className="project-info-box">
                    <div className="project-icon">
                      <img src="/assets/images/icon-date.svg" alt="" />
                    </div>

                    <h3>Project Date:</h3>
                    <p>{item.date}</p>
                  </div>

                  <div className="project-info-box">
                    <div className="project-icon">
                      <img src="/assets/images/icon-energy.svg" alt="" />
                    </div>

                    <h3>Energy Generation:</h3>
                    <p>{item.energy}</p>
                  </div>

                  <div className="project-info-box">
                    <div className="project-icon">
                      <img src="/assets/images/icon-category.svg" alt="" />
                    </div>

                    <h3>Category:</h3>
                    <p>{item.category}</p>
                  </div>

                  <div className="project-info-box">
                    <div className="project-icon">
                      <img src="/assets/images/icon-client.svg" alt="" />
                    </div>

                    <h3>Project</h3>
                    <p>{item.heading}</p>
                  </div>

                  <div className="project-info-box">
                    <div className="project-icon">
                      <img src="/assets/images/icon-location.svg" alt="" />
                    </div>

                    <h3>Project Location:</h3>
                    <p>{item.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-8">
              <div className="project-content">
                <div
                  className="project-feature-image wow fadeInUp"
                  data-wow-delay="0.25s"
                >
                  <figure className="image-anime">
                    <img src={item.Image1} alt="" />
                  </figure>
                </div>

                <div className="project-entry">
                  <h2>Project Information</h2>

                  <p></p>

                  <p></p>

                  {/* <h2>Scope of Project</h2>

                  <p></p>

                  <ul>
                    <li>
                      It has survived not only five centuries, but also the leap
                      into electronic .
                    </li>
                    <li>
                      Our inboxes are overloaded with promotional emails and
                      newsletters.
                    </li>
                    <li>
                      Prospects are more likely to buy if you're ready to sell
                      Web Contact forms.
                    </li>
                  </ul> */}
                </div>
              </div>

              {/* <div className="project-entry">
                <h1
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    margin: "0 auto",
                  }}
                >
                  For Inquiry
                </h1>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "30px",
                    gap: "20px",
                  }}
                >
                  <div className="col-md-3 text-center">
                    <a
                      style={{
                        fontSize: "20px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 60px",
                      }}
                      href="tel:+923127055444"
                      className="btn-default"
                    >
                      <img
                        style={{ width: "30px" }}
                        src="/assets/images/icon-phone.svg"
                        alt=""
                      />
                      Call Us
                    </a>
                    <div id="msgSubmit" className="h3 text-left hidden"></div>
                  </div>
                  <div className="col-md-3 text-center">
                    <a
                      href="mailto:m.arshad@energytex.com"
                      className="btn-default"
                      style={{
                        fontSize: "20px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 60px",
                      }}
                    >
                      <img
                        style={{
                          width: "30px",
                        }}
                        src="/assets/images/icon-mail.svg"
                        alt=""
                      />
                      Mail Us
                    </a>
                    <div id="msgSubmit" className="h3 text-left hidden"></div>
                  </div>
                </div>
              </div> */}

              {/* ///////////////////// */}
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
export default ProjectDetail;
