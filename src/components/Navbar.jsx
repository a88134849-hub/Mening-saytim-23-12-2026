import "../App.css";
import logo from "../assets/logo.jpeg";
import { Link } from "react-router";

import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

export default function Navbar() {
  return (
    <nav>
      <div className="navbarDiv">
        <img src={logo} alt="logo" className="logo" />
        <h2>My Shop</h2>
      </div>
      <div className="navbarDiv">
        <ul>
          <li>
            <Link className="link" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="link" to="/products">
              Products
            </Link>
          </li>
        </ul>
      </div>
      <div className="navbarDiv">
        <SearchIcon />
        <Link className="link" to="/cart">
          <ShoppingCartOutlinedIcon />
        </Link>
      </div>
    </nav>
  );
}
