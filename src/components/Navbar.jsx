import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo"> Dashboard</h2>
      <div className="links">
        <Link to="/">Weather</Link>
        <Link to="/news">Countries</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/jokes">Jokes</Link>
        <Link to="/users">Users</Link>
      </div>
    </nav>
  );
}

export default Navbar;