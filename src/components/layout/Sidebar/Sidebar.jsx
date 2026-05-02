import React from "react";
import Style from "./Sidebar.module.css";
import { NavLink } from "react-router-dom";


export default function Sidebar() {
  return (
    <aside className={`container ${Style.sidebar}`}>
      <div>
        <ul className="text-white d-flex flex-column gap-3 py-3 vh-100">
          <li className="text-decoration-none">
            <NavLink to="/users">USERS</NavLink>
          </li>
          <li className="text-decoration-none">
            <NavLink to="/developers">DEVELOPERS MANAGEMENT</NavLink>
          </li>
          <li className="text-decoration-none">
            <a className="text-white text-decoration-none my-2" href="">
              WEBSITE CMS
            </a>
          </li>
          <li className="text-decoration-none">
            <a className="text-white text-decoration-none my-2" href="">
              LIVECHAT
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
