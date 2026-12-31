import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import "./Layout.css";

const Layout = () => (
  <div className="Layout">
    {/* The page itself, in a wrapper of its own so the zoom into the monitor
        (V1Screen.js) can scale all of it */}
    <div className="Layout-page">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  </div>
);

export default Layout;
