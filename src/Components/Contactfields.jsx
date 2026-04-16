import React from "react";

const Contactfields = () => {
  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-lg-6 offset-lg-6">
            <div className="contact-form-box">
              <div className="section-title">
                <h3 className="wow fadeInUp">Contact Now</h3>
                <h2 className="text-anime">Get In Touch With Us</h2>
              </div>

              <div className="contact-form wow fadeInUp" data-wow-delay="0.75s">
                <form
                  id="contactForm"
                  action="#"
                  method="POST"
                  data-toggle="validator"
                >
                  <div className="row">
                    <div className="form-group col-md-6 mb-4">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        id="name"
                        placeholder="Name"
                        value="Muhammad Arshad"
                        readOnly
                      />
                      <div className="help-block with-errors"></div>
                    </div>

                    <div className="form-group col-md-6 mb-4">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        id="email"
                        placeholder="Email"
                        value="m.arshad@energytex.com"
                        readOnly
                      />
                      <div className="help-block with-errors"></div>
                    </div>

                    <div className="form-group col-md-6 mb-4">
                      <input
                        type="text"
                        name="phone"
                        className="form-control"
                        id="phone"
                        placeholder="Phone"
                        value="+92-312-7055444"
                        readOnly
                      />
                      <div className="help-block with-errors"></div>
                    </div>
                    {/* <div className="form-group col-md-12 mb-4">
                                                <textarea name="msg" className="form-control" id="msg" rows="4" placeholder="Write a Message" required></textarea>
                                                <div className="help-block with-errors"></div>
                                            </div> */}

                    <div className="col-md-12 text-center">
                      <a href="tel:+923127055444" className="btn-default">
                        Contact Us
                      </a>
                      <div id="msgSubmit" className="h3 text-left hidden"></div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contactfields;
