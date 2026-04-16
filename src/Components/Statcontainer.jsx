import React from "react";

const Statcontainer = () => {
  return (
    <>
      <div className="stat-counter">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="counter-item">
                <div className="counter-icon">
                  <img src="/assets/images/icon-project.svg" alt="" />
                </div>

                <div className="counter-content">
                  <h3>
                    <span className="counter">650</span>+
                  </h3>
                  <p>Project Done</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="counter-item">
                <div className="counter-icon">
                  <img src="/assets/images/icon-happy-clients.svg" alt="" />
                </div>

                <div className="counter-content">
                  <h3>
                    <span className="counter">500</span>+
                  </h3>
                  <p>Happy Clients</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="counter-item">
                <div className="counter-icon">
                  <img src="/assets/images/icon-award.svg" alt="" />
                </div>

                <div className="counter-content">
                  <h3>
                    <span className="counter">340</span>+
                  </h3>
                  <p>Award Winning</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="counter-item">
                <div className="counter-icon">
                  <img src="/assets/images/icon-ratting.svg" alt="" />
                </div>

                <div className="counter-content">
                  <h3>
                    <span className="counter">95</span>%
                  </h3>
                  <p>Rating Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Statcontainer;
