import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import {
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaUserTie,
  FaClipboardCheck,
  FaChartLine,
} from "react-icons/fa";
import {
  getHodLeaves,
  getHodStats,
} from "../api/hodApi";
import HodLeaveTable from "../components/HodLeaveTable";
import Loader from "../components/Loader";
import "../styles/HODDashboard.css";

function HODDashboard() {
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
    } finally {
      setLoading(false);
    }
  };

  const fetchLeaves = async () => {
    try {
      const response = await getHodLeaves();
      setLeaves(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await getHodStats();

      setStats({
        pending: response.data.pending || 0,
        approved: response.data.approved || 0,
        rejected: response.data.rejected || 0,
      });
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const totalProcessed =
    stats.approved + stats.rejected;

  return (
    <DashboardLayout>

      <div className="hod-dashboard">

        {/* =====================================
            HEADER
        ===================================== */}

        <div className="hod-dashboard-header">

          <div className="hod-header-content">

            <div className="hod-header-icon">
              <FaUserTie />
            </div>

            <div>
              <div className="hod-header-label">
                <FaChartLine />
                HOD CONTROL PANEL
              </div>

              <h1>HOD Dashboard</h1>

              <p>
                Review and provide final approval for
                duty leave applications.
              </p>
            </div>

          </div>

          <div className="hod-header-summary">

            <div className="hod-summary-icon">
              <FaClipboardCheck />
            </div>

            <div>
              <span>Total Processed</span>
              <strong>{totalProcessed}</strong>
            </div>

          </div>

        </div>


        {/* =====================================
            STATISTICS
        ===================================== */}

        <div className="hod-stats-grid">

          {/* Pending */}

          <div className="hod-stat-card pending-card">

            <div className="hod-stat-top">

              <div className="hod-stat-icon">
                <FaClock />
              </div>

              <span className="hod-stat-badge">
                Action Required
              </span>

            </div>

            <div className="hod-stat-content">

              <span>Pending Requests</span>

              <strong>
                {stats.pending}
              </strong>

              <small>
                Applications waiting for your decision
              </small>

            </div>

          </div>


          {/* Approved */}

          <div className="hod-stat-card approved-card">

            <div className="hod-stat-top">

              <div className="hod-stat-icon">
                <FaCheckCircle />
              </div>

              <span className="hod-stat-badge">
                Completed
              </span>

            </div>

            <div className="hod-stat-content">

              <span>Approved Leaves</span>

              <strong>
                {stats.approved}
              </strong>

              <small>
                Applications approved by HOD
              </small>

            </div>

          </div>


          {/* Rejected */}

          <div className="hod-stat-card rejected-card">

            <div className="hod-stat-top">

              <div className="hod-stat-icon">
                <FaTimesCircle />
              </div>

              <span className="hod-stat-badge">
                Declined
              </span>

            </div>

            <div className="hod-stat-content">

              <span>Rejected Leaves</span>

              <strong>
                {stats.rejected}
              </strong>

              <small>
                Applications rejected by HOD
              </small>

            </div>

          </div>

        </div>


        {/* =====================================
            APPROVAL FLOW
        ===================================== */}

        <div className="hod-approval-banner">

          <div className="hod-banner-icon">
            <FaClipboardCheck />
          </div>

          <div className="hod-banner-content">

            <strong>
              Final Approval Required
            </strong>

            <span>
              These applications have already been
              approved by the assigned mentor and are
              waiting for your final decision.
            </span>

          </div>

          <div className="hod-pending-count">
            {stats.pending}
            <small>Pending</small>
          </div>

        </div>


        {/* =====================================
            LEAVE TABLE
        ===================================== */}

        <HodLeaveTable
          leaves={leaves}
          fetchLeaves={fetchLeaves}
          fetchStats={fetchStats}
        />

      </div>

    </DashboardLayout>
  );
}

export default HODDashboard;