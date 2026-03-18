import { useState } from "react";

const Header = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu, e) => {
    e.preventDefault();
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <>
      {/* ================= Top Header ================= */}
      <div className="top-header-area">
        <div className="container">
          <div className="row align-items-center">
            
            <div className="col-lg-6 col-md-6">
              <div className="top-header-info">
                <ul>
                  <li>
                    <i className="bi bi-geo-alt"></i>
                    New market Sandigo - California
                  </li>
                  <li>
                    <i className="bi bi-envelope-open"></i>
                    example@gmail.com
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="top-header-right">
                <div className="top-header-contact">
                  <span>
                    <i className="bi bi-telephone-fill"></i>
                    +123 (4567) 890
                  </span>
                </div>

                <div className="top-header-social-icon">
                  <ul>
                    <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-linkedin-in"></i></a></li>
                    <li><a href="#"><i className="fab fa-pinterest-p"></i></a></li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ================= Desktop Header ================= */}
      <div className="header-area d-none d-lg-block" id="sticky-header">
        <div className="container">
          <div className="row align-items-center">
            
            {/* Logo */}
            <div className="col-lg-3">
              <div className="header-logo">
                <a href="/">
                  <img src="/assets/images/home1/logo.png" alt="logo" />
                </a>
              </div>
            </div>

            {/* Menu */}
            <div className="col-lg-9">
              <div className="header-menu">
                <ul>
                  <li className="menu-item-has-children">
                    <a href="#">
                      Home <i className="fas fa-chevron-down"></i>
                    </a>
                    <ul className="sub-menu">
                      <li><a href="#">Home 1</a></li>
                      <li><a href="#">Home 2</a></li>
                      <li><a href="#">Home 3</a></li>
                    </ul>
                  </li>

                  <li><a href="#">About</a></li>

                  <li className="menu-item-has-children">
                    <a href="#">
                      Service <i className="fas fa-chevron-down"></i>
                    </a>
                    <ul className="sub-menu">
                      <li><a href="#">Service</a></li>
                      <li><a href="#">Service Details</a></li>
                    </ul>
                  </li>

                  <li className="menu-item-has-children">
                    <a href="#">
                      Pages <i className="fas fa-chevron-down"></i>
                    </a>
                    <ul className="sub-menu">
                      <li><a href="#">Project</a></li>
                      <li><a href="#">Team</a></li>
                    </ul>
                  </li>

                  <li><a href="#">Contact</a></li>
                </ul>

                <div className="header-secrch-icon">
                  <a href="#"><i className="bi bi-search"></i></a>
                </div>

                <div className="header-button">
                  <a href="#">Get A Quote</a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ================= Mobile Menu ================= */}
      <div className="mobile-menu-area sticky d-block d-lg-none">
        <div className="mobile-menu">
          <nav className="header-menu">
            <ul className="nav_scroll">

              {/* Home */}
              <li className="menu-item-has-children">
                <a href="#" onClick={(e) => toggleMenu("home", e)}>Home</a>
                {openMenu === "home" && (
                  <ul className="sub-menu">
                    <li><a href="#">Home 1</a></li>
                    <li><a href="#">Home 2</a></li>
                  </ul>
                )}
              </li>

              {/* About */}
              <li><a href="#">About</a></li>

              {/* Service */}
              <li className="menu-item-has-children">
                <a href="#" onClick={(e) => toggleMenu("service", e)}>Service</a>
                {openMenu === "service" && (
                  <ul className="sub-menu">
                    <li><a href="#">Service</a></li>
                    <li><a href="#">Service Details</a></li>
                  </ul>
                )}
              </li>

              {/* Contact */}
              <li><a href="#">Contact</a></li>

            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;