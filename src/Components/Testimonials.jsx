import React from "react";

const Testimonials = () => {
  return (
    <>
      <div className="testimonials">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title">
                <h3 className="wow fadeInUp">Testimonials</h3>
                <h2 className="text-anime">Words From Our Customer</h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-12">
              <div className="testimonial-slider">
                <div className="swiper">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <div className="testimonial-item">
                        <div className="testimonial-header">
                          <div className="testimonial-author-img">
                            <figure className="image-anime">
                              <img src="/assets/images/author-1.jpg" alt="" />
                            </figure>

                            <div className="icon-quote">
                              <img src="/assets/images/icon-quote.svg" alt="" />
                            </div>
                          </div>

                          <h2>John Doe</h2>
                          <p>(Customer)</p>

                          <div className="testimonial-rating">
                            <img src="/assets/images/icon-star.svg" alt="" />
                          </div>
                        </div>

                        <div className="testimonial-body">
                          <p>
                            Sed ut perspiciatis unde omnis iste natus error sit
                            voluptatem accusantium doloremque laudantium, totam
                            rem aperiam, eaque ipsa quae ab illo inventore
                            veritatis et quasi architecto beatae vitae dicta
                            sunt explicabo.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="swiper-slide">
                      <div className="testimonial-item">
                        <div className="testimonial-header">
                          <div className="testimonial-author-img">
                            <figure className="image-anime">
                              <img src="/assets/images/author-2.jpg" alt="" />
                            </figure>

                            <div className="icon-quote">
                              <img src="/assets/images/icon-quote.svg" alt="" />
                            </div>
                          </div>

                          <h2>Arita Benson</h2>
                          <p>(Customer)</p>

                          <div className="testimonial-rating">
                            <img src="/assets/images/icon-star.svg" alt="" />
                          </div>
                        </div>

                        <div className="testimonial-body">
                          <p>
                            Sed ut perspiciatis unde omnis iste natus error sit
                            voluptatem accusantium doloremque laudantium, totam
                            rem aperiam, eaque ipsa quae ab illo inventore
                            veritatis et quasi architecto beatae vitae dicta
                            sunt explicabo.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="swiper-slide">
                      <div className="testimonial-item">
                        <div className="testimonial-header">
                          <div className="testimonial-author-img">
                            <figure className="image-anime">
                              <img src="/assets/images/author-3.jpg" alt="" />
                            </figure>

                            <div className="icon-quote">
                              <img src="/assets/images/icon-quote.svg" alt="" />
                            </div>
                          </div>

                          <h2>W. S. Gilbert</h2>
                          <p>(Customer)</p>

                          <div className="testimonial-rating">
                            <img src="/assets/images/icon-star.svg" alt="" />
                          </div>
                        </div>

                        <div className="testimonial-body">
                          <p>
                            Sed ut perspiciatis unde omnis iste natus error sit
                            voluptatem accusantium doloremque laudantium, totam
                            rem aperiam, eaque ipsa quae ab illo inventore
                            veritatis et quasi architecto beatae vitae dicta
                            sunt explicabo.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="swiper-slide">
                      <div className="testimonial-item">
                        <div className="testimonial-header">
                          <div className="testimonial-author-img">
                            <figure className="image-anime">
                              <img src="/assets/images/author-2.jpg" alt="" />
                            </figure>

                            <div className="icon-quote">
                              <img src="/assets/images/icon-quote.svg" alt="" />
                            </div>
                          </div>

                          <h2>Arita Benson</h2>
                          <p>(Customer)</p>

                          <div className="testimonial-rating">
                            <img src="/assets/images/icon-star.svg" alt="" />
                          </div>
                        </div>

                        <div className="testimonial-body">
                          <p>
                            Sed ut perspiciatis unde omnis iste natus error sit
                            voluptatem accusantium doloremque laudantium, totam
                            rem aperiam, eaque ipsa quae ab illo inventore
                            veritatis et quasi architecto beatae vitae dicta
                            sunt explicabo.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="swiper-pagination"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonials;
