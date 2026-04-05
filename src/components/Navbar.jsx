import { NavLink } from "react-router-dom";
import profile from "../assets/profile.png";

const Navbar = () => {
  return (
    <nav>
      <div></div>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/portfolio">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        {/* FOTO PROFILE */}
        <img src={profile} alt="profile" className="nav-profile" />
      </div>
    </nav>
  );
};

export default Navbar;