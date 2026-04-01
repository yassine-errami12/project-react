import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <header className="border flex">
      <div className="logo">
        <h1>YASSINE</h1>
      </div>
      <div className="menu">
        <ul className="list">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/heroSection">HeroSection</Link>
          </li>
          <li>
            <Link to="/seviceCard">SeviceCard</Link>
          </li>
          <li>
            <Link to="/teamCard">TeamCard</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/footer">Footer</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
