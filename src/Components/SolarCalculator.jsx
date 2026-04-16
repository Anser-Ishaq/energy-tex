import React from "react";

const SolarCalculator = () => {
  return (
    <>
      <div className="solarcalculator">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="calculator-box wow fadeInUp">
                <div className="row">
                  <div className="col-lg-5">
                    <div className="section-title">
                      <h3>Solar Calculator</h3>
                      <h2>Your Solar Savings Calculator</h2>
                    </div>
                  </div>

                  <div className="col-lg-7">
                    <div className="solar-form">
                      <form
                        id="solarForm"
                        action="#"
                        method="POST"
                        data-toggle="validator"
                      >
                        <div className="row">
                          <div className="form-group col-md-6 mb-3">
                            <select
                              name="category"
                              className="form-control"
                              id="category"
                              required
                            >
                              <option value="">Category</option>
                              <option>Residential</option>
                              <option>Commercial</option>
                            </select>
                            <div className="help-block with-errors"></div>
                          </div>

                          <div className="form-group col-md-6 mb-3">
                            <input
                              type="text"
                              name="name"
                              className="form-control"
                              id="name"
                              placeholder="Full Name"
                              required
                            />
                            <div className="help-block with-errors"></div>
                          </div>

                          <div className="form-group col-md-6 mb-3">
                            <input
                              type="email"
                              name="email"
                              className="form-control"
                              id="email"
                              placeholder="Email"
                              required
                            />
                            <div className="help-block with-errors"></div>
                          </div>

                          <div className="form-group col-md-6 mb-3">
                            <input
                              type="text"
                              name="phone"
                              className="form-control"
                              id="phone"
                              placeholder="Phone"
                              required
                            />
                            <div className="help-block with-errors"></div>
                          </div>

                          <div className="form-group col-md-6 mb-3">
                            <input
                              type="text"
                              name="bill"
                              className="form-control"
                              id="bill"
                              placeholder="our Average Monthly Bill?"
                              required
                            />
                            <div className="help-block with-errors"></div>
                          </div>

                          <div className="form-group col-md-6 mb-3">
                            <input
                              type="text"
                              name="capacity"
                              className="form-control"
                              id="capacity"
                              placeholder="Required Solar Plant Capacity (in kW)"
                              required
                            />
                            <div className="help-block with-errors"></div>
                          </div>

                          <div className="col-md-12">
                            <button type="submit" className="btn-default">
                              Calculate
                            </button>
                            <div
                              id="msgSubmit"
                              className="h3 text-left hidden"
                            ></div>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SolarCalculator;
