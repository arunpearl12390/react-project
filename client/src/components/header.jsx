import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { Link } from "react-router-dom";


function Header() {
  const { cart } = useContext(StoreContext);

const totalItems = cart.reduce(
  (total, item) => total + item.quantity,
  0
);
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        
        {/* Logo / Brand */}
        <Link className="navbar-brand" to="/">
          MyWebsite
        </Link>

        {/* Toggle Button (Mobile View) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>
            <li>
              <Link to="/cart" className="nav-link position-relative">
                🛒 Cart

                {totalItems > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  >
                    {totalItems}
                  </span>
                )}
              </Link>
            </li>
            
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Header;
