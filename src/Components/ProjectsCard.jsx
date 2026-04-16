import React from "react";
import { Link } from "react-router-dom";

const ProjectsCard = ({ item }) => {
  return (
    <div className="col-lg-3 col-md-6">
      <div className="project-item wow fadeInUp" data-wow-delay="0.25s">
        <div className="project-image">
          <figure>
            <img src={item.Image1} alt="" />
          </figure>
        </div>

        <div className="project-content">
          <h2>
            <Link to={`/ProjectDetail/${item.id}`}>{item.heading}</Link>
          </h2>
          <p>Solar Power</p>
        </div>

        <div
          style={{
            position: "absolute",
            right: "145px",
            top: "15px",
            zIndex: "2",
          }}
          className="project-link"
        >
          <a href="tel:+923127055444">
            <img src="/assets/images/icon-phone.svg" alt="" />
          </a>
        </div>

        <div
          style={{
            position: "absolute",
            right: "80px",
            top: "15px",
            zIndex: "2",
          }}
          className="project-link"
        >
          <a href="mailto:m.arshad@energytex.com">
            <img src="/assets/images/icon-mail.svg" alt="" />
          </a>
        </div>

        <div className="project-link">
          <Link to={`/ProjectDetail/${item.id}`}>
            <img src="/assets/images/icon-link.svg" alt="" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectsCard;
