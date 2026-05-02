import React from "react";
import Navbar from "./Navbar/Navbar";
import Sidebar from "./Sidebar/Sidebar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <Navbar role="Super Admin"></Navbar>
      <div className="row">
        <div className="col-3">
          <Sidebar></Sidebar>
        </div>
        <main className="col-9">
          <Outlet></Outlet>
        </main>
      </div>
    </div>
  );
}
