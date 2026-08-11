import { useEffect, useRef, useState } from "react";
import {
  FaBell,
  FaUserCircle,
  FaBars,
  FaChevronDown,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import {
  getUpcomingEvents,
  getLatestEvents,
} from "../api/eventApi";

import "../styles/Navigation.css";

function Navbar({ setSidebarOpen }) {

  const navigate = useNavigate();

  const notificationRef = useRef(null);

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

    window.addEventListener(
      "storage",
      handleStorage
    );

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
     CLOSE DROPDOWNS OUTSIDE CLICK
  ========================================= */

  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {

        setShowNotifications(false);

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

    navigate("/");

  };


  /* =========================================
     DATE FORMAT
  ========================================= */

  const formatDate = (date) => {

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


  return (

    <header className="cdlms-navbar">

      <div className="navbar-left">

        {/* MOBILE MENU */}
        <button
          className="navbar-menu-btn"
          onClick={() =>
            setSidebarOpen((prev) => !prev)
          }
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

          <div>

            <h4>
              CDLMS
            </h4>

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
            className="navbar-icon-btn"
            onClick={() =>
              setShowNotifications(
                (prev) => !prev
              )
            }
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


          {/* Notification Dropdown */}

          {showNotifications && (

            <div className="notification-dropdown">

              {/* Header */}

              <div className="notification-header">

                <div>

                  <h5>
                    Notifications
                  </h5>

                  <span>
                    Stay updated with campus events
                  </span>

                </div>

                <span className="notification-total">
                  {notificationCount}
                </span>

              </div>


              {/* Upcoming */}

              <div className="notification-section">

                <div className="notification-section-title">

                  <FaCalendarAlt />

                  Upcoming Events

                </div>


                {upcomingEvents.length === 0 ? (

                  <div className="notification-empty">

                    No upcoming events.

                  </div>

                ) : (

                  upcomingEvents.map((event) => {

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

                          <div className="notification-event-detail">

                            <FaCalendarAlt />

                            {formatDate(
                              event.startDate
                            )}

                            {" - "}

                            {formatDate(
                              event.endDate
                            )}

                          </div>

                          <div className="notification-event-detail">

                            <FaMapMarkerAlt />

                            {event.venue ||
                              "Venue not specified"}

                          </div>


                          <span
                            className={
                              days <= 0
                                ? "event-badge event-today"
                                : "event-badge"
                            }
                          >

                            <FaClock />

                            {days <= 0
                              ? "Starts Today"
                              : `${days} days remaining`}

                          </span>

                        </div>

                      </div>

                    );

                  })

                )}

              </div>


              {/* Latest Events */}

              <div className="notification-section">

                <div className="notification-section-title latest-title">

                  <FaClock />

                  Latest Events

                </div>


                {latestEvents.length === 0 ? (

                  <div className="notification-empty">

                    No events found.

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

        <div className="navbar-profile-wrapper">

          <button
            className="navbar-profile"
            onClick={() =>
              setShowProfileMenu(
                (prev) => !prev
              )
            }
          >

            <FaUserCircle />

            <div className="navbar-profile-info">

              <strong>
                {user?.name || "User"}
              </strong>

              <span>
                {user?.role || "Student"}
              </span>

            </div>

            <FaChevronDown
              className={`profile-chevron ${
                showProfileMenu
                  ? "rotate"
                  : ""
              }`}
            />

          </button>


          {showProfileMenu && (

            <div className="profile-dropdown">

              <button
                onClick={() => {
                  navigate("/profile");
                  setShowProfileMenu(false);
                }}
              >
                My Profile
              </button>

              <button
                onClick={() => {
                  navigate("/settings");
                  setShowProfileMenu(false);
                }}
              >
                Settings
              </button>

              <hr />

              <button
                className="profile-logout"
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>

          )}

        </div>


        {/* ===================================
            DESKTOP LOGOUT
        =================================== */}

        <button
          className="navbar-logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </header>

  );

}

export default Navbar;