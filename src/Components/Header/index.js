import React from "react";
import logo from "../../asstes/logo.svg";






function Header() {
    return (
        <header className="header">

            {/* Header Top */}
            <div className="header-top">
                <div className="container-fluid">
                    <div className="contact-info">
                        <span><i className="fas fa-map-marker-alt"></i> 8502 Preston Rd. Ahmedabad, Maine 98380</span>
                        <span><i className="fas fa-envelope"></i> info@barab.com</span>
                        <span><i className="fas fa-clock"></i> Mon to fri - 9am to 5pm</span>
                    </div>
                    <div className="info-right">
                        <span><i className="fas fa-phone-alt"></i> +263 6547 9875</span>
                        <div className="social-icons">
                            <a href="#"><i className="fab fa-facebook-f"></i></a>
                            <a href="#"><i className="fab fa-twitter"></i></a>
                            <a href="#"><i className="fab fa-linkedin-in"></i></a>
                            <a href="#"><i className="fab fa-whatsapp"></i></a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Header Bottom */}
            <div className="header-bottom">
                <div className="container-fluid">
                    <div className="logo">
                        <img src={logo} alt="Barab Logo" />
                    </div>
                    <nav className="nav-menu">
                        <a href="#">Home</a>
                        <a href="#">About</a>
                        <a href="#">Menu</a>
                        <a href="#">Pages</a>
                        <a href="#">Blog</a>
                        <a href="#">Contact</a>
                    </nav>
                    <div className="header-actions">
                        <button className="search-btn"><i className="fas fa-search"></i></button>
                        <button className="cart-btn"><i className="fas fa-shopping-cart"></i><span>0</span></button>
                        <button className="reserve-btn">Reserve a Table</button>
                    </div>
                </div>
            </div>

        </header>
    );
}

export default Header