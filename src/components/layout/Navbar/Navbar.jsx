import Logo from "../../../assets/axis-logo.png";
import Style from "./Navbar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/free-solid-svg-icons";
////// child component
////// receive data from parent
//////////// READ ONLY    ????  CANt CHANGE THE data
export default function Navbar({role}) {
  return (
    <>
      <nav className="d-flex justify-content-between align-items-center height-[200px]">
        <div className="d-flex px-4">
          <img className={Style.navLogo} src={Logo} alt="Axis Logo" />
        </div>

        <div className="d-flex gap-3 mx-4">
         <h3> <FontAwesomeIcon icon={faBell} /> </h3>
         <h3>{role}</h3> 
          {/* <a href="/">Home</a>
    <a href="/products">Products</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a> */}
          {/* <div className="d-flex gap-3">
          <Link name="home" href="/"/>
          <Link name="products" href="/products"/>
          <Link name="about" href="/about"/>
          <Link name="contact" href="/contact"/>
          </div> */}
        </div>
      </nav>
    </>
  );
}
