import React from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import {
  productsData1,
  productsData2,
  productsData3,
} from "../Static/Service.Static";
import Header from "../Components/Header";
import FooterTicker from "../Components/FooterTicker";
import FooterLinks from "../Components/FooterLinks";
import FooterUserInfo from "../Components/FooterUserInfo";
import TopLinks from "../Components/TopLinks";

const ProductsDetail = () => {
  const { id } = useParams();

  const combinedProductsData = [
    ...productsData1,
    ...productsData2,
    ...productsData3,
  ];

  const item = combinedProductsData.find((item) => item.id === parseInt(id));

  if (!item) {
    return <div>Product not found.</div>;
  }

  // Filter products based on the selected product's category
  const filteredProducts = combinedProductsData.filter(
    (product) => product.category === item.category
  );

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
              <div className="service-sidebar">
                <div className="services-list-box wow fadeInUp">
                  <ul>
                    {filteredProducts.map((product) => (
                      <li key={product.id}>
                        <Link to={`/ProductsDetail/${product.id}`}>
                          {product.heading}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sidebar-cta-box wow fadeInUp">
                  <div className="cta-image">
                    <figure className="image-anime">
                      <img src="/assets/images/service-cta.jpg" alt="" />
                    </figure>
                  </div>

                  <div className="cta-content">
                    <div className="cta-icon">
                      <img src="/assets/images/icon-phone.svg" alt="" />
                    </div>

                    <h3>Get Professional Help</h3>
                    <p>+92-312-7055444</p>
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
                  <h2>Product Information</h2>

                  <p>{item.paragraph}</p>

                  <h2>Scope of Product</h2>

                  <ul>
                    <li>{item.Scope1}</li>
                    <li>{item.Scope2}</li>
                    <li>{item.Scope3}</li>
                  </ul>
                </div>
              </div>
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

export default ProductsDetail;
