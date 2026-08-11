import { NavLink, useNavigate } from "react-router-dom";
import { sidebarMenus } from "../config/sidebarMenu";
import { FaSignOutAlt, FaTimes } from "react-icons/fa";
import { firebaseLogout } from "../api/authApi";

import "../styles/Navigation.css";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const menuItems = sidebarMenus[user?.role] || [];

  const handleLogout = async () => {
    try {
      await firebaseLogout();
    } catch (error) {
      console.log("Firebase Logout Error:", error);
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setSidebarOpen(false);

    navigate("/");
  };

  return (
    <>
      {/* =========================================
          MOBILE OVERLAY
      ========================================= */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* =========================================
          SIDEBAR
      ========================================= */}
      <aside
        className={`cdlms-sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >

        {/* =====================================
            BRAND
        ===================================== */}
        <div className="sidebar-brand">

          <div className="sidebar-brand-logo">
            C
          </div>

          <div className="sidebar-brand-text">

            <h2>CDLMS</h2>

            <span>
              {user?.role?.toUpperCase() || "USER"} PORTAL
            </span>

          </div>

          {/* Mobile Close */}
          <button
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTimes />
          </button>

        </div>


        {/* =====================================
            USER MINI PROFILE
        ===================================== */}
        <div className="sidebar-user">

          <div className="sidebar-user-avatar">
            {user?.name
              ? user.name.charAt(0).toUpperCase()
              : "U"}
          </div>

          <div className="sidebar-user-info">

            <h6>
              {user?.name || "Student"}
            </h6>

            <span>
              {user?.role || "student"}
            </span>

          </div>

          <span className="sidebar-online-dot"></span>

        </div>


        {/* =====================================
            NAVIGATION
        ===================================== */}
        <div className="sidebar-section-title">
          MAIN MENU
        </div>

        <nav className="sidebar-navigation">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => {
                  setSidebarOpen(false);
                }}
                className={({ isActive }) =>
                  `sidebar-link ${
                    isActive ? "sidebar-link-active" : ""
                  }`
                }
              >

                <span className="sidebar-link-icon">
                  <Icon />
                </span>

                <span className="sidebar-link-text">
                  {item.name}
                </span>

                <span className="sidebar-link-arrow">
                  →
                </span>

              </NavLink>
            );

          })}

        </nav>


        {/* =====================================
            SIDEBAR FOOTER
        ===================================== */}
        <div className="sidebar-footer">

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >

            <span className="sidebar-logout-icon">
              <FaSignOutAlt />
            </span>

            <span>
              Logout
            </span>

          </button>

          <div className="sidebar-footer-text">
            Campus Duty Leave Management
          </div>

          <div className="sidebar-version">
            v1.0.0
          </div>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;