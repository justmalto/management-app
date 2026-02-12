import React from "react";
import { Link, useLocation } from "react-router-dom";

import "./sidebar.css";

import ActionTrackerIcon from "../assets/ati.png";
import prdIcon from "../assets/prod.png";
import DDSIcon from "../assets/DDS.png";
import logo from "../assets/logo.png";
import dasbicon from "../assets/dashb.png";
import pfp from "../assets/pfp.png"


const Sidebar = () => {

  const location = useLocation();

  return (
    <div className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <img
          src={logo}
          alt="Tata Electronics"
          className="sidebar-logo-img"
        />
      </div>


      {/* Menu */}

      <div className="sidebar-menu">

        <Link
          to="/"
          className={`menu-item ${location.pathname === "/" ? "active" : ""}`}
        >
          <img src={dasbicon} />
          Dashboard
        </Link>


        <Link
          to="/production"
          className={`menu-item ${location.pathname === "/production" ? "active" : ""}`}
        >
          <img src={prdIcon} />
          Production
        </Link>


        <Link
          to="/dds"
          className={`menu-item ${location.pathname === "/dds" ? "active" : ""}`}
        >
          <img src={DDSIcon} />
          DDS
        </Link>


        <Link
          to="/action-tracker"
          className={`menu-item ${location.pathname === "/action-tracker" ? "active" : ""}`}
        >
          <img src={ActionTrackerIcon} />
          Action Tracker
        </Link>

      </div>


      {/* Logout */}
      <div className="sidebar-logout">
        <img src={pfp} className="profilelogo"/> Josh White
      </div>

      <div className="sidebar-logout">
        ⟳ Log Out
      </div>

    </div>
  );

};

export default Sidebar;
