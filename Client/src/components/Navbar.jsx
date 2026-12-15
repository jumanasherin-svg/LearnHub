
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <Link to="/">LearnHub</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/courses">Explore Courses</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/register" className="signup-btn">
          Sign Up
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
