import React from "react";

const Preloader = () => {
  return (
    <>
      <div className="preloader">
        <div className="loading-container">
          <div className="loading"></div>
          <div id="loading-icon">
            <img
              src="/assets/images/preloader.png"
              alt=""
              style={{ width: "200px", height: "90px" }}
            />
          </div>
        </div>
      </div>

      <div id="magic-cursor">
        <div id="ball"></div>
      </div>
    </>
  );
};

export default Preloader;
