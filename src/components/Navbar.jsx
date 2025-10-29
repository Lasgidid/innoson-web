import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faSearch } from "@fortawesome/free-solid-svg-icons";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Centered Menu */}
        <div className="nav-center">
          <Link to="/" className="nav-logo">
            <img
              src={`${process.env.PUBLIC_URL}/logo.png`}
              alt="Innoson Vehicles"
              className="logo-img"
            />
          </Link>

          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>

            <li>
              <span>
                Cars <FontAwesomeIcon icon={faChevronDown} className="arrow" />
              </span>
              <ul className="dropdown-menu">
                <li><Link to="/caris">INNOSON Caris</Link></li>
                <li><Link to="/connect">INNOSON Connect</Link></li>
              </ul>
            </li>

            <li>
              <span>
                MPV <FontAwesomeIcon icon={faChevronDown} className="arrow" />
              </span>
              <ul className="dropdown-menu">
                <li><Link to="/g20smart">INNOSON G20 Smart</Link></li>
                <li><Link to="/ikenga">INNOSON Ikenga</Link></li>
                <li><Link to="/capa">INNOSON Capa</Link></li>
              </ul>
            </li>

            <li>
              <span>
                PickUp <FontAwesomeIcon icon={faChevronDown} className="arrow" />
              </span>
              <ul className="dropdown-menu">
                <li><Link to="/granite">INNOSON Granite</Link></li>
                <li><Link to="/carrier4wd">INNOSON Carrier 4WD</Link></li>
              </ul>
            </li>

            <li>
              <span>
                SUVs <FontAwesomeIcon icon={faChevronDown} className="arrow" />
              </span>
              <ul className="dropdown-menu">
                <li><Link to="/g80">INNOSON G80</Link></li>
                <li><Link to="/g40">INNOSON G40</Link></li>
                <li><Link to="/g5t">INNOSON G5T</Link></li>
                <li><Link to="/g6t">INNOSON G6T</Link></li>
              </ul>
            </li>

            <li>
              <span>
                Buses <FontAwesomeIcon icon={faChevronDown} className="arrow" />
              </span>
              <ul className="dropdown-menu">
                <li><Link to="/minibus">INNOSON Mini Bus</Link></li>
                <li><Link to="/seriki">INNOSON Seriki</Link></li>
                <li><Link to="/6540">INNOSON 6540</Link></li>
                <li><Link to="/6601">INNOSON 6601</Link></li>
                <li><Link to="/6800">INNOSON 6800</Link></li>
                <li><Link to="/6857">INNOSON 6857</Link></li>
                <li><Link to="/cngbus">INNOSON CNG BUS</Link></li>
              </ul>
            </li>

            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Search at extreme right */}
        <div className="nav-search">
          <input type="text" placeholder="Search..." className="search-input" />
          <button className="search-btn">
            <FontAwesomeIcon icon={faSearch} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
