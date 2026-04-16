import React from "react";
import { useParams } from "react-router-dom";
import Header from "../Components/Header";
import FooterTicker from "../Components/FooterTicker";
import FooterLinks from "../Components/FooterLinks";
import FooterUserInfo from "../Components/FooterUserInfo";
import TopLinks from "../Components/TopLinks";
import InfoBar from "../Components/InfoBar";
import WhyChooseUs from "../Components/WhyChooseUs";
import ProductsCard from "../Components/ProductsCard";
import {
  productsData1,
  productsData2,
  productsData3,
} from "../Static/Service.Static";

const Products = () => {
  const { category } = useParams();

  let selectedProducts;
  if (category === "mechanical") {
    selectedProducts = productsData1;
  } else if (category === "electrical") {
    selectedProducts = productsData2;
  } else if (category === "machinery") {
    selectedProducts = productsData3;
  } else {
    return <p>Product category not found</p>;
  }

  return (
    <>
      <TopLinks />
      <Header />
      <div className="page-header parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="page-header-box">
                <h1 className="text-anime">
                  {category.charAt(0).toUpperCase() + category.slice(1)}{" "}
                  Products
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-services">
        <div className="container">
          <div className="row">
            {selectedProducts.map((item) => (
              <div className="col-md-4" key={item.id}>
                <ProductsCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <InfoBar />
      <WhyChooseUs />
      <FooterTicker />
      <footer className="main-footer">
        <FooterUserInfo />
        <FooterLinks />
      </footer>
    </>
  );
};

export default Products;
