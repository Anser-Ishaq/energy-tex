import React from "react";

const Faqs = () => {
  return (
    <>
      <div className="faq-box">
        <h2 className="text-anime">Frequently Asked Questions</h2>

        <div className="faq-accordion">
          <div className="accordion" id="faq_accordion">
            <div className="accordion-item">
              <h2 className="accordion-header" id="heading1">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse1"
                  aria-expanded="true"
                  aria-controls="collapse1"
                >
                  Understanding Renewable Energy: A Beginners Guide ?
                </button>
              </h2>

              <div
                id="collapse1"
                className="accordion-collapse collapse show"
                aria-labelledby="heading1"
                data-bs-parent="#faq_accordion"
              >
                <div className="accordion-body">
                  <p>
                    Renewable energy refers to energy sourced from natural
                    processes that are continuously replenished, such as
                    sunlight, wind, and water. This beginner's guide covers key
                    concepts, benefits, and how it contributes to a sustainable
                    future.
                  </p>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="heading2">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse2"
                  aria-expanded="true"
                  aria-controls="collapse2"
                >
                  The Basics of Tidal and Wave Energy?
                </button>
              </h2>

              <div
                id="collapse2"
                className="accordion-collapse collapse"
                aria-labelledby="heading2"
                data-bs-parent="#faq_accordion"
              >
                <div className="accordion-body">
                  <p>
                    Tidal and wave energy harness the power of ocean currents
                    and surface waves to generate electricity. This guide covers
                    fundamental principles, technologies, and the potential
                    benefits of these renewable energy sources.
                  </p>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="heading3">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse3"
                  aria-expanded="true"
                  aria-controls="collapse3"
                >
                  Educating for a Sustainable Future?
                </button>
              </h2>

              <div
                id="collapse3"
                className="accordion-collapse collapse"
                aria-labelledby="heading3"
                data-bs-parent="#faq_accordion"
              >
                <div className="accordion-body">
                  <p>
                    Educating for a sustainable future involves teaching
                    principles of sustainability and environmental stewardship
                    to inspire responsible action. This approach empowers
                    individuals to make informed decisions that benefit both
                    society and the planet.
                  </p>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="heading4">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse4"
                  aria-expanded="true"
                  aria-controls="collapse4"
                >
                  Staying Informed: Resources and Further Reading on Renewable
                  Energy?
                </button>
              </h2>

              <div
                id="collapse4"
                className="accordion-collapse collapse"
                aria-labelledby="heading4"
                data-bs-parent="#faq_accordion"
              >
                <div className="accordion-body">
                  <p>
                    Staying informed about renewable energy involves exploring
                    various resources, including articles, books, and websites
                    dedicated to the topic. This guide offers recommendations
                    for further reading to deepen your understanding and keep up
                    with industry developments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faqs;
