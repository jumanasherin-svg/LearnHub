
import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        💜 LearnHub
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav className="sidebar-links">
        <NavLink to="/dashboard">
          🏠 Dashboard
        </NavLink>

        <NavLink to="/my-courses">
          📚 My Courses
        </NavLink>

        <NavLink to="/courses">
          🔍 Explore Courses
        </NavLink>

        <NavLink to="/profile">
          👤 My Profile
        </NavLink>

        <NavLink to="/settings">
          ⚙️ Settings
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/login">
          🚪 Logout
        </NavLink>
      </div>

    </aside>
  );
}

export default Sidebar;
