import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getDashboardStats } from "../api/adminApi";

import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBuilding,
  FaUsers,
  FaClipboardList,
  FaArrowUp,
  FaChartLine,
  FaShieldAlt,
} from "react-icons/fa";

import Loader from "../components/Loader";

import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    students: 0,
    mentors: 0,
    organizers: 0,
    hods: 0,
    leaves: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);

      const response = await getDashboardStats();

      setStats(response.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const totalUsers =
    Number(stats.students || 0) +
    Number(stats.mentors || 0) +
    Number(stats.organizers || 0) +
    Number(stats.hods || 0);

  const statCards = [
    {
      title: "Students",
      value: stats.students,
      description: "Registered student accounts",
      icon: <FaUserGraduate />,
      className: "admin-stat-blue",
    },
    {
      title: "Mentors",
      value: stats.mentors,
      description: "Active mentor accounts",
      icon: <FaChalkboardTeacher />,
      className: "admin-stat-green",
    },
    {
      title: "HODs",
      value: stats.hods,
      description: "Department heads",
      icon: <FaBuilding />,
      className: "admin-stat-purple",
    },
    {
      title: "Organizers",
      value: stats.organizers,
      description: "Event organizers",
      icon: <FaUsers />,
      className: "admin-stat-orange",
    },
    {
      title: "Total Leaves",
      value: stats.leaves,
      description: "Leave applications",
      icon: <FaClipboardList />,
      className: "admin-stat-red",
    },
  ];

  return (
    <DashboardLayout>
      <div className="admin-dashboard-page">

        {/* ================================
            TOP HEADER
        ================================= */}

        <div className="admin-dashboard-header">

          <div className="admin-header-content">

            <div className="admin-welcome-icon">
              <FaShieldAlt />
            </div>

            <div>
              <span className="admin-overline">
                ADMINISTRATION
              </span>

              <h1>
                Admin Dashboard
              </h1>

              <p>
                Manage your campus duty leave system,
                users and organizational activities from
                one central dashboard.
              </p>
            </div>

          </div>

          <div className="admin-header-status">

            <span className="admin-status-dot"></span>

            <span>
              System Active
            </span>

          </div>

        </div>


        {/* ================================
            OVERVIEW SUMMARY
        ================================= */}

        <div className="admin-overview-card">

          <div className="admin-overview-left">

            <div className="admin-overview-icon">
              <FaChartLine />
            </div>

            <div>
              <span>
                PLATFORM OVERVIEW
              </span>

              <h2>
                {totalUsers}
              </h2>

              <p>
                Total registered users across
                the campus system
              </p>
            </div>

          </div>

          <div className="admin-overview-right">

            <div className="admin-growth-icon">
              <FaArrowUp />
            </div>

            <div>
              <strong>
                Centralized Management
              </strong>

              <span>
                Users & Leave Administration
              </span>
            </div>

          </div>

        </div>


        {/* ================================
            STATISTICS HEADER
        ================================= */}

        <div className="admin-section-heading">

          <div>
            <span>
              SYSTEM STATISTICS
            </span>

            <h2>
              Campus Overview
            </h2>
          </div>

          <p>
            Current platform statistics
          </p>

        </div>


        {/* ================================
            STATISTICS CARDS
        ================================= */}

        <div className="admin-stats-grid">

          {statCards.map((stat) => (

            <div
              className={`admin-stat-card ${stat.className}`}
              key={stat.title}
            >

              <div className="admin-stat-top">

                <div className="admin-stat-icon">
                  {stat.icon}
                </div>

                <div className="admin-stat-arrow">
                  <FaArrowUp />
                </div>

              </div>

              <div className="admin-stat-content">

                <span className="admin-stat-title">
                  {stat.title}
                </span>

                <strong className="admin-stat-value">
                  {stat.value}
                </strong>

                <span className="admin-stat-description">
                  {stat.description}
                </span>

              </div>

              <div className="admin-stat-line"></div>

            </div>

          ))}

        </div>


        {/* ================================
            QUICK SUMMARY
        ================================= */}

        <div className="admin-summary-section">

          <div className="admin-summary-card">

            <div className="admin-summary-icon blue">
              <FaUserGraduate />
            </div>

            <div>
              <span>
                Student Population
              </span>

              <strong>
                {stats.students}
              </strong>
            </div>

          </div>


          <div className="admin-summary-card">

            <div className="admin-summary-icon green">
              <FaChalkboardTeacher />
            </div>

            <div>
              <span>
                Academic Mentors
              </span>

              <strong>
                {stats.mentors}
              </strong>
            </div>

          </div>


          <div className="admin-summary-card">

            <div className="admin-summary-icon purple">
              <FaBuilding />
            </div>

            <div>
              <span>
                Departments Heads
              </span>

              <strong>
                {stats.hods}
              </strong>
            </div>

          </div>


          <div className="admin-summary-card">

            <div className="admin-summary-icon orange">
              <FaUsers />
            </div>

            <div>
              <span>
                Event Organizers
              </span>

              <strong>
                {stats.organizers}
              </strong>
            </div>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;