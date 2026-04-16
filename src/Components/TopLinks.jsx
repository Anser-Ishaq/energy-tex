import React from "react";
import { Link } from "react-router-dom";

const TopLinks = () => {
  return (
    <>
      <div className="topbar wow fadeInUp">
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <div className="topbar-contact-info">
                <ul>
                  <li>
                    <a href="mailto:m.arshad@energytex.com">
                      <i className="fa-solid fa-envelope"></i>{" "}
                      energytex607@gmail.com
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://wa.me/923127055444"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fa-solid fa-phone"></i>+92-312-7055444
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-md-4">
              <div className="header-social-links">
                <ul>
                  <li>
                    <Link to="#">
                      <i className="fa-brands fa-facebook-f"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="fa-brands fa-twitter"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="fa-brands fa-linkedin-in"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="fa-brands fa-instagram"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TopLinks;
