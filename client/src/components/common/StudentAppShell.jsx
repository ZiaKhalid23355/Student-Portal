import "../../styles/all.css";

import {
LayoutDashboard,
BookOpen,
ClipboardCheck,
User,
} from "lucide-react";

import {
NavLink,
Outlet,
useLocation,
useNavigate,
} from "react-router-dom";

import { useContext } from "react";
import AuthContext from "../../context/AuthContext";

const navigation = [
{
label: "Dashboard",
path: "/student/dashboard",
icon: LayoutDashboard,
},

{
  label: "Profile",
  path: "/student/profile",
  icon: User,
}
,
];

const pageNames = {
"/student/dashboard": "Dashboard",
"/student/profile": "My Profile",}
;

function Navigation({ className = "" }) {
return ( <nav
   className={className}
   aria-label="Student navigation"
 >
{navigation.map(
({ label, path, icon: Icon }) => (
<NavLink
key={path}
to={path}
end
className={({ isActive }) =>
`nav-link${
                isActive
                  ? " nav-link--active"
                  : ""
              }`
}
> <Icon
           size={20}
           strokeWidth={1.8}
           aria-hidden="true"
         />

        <span>{label}</span>
      </NavLink>
    )
  )}
</nav>

);
}

function StudentAppShell() {
const { pathname } = useLocation();

const navigate = useNavigate();

const { logout } =
useContext(AuthContext);

return ( <div className="app-shell"> <a
     className="skip-link"
     href="#main-content"
   >
Skip to content </a>

  <aside className="sidebar">
    <div
      className="brand-mark"
      aria-label="Student Portal"
    >
      <span>SP</span>

      <div>
        <strong>Student Portal</strong>

        <small>
          Student Workspace
        </small>
      </div>
    </div>

    <Navigation className="sidebar__nav" />

    <div className="sidebar__footer">
      <div>
        <button
          className="button button--link"
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Logout
        </button>
      </div>

      <div>
        <span
          className="status-dot"
          aria-hidden="true"
        />

        <div>
          <strong>Student Access</strong>

          <small>
            Academic Portal
          </small>
        </div>
      </div>
    </div>
  </aside>

  <div className="workspace">
    <header className="topbar">
      <div>
        <span className="topbar__eyebrow">
          Student Portal
        </span>

        <strong>
          {pageNames[pathname] ||
            "Student Portal"}
        </strong>
      </div>

      <div
        className="profile-mark"
        aria-label="Student"
      >
        ST
      </div>
    </header>

    <main
      id="main-content"
      className="main-content"
    >
      <Outlet />
    </main>

    <Navigation className="mobile-nav" />
  </div>
</div>

);
}

export default StudentAppShell;
