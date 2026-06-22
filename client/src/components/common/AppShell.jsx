import "../../styles/all.css";
import { ClipboardCheck, GraduationCap, LayoutDashboard } from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../../context/AuthContext";

const navigation = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Students", path: "/students", icon: GraduationCap },
  { label: "Attendance", path: "/attendance", icon: ClipboardCheck },
];

const pageNames = {
  "/dashboard": "Dashboard",
  "/students": "Students",
  "/attendance": "Attendance",
};

function Navigation({ className = "" }) {
  return (
    <nav className={className} aria-label="Primary navigation">
      {navigation.map(({ label, path, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === "/dashboard"}
          className={({ isActive }) =>
            `nav-link${isActive ? " nav-link--active" : ""}`
          }
        >
          <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}



function AppShell() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <aside className="sidebar">
        <div className="brand-mark" aria-label="Student Portal">
          <span>SP</span>
          <div>
            <strong>Student Portal</strong>
            <small>Academic workspace</small>
          </div>
        </div>

        <Navigation className="sidebar__nav" />

        <div className="sidebar__footer">
          <div>
            <button
              className="button button--link"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              Logout
            </button>
          </div>
          <div>
            <span className="status-dot" aria-hidden="true" />
            <div>
              <strong>Local workspace</strong>
              <small>API on port 5000</small>
            </div>
          </div>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div>
            <span className="topbar__eyebrow">Student Portal</span>
            <strong>{pageNames[pathname] || "Portal"}</strong>
          </div>
          <div className="profile-mark" aria-label="Portal administrator">
            PA
          </div>
        </header>

        <main id="main-content" className="main-content">
          <Outlet />
        </main>

        <Navigation className="mobile-nav" />
      </div>
    </div>
  );
}

export default AppShell;
