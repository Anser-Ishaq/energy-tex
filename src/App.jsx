import { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Servicespage from "./Pages/Servicespage";
import Home from "./Pages/Home";
import Helpers from "./Config/Helpers";
import ServicesDetail from "./Pages/ServicesDetail";
import Aboutus from "./Pages/Aboutus";
import Contactus from "./Pages/Contactus";
import Projectpage from "./Pages/Projectpage";
import ProjectDetail from "./Pages/ProjectDetail";
import Products from "./Pages/Products";
import ProductsDetail from "./Pages/ProductsDetail";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/ServicesDetail/:id",
      element: <ServicesDetail />,
    },
    {
      path: "/Servicespage",
      element: <Servicespage />,
    },
    {
      path: "/Aboutus",
      element: <Aboutus />,
    },
    {
      path: "/Contactus",
      element: <Contactus />,
    },
    {
      path: "/Projectpage",
      element: <Projectpage />,
    },
    {
      path: "/ProjectDetail/:id",
      element: <ProjectDetail />,
    },
    {
      path: "/products/:category",
      element: <Products />,
    },
    {
      path: "/ProductsDetail/:id",
      element: <ProductsDetail />,
    },
  ]);

  useEffect(() => {
    Helpers.loadScript("/assets/js/jquery-3.7.1.min.js")
      .then(() => Helpers.loadScript("/assets/js/jquery.magnific-popup.min.js"))

      .then(() => Helpers.loadScript("/assets/js/bootstrap.min.js"))
      .then(() => Helpers.loadScript("/assets/js/validator.min.js"))

      .then(() => Helpers.loadScript("/assets/js/jquery.slicknav.js"))

      .then(() => Helpers.loadScript("/assets/js/swiper-bundle.min.js"))

      .then(() => Helpers.loadScript("/assets/js/jquery.waypoints.min.js"))

      // .then(() => Helpers.loadScript("/assets/js/jquery.counterup.min.js"))

      .then(() => Helpers.loadScript("/assets/js/SmoothScroll.js"))
      .then(() => Helpers.loadScript("/assets/js/parallaxie.js"))

      .then(() => Helpers.loadScript("/assets/js/gsap.min.js"))

      .then(() => Helpers.loadScript("/assets/js/magiccursor.js"))

      .then(() => Helpers.loadScript("/assets/js/splitType.js"))

      .then(() => Helpers.loadScript("/assets/js/ScrollTrigger.min.js"))
      .then(() => Helpers.loadScript("/assets/js/wow.js"))
      .then(() => Helpers.loadScript("/assets/js/function.js"))

      .catch((error) => console.error("Script loading failed: ", error));
  }, []);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
