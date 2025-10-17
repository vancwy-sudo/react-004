import { Link } from "react-router-dom";

function Header() {
  return (
    <div>
      <ul>
        <lid>
          <Link to="/">Home</Link>
        </lid>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
    </div>
  );
}

export default Header;
