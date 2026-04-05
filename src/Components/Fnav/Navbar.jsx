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
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/service">Sevice Card</Link>
          </li>
          
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/drop">Drop</Link>
          </li>
         
        </ul>
      </div>
    </header>
  );
}
