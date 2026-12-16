
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ResumeAI
      </Link>

      <div className="nav-links">
        <Link to="/">Analyze Resume</Link>
        <Link to="/history">History</Link>
      </div>
    </nav>
  );
}

export default Navbar;
