import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import CategoryFilter from "../components/CategoryFilter"; // Adjust path

function MainLyout() {
  return (
    <div className="container-fluid px-0 w-100">
      {/* Navbar Row */}
      <div className="row bg-primary sticky-top m-0" style={{ zIndex: 1020 }}>
        <Navbar />
      </div>

      {/* Filter Row */}
      <div className="row m-0 sticky-top" style={{ top: "56px", zIndex: 1010 }}>
        <CategoryFilter />
      </div>

      {/* Main Content Row */}
      <div className="row mt-4 m-0">
        <div className="col">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default MainLyout;
