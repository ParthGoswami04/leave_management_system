import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

import {
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaClipboardCheck,
  FaArrowUp,
  FaUserTie,
  FaChartLine,
  FaShieldAlt,
} from "react-icons/fa";

import {
  getMentorLeaves,
  getMentorStats,
} from "../api/mentorApi";

import MentorLeaveTable from "../components/MentorLeaveTable";
import Loader from "../components/Loader";

import "../styles/MentorDashboard.css";

function MentorDashboard() {
  const [leaves, setLeaves] = useState([]);

  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      await Promise.all([
        fetchLeaves(),
        fetchStats(),
      ]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeaves = async () => {
    try {
      const response = await getMentorLeaves();

      setLeaves(response.data.data || []);
    } catch (error) {
      console.log("Fetch Leaves Error:", error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await getMentorStats();

      setStats({
        pending: response.data.pending || 0,
        approved: response.data.approved || 0,
        rejected: response.data.rejected || 0,
      });
    } catch (error) {
      console.log("Fetch Stats Error:", error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const totalLeaves =
    Number(stats.pending || 0) +
    Number(stats.approved || 0) +
    Number(stats.rejected || 0);

  const statCards = [
    {
      title: "Pending Requests",
      value: stats.pending,
      description: "Requests awaiting your review",
      icon: <FaClock />,
      className: "mentor-stat-warning",
    },
    {
      title: "Approved Leaves",
      value: stats.approved,
      description: "Leave requests approved",
      icon: <FaCheckCircle />,
      className: "mentor-stat-success",
    },
    {
      title: "Rejected Leaves",
      value: stats.rejected,
      description: "Leave requests rejected",
      icon: <FaTimesCircle />,
      className: "mentor-stat-danger",
    },
  ];

  return (
    <DashboardLayout>
      <div className="mentor-dashboard-page">

        {/* =================================
            HEADER
        ================================= */}

        <div className="mentor-dashboard-header">

          <div className="mentor-header-content">

            <div className="mentor-welcome-icon">
              <FaUserTie />
            </div>

            <div>

              <span className="mentor-overline">
                MENTOR PORTAL
              </span>

              <h1>
                Mentor Dashboard
              </h1>

              <p>
                Review organizer-approved duty leave
                requests and manage student leave decisions.
              </p>

            </div>

          </div>

          <div className="mentor-header-status">

            <span className="mentor-status-dot"></span>

            <span>
              Portal Active
            </span>

          </div>

        </div>


        {/* =================================
            OVERVIEW
        ================================= */}

        <div className="mentor-overview-card">

          <div className="mentor-overview-left">

            <div className="mentor-overview-icon">
              <FaClipboardCheck />
            </div>

            <div>

              <span>
                LEAVE OVERVIEW
              </span>

              <h2>
                {totalLeaves}
              </h2>

              <p>
                Total leave requests assigned for review
              </p>

            </div>

          </div>


          <div className="mentor-overview-right">

            <div className="mentor-overview-mini-icon">
              <FaChartLine />
            </div>

            <div>

              <strong>
                Review Activity
              </strong>

              <span>
                Monitor student leave requests
              </span>

            </div>

          </div>

        </div>


        {/* =================================
            STATISTICS HEADING
        ================================= */}

        <div className="mentor-section-heading">

          <div>

            <span>
              LEAVE STATISTICS
            </span>

            <h2>
              Request Overview
            </h2>

          </div>

          <p>
            Current leave request status
          </p>

        </div>


        {/* =================================
            STATISTICS CARDS
        ================================= */}

        <div className="mentor-stats-grid">

          {statCards.map((stat) => (

            <div
              key={stat.title}
              className={`mentor-stat-card ${stat.className}`}
            >

              <div className="mentor-stat-top">

                <div className="mentor-stat-icon">
                  {stat.icon}
                </div>

                <div className="mentor-stat-arrow">
                  <FaArrowUp />
                </div>

              </div>


              <div className="mentor-stat-content">

                <span className="mentor-stat-title">
                  {stat.title}
                </span>

                <strong className="mentor-stat-value">
                  {stat.value}
                </strong>

                <span className="mentor-stat-description">
                  {stat.description}
                </span>

              </div>

              <div className="mentor-stat-line"></div>

            </div>

          ))}

        </div>


        {/* =================================
            LEAVE TABLE SECTION
        ================================= */}

        <div className="mentor-table-section">

          <div className="mentor-table-header">

            <div className="mentor-table-heading">

              <div className="mentor-table-icon">
                <FaClipboardCheck />
              </div>

              <div>

                <span>
                  LEAVE MANAGEMENT
                </span>

                <h2>
                  Student Leave Requests
                </h2>

                <p>
                  Review and manage organizer-approved
                  leave applications.
                </p>

              </div>

            </div>

            <div className="mentor-table-count">

              <strong>
                {leaves.length}
              </strong>

              <span>
                Requests
              </span>

            </div>

          </div>


          <div className="mentor-table-body">

            <MentorLeaveTable
              leaves={leaves}
              fetchLeaves={fetchLeaves}
              fetchStats={fetchStats}
            />

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default MentorDashboard;
