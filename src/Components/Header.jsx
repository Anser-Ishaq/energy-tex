import React, { useEffect, useState } from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import { productspage } from "../Static/Service.Static";

const Header = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const handleClick = (path) => {
    if (location.pathname === path) {
      window.scrollTo(0, 0);
    } else {
      window.location.href = path; // This will trigger a full page reload
    }
  };
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleMouseEnter = () => setIsDropdownOpen(true);
  const handleMouseLeave = () => setIsDropdownOpen(false);

  return (
    <header className="main-header">
      <div className="header-sticky">
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <Link className="navbar-brand" to="/">
              <img
                src="/assets/images/Logo.png"
                alt="Logo"
                style={{ width: "115px", height: "65px", objectFit: "cover" }}
              />
            </Link>

            <div className="collapse navbar-collapse main-menu">
              <ul className="navbar-nav mr-auto" id="menu">
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/"
                    // onClick={() => handleClick("/")}
                  >
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/Aboutus"
                    // onClick={() => handleClick("/Aboutus")}
                  >
                    About us
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/Servicespage"
                    // onClick={() => handleClick("/Servicespage")}
                  >
                    Services
                  </Link>
                </li>

                <li className="nav-item submenu">
                  <a className="nav-link">Products</a>
                  <ul>
                    {productspage.map((product) => (
                      <li key={product.id} className="nav-item">
                        <Link
                          to={`/products/${product.heading.toLowerCase()}`}
                          className="nav-link"
                          // onClick={() =>
                          //   handleClick(
                          //     `/products/${product.heading.toLowerCase()}`
                          //   )
                          // }
                        >
                          {product.heading}
                        </Link>
                      </li>
                    ))}
                    {/* <li class="nav-item">
                      <Link to="" class="nav-link">
                        Electrical
                      </Link>
                    </li>
                    <li class="nav-item">
                      <Link to="" class="nav-link">
                        Machinery
                      </Link>
                    </li> */}
                  </ul>
                </li>

                {/* ////////////////////////////////////////////// */}
                {/* <li
                  className="nav-item dropdown"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link className="nav-link">Products</Link>
                  {isDropdownOpen && (
                    <ul className="dropdown-menu">
                      {productspage.map((product) => (
                        <li key={product.id} className="dropdown-item">
                          <Link
                            to={`/products/${product.heading.toLowerCase()}`}
                            className="dropdown-link"
                            onClick={() =>
                              handleClick(
                                `/products/${product.heading.toLowerCase()}`
                              )
                            }
                          >
                            {product.heading}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li> */}
                {/* ////////////////////////////////////////////////////////// */}
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/Projectpage"
                    // onClick={() => handleClick("/Projectpage")}
                  >
                    Projects
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/Contactus"
                    // onClick={() => handleClick("/Contactus")}
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="navbar-toggle"></div>
          </div>
        </nav>

        <div className="responsive-menu"></div>
      </div>
    </header>
  );
};

export default Header;
