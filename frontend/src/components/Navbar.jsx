import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">

            <NavLink
                to="/"
                className="nav-logo"
            >
                🍔 QuickBite
            </NavLink>

            <div className="nav-links">

                <NavLink to="/">
                    Home
                </NavLink>

                <NavLink to="/restaurants">
                    Restaurants
                </NavLink>

                <NavLink to="/order">
                    Order
                </NavLink>

                <NavLink to="/admin">
                    Admin
                </NavLink>

            </div>

        </nav>
    );
}

export default Navbar;