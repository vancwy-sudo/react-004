import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <div>
      <ul>
        <lid>
          <NavLink
            to="/"
            style={(isActive) => {
              return {
                "font-weight": isActive ? "bold" : "normal",
              };
            }}
          >
            Home
          </NavLink>
        </lid>
        <li>
          <NavLink
            to="/about"
            style={({ isActive }) => {
              return {
                "font-weight": isActive ? "bold" : "normal",
              };
            }}
          >
            About
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Header;
