import { useEffect, useRef, useState } from "react";
import {
  FaBell,
  FaUserCircle,
  FaBars,
  FaChevronDown,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import "../styles/dashboardTheme.css";

import { useNavigate } from "react-router-dom";

import {
  getUpcomingEvents,
  getLatestEvents,
} from "../api/eventApi";

import "../styles/Navigation.css";

function Navbar({ setSidebarOpen }) {
  const navigate = useNavigate();

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [showProfileMenu, setShowProfileMenu] =
    useState(false);

  const [upcomingEvents, setUpcomingEvents] =
    useState([]);

  const [latestEvents, setLatestEvents] =
    useState([]);

  /* =========================================
     REFRESH USER DATA
  ========================================= */

  useEffect(() => {
    const handleStorage = () => {
      setUser(
        JSON.parse(localStorage.getItem("user"))
      );
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);

  /* =========================================
     FETCH NOTIFICATIONS
  ========================================= */

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const [
        upcomingResponse,
        latestResponse,
      ] = await Promise.all([
        getUpcomingEvents(),
        getLatestEvents(),
      ]);

      setUpcomingEvents(
        upcomingResponse.data.data || []
      );

      setLatestEvents(
        latestResponse.data.data || []
      );
    } catch (error) {
      console.log(
        "Notification Error:",
        error
      );
    }
  };

  /* =========================================
     CLOSE DROPDOWNS ON OUTSIDE CLICK
  ========================================= */

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(
          event.target
        )
      ) {
        setShowNotifications(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(
          event.target
        )
      ) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  /* =========================================
     LOGOUT
  ========================================= */

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setShowProfileMenu(false);

    navigate("/");
  };

  /* =========================================
     DATE FORMAT
  ========================================= */

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  /* =========================================
     DAYS REMAINING
  ========================================= */

  const getDaysRemaining = (startDate) => {
    if (!startDate) return 0;

    const today = new Date();
    const start = new Date(startDate);

    today.setHours(0, 0, 0, 0);
    start.setHours(0, 0, 0, 0);

    const difference =
      start.getTime() - today.getTime();

    return Math.ceil(
      difference /
        (1000 * 60 * 60 * 24)
    );
  };

  const notificationCount =
    upcomingEvents.length;

  /* =========================================
     NAVBAR
  ========================================= */

  return (
    <header className="cdlms-navbar">

      {/* =====================================
          LEFT SIDE
      ===================================== */}

      <div className="navbar-left">

        {/* MOBILE MENU */}
        <button
          type="button"
          className="navbar-menu-btn"
          onClick={() =>
            setSidebarOpen((prev) => !prev)
          }
          aria-label="Toggle sidebar"
        >
          <FaBars />
        </button>

        {/* BRAND */}
        <div
          className="navbar-brand"
          onClick={() => navigate("/")}
        >
          <div className="navbar-brand-icon">
            C
          </div>

          <div className="navbar-brand-content">
            <h4>CDLMS</h4>

            <span>
              Campus Management
            </span>
          </div>
        </div>
      </div>

      {/* =====================================
          RIGHT SIDE
      ===================================== */}

      <div className="navbar-right">

        {/* ===================================
            NOTIFICATIONS
        =================================== */}

        <div
          className="navbar-notification-wrapper"
          ref={notificationRef}
        >
          <button
            type="button"
            className={`navbar-icon-btn ${
              showNotifications
                ? "navbar-icon-btn-active"
                : ""
            }`}
            onClick={() => {
              setShowNotifications(
                (prev) => !prev
              );

              setShowProfileMenu(false);
            }}
            aria-label="Notifications"
          >
            <FaBell />

            {notificationCount > 0 && (
              <span className="notification-count">
                {notificationCount > 9
                  ? "9+"
                  : notificationCount}
              </span>
            )}
          </button>

          {/* NOTIFICATION DROPDOWN */}

          {showNotifications && (
            <div className="notification-dropdown">

              {/* Header */}

              <div className="notification-header">

                <div>
                  <h5>
                    Notifications
                  </h5>

                  <span>
                    Stay updated with campus
                    events
                  </span>
                </div>

                <span className="notification-total">
                  {notificationCount}
                </span>
              </div>

              {/* UPCOMING EVENTS */}

              <div className="notification-section">

                <div className="notification-section-title">
                  <span className="notification-title-icon">
                    <FaCalendarAlt />
                  </span>

                  <span>
                    Upcoming Events
                  </span>
                </div>

                {upcomingEvents.length === 0 ? (
                  <div className="notification-empty">
                    <FaCalendarAlt />

                    <span>
                      No upcoming events.
                    </span>
                  </div>
                ) : (
                  upcomingEvents.map(
                    (event) => {
                      const days =
                        getDaysRemaining(
                          event.startDate
                        );

                      return (
                        <div
                          key={event._id}
                          className="notification-event"
                        >

                          <div className="notification-event-icon">
                            <FaCalendarAlt />
                          </div>

                          <div className="notification-event-content">

                            <strong>
                              {event.eventName}
                            </strong>

                            {/* DATE */}

                            <div className="notification-event-detail">
                              <FaCalendarAlt />

                              <span>
                                {formatDate(
                                  event.startDate
                                )}

                                {" - "}

                                {formatDate(
                                  event.endDate
                                )}
                              </span>
                            </div>

                            {/* VENUE */}

                            <div className="notification-event-detail">
                              <FaMapMarkerAlt />

                              <span>
                                {event.venue ||
                                  "Venue not specified"}
                              </span>
                            </div>

                            {/* DAYS */}

                            <span
                              className={
                                days <= 0
                                  ? "event-badge event-today"
                                  : "event-badge"
                              }
                            >
                              <FaClock />

                              <span>
                                {days <= 0
                                  ? "Starts Today"
                                  : `${days} days remaining`}
                              </span>
                            </span>

                          </div>
                        </div>
                      );
                    }
                  )
                )}
              </div>

              {/* LATEST EVENTS */}

              <div className="notification-section latest-events-section">

                <div className="notification-section-title latest-title">

                  <span className="notification-title-icon latest-icon">
                    <FaClock />
                  </span>

                  <span>
                    Latest Events
                  </span>

                </div>

                {latestEvents.length === 0 ? (
                  <div className="notification-empty">
                    <FaClock />

                    <span>
                      No events found.
                    </span>
                  </div>
                ) : (
                  latestEvents
                    .slice(0, 5)
                    .map((event) => (
                      <div
                        key={event._id}
                        className="latest-event"
                      >
                        <strong>
                          {event.eventName}
                        </strong>

                        <span>
                          Created{" "}
                          {formatDate(
                            event.createdAt
                          )}
                        </span>
                      </div>
                    ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* ===================================
            PROFILE
        =================================== */}

        <div
          className="navbar-profile-wrapper"
          ref={profileRef}
        >
          <button
            type="button"
            className={`navbar-profile ${
              showProfileMenu
                ? "navbar-profile-active"
                : ""
            }`}
            onClick={() => {
              setShowProfileMenu(
                (prev) => !prev
              );

              setShowNotifications(false);
            }}
            aria-label="User profile menu"
          >

            {/* USER ICON */}

            <span className="navbar-profile-icon">
              <FaUserCircle />
            </span>

            {/* USER INFORMATION */}

            <div className="navbar-profile-info">

              <strong>
                {user?.name || "User"}
              </strong>

              <span>
                {user?.role || "Student"}
              </span>

            </div>

            {/* CHEVRON */}

            <FaChevronDown
              className={`profile-chevron ${
                showProfileMenu
                  ? "rotate"
                  : ""
              }`}
            />

          </button>

          {/* PROFILE DROPDOWN */}

          {showProfileMenu && (
            <div className="profile-dropdown">

              {/* PROFILE */}

              <button
                type="button"
                className="profile-menu-item"
                onClick={() => {
                  navigate("/profile");
                  setShowProfileMenu(false);
                }}
              >
                <span className="profile-menu-icon">
                  <FaUser />
                </span>

                <span>
                  My Profile
                </span>
              </button>

              {/* SETTINGS */}

              <button
                type="button"
                className="profile-menu-item"
                onClick={() => {
                  navigate("/settings");
                  setShowProfileMenu(false);
                }}
              >
                <span className="profile-menu-icon">
                  <FaCog />
                </span>

                <span>
                  Settings
                </span>
              </button>

              <div className="profile-dropdown-divider" />

              {/* LOGOUT */}

              <button
                type="button"
                className="profile-menu-item profile-logout"
                onClick={handleLogout}
              >
                <span className="profile-menu-icon">
                  <FaSignOutAlt />
                </span>

                <span>
                  Logout
                </span>
              </button>

            </div>
          )}
        </div>

        {/* ===================================
            DESKTOP LOGOUT
        =================================== */}

        <button
          type="button"
          className="navbar-logout-btn"
          onClick={handleLogout}
        >
          <FaSignOutAlt />

          <span>
            Logout
          </span>
        </button>

      </div>
    </header>
  );
}

export default Navbar;