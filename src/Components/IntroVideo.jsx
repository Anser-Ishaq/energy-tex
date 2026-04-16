import React from "react";
import { Link } from "react-router-dom";

const IntroVideo = () => {
  return (
    <>
      <div className="intro-video">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="intro-video-box">
                <div className="video-image">
                  <img src="/assets/images/video-bg.jpg" alt="" />
                </div>

                <div className="video-play-button">
                  <Link
                    to="https://www.youtube.com/watch?v=Y-x0efG1seA"
                    className="popup-video"
                  >
                    <img src="/assets/images/play.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default IntroVideo;
