import { Link, NavLink, useLocation } from "react-router-dom";
import "./NavStyles.css";

export default function NavBar() {
  const location = useLocation();
  return (
    <nav>
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "selected" : "")}
      >
        Home
      </NavLink>
      <NavLink
        to="/contact"
        className={({ isActive }) => (isActive ? "selected" : "")}
      >
        Contact
      </NavLink>
      <NavLink
        to="/post"
        className={({ isActive }) => (isActive ? "selected" : "")}
      >
        Post
      </NavLink>
    </nav>
  );
}
