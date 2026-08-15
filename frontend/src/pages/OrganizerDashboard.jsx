import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import OrganizerLeaveTable from "../components/OrganizerLeaveTable";
import {
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaClipboardCheck,
  FaArrowRight,
} from "react-icons/fa";

import {
  getOrganizerLeaves,
  getOrganizerStats,
} from "../api/organizerApi";

import Loader from "../components/Loader";

function OrganizerDashboard() {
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
      const response = await getOrganizerLeaves();
      setLeaves(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await getOrganizerStats();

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

  const statCards = [
    {
      title: "Pending Requests",
      value: stats.pending,
      icon: <FaClock />,
      color: "#f59e0b",
      bg: "#fff7ed",
      description: "Awaiting your review",
    },
    {
      title: "Approved",
      value: stats.approved,
      icon: <FaCheckCircle />,
      color: "#16a34a",
      bg: "#f0fdf4",
      description: "Successfully approved",
    },
    {
      title: "Rejected",
      value: stats.rejected,
      icon: <FaTimesCircle />,
      color: "#dc2626",
      bg: "#fef2f2",
      description: "Requests rejected",
    },
  ];

  return (
    <DashboardLayout>
      <div className="container-fluid px-0">

        {/* ================= HEADER ================= */}
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center mb-4">

          <div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <div
                className="d-flex align-items-center justify-content-center rounded-3"
                style={{
                  width: "42px",
                  height: "42px",
                  background: "#eff6ff",
                  color: "#2563eb",
                }}
              >
                <FaClipboardCheck />
              </div>

              <span
                className="fw-semibold"
                style={{
                  color: "#2563eb",
                  fontSize: "14px",
                }}
              >
                LEAVE MANAGEMENT
              </span>
            </div>

            <h2
              className="fw-bold mb-1"
              style={{
                color: "#111827",
                letterSpacing: "-0.5px",
              }}
            >
              Organizer Dashboard
            </h2>

            <p className="text-muted mb-0">
              Review and manage student duty leave requests.
            </p>
          </div>

          <div className="mt-3 mt-lg-0">
            <div
              className="px-3 py-2 rounded-3 d-flex align-items-center gap-2"
              style={{
                background: "#f8fafc",
                border: "1px solid #e5e7eb",
                color: "#475569",
                fontSize: "14px",
              }}
            >
              <FaClipboardCheck />
              <span>
                {stats.pending} request
                {stats.pending !== 1 ? "s" : ""} awaiting review
              </span>
              <FaArrowRight
                style={{
                  color: "#94a3b8",
                  fontSize: "12px",
                }}
              />
            </div>
          </div>
        </div>

        {/* ================= STATISTICS ================= */}
        <div className="row g-4 mb-4">

          {statCards.map((card, index) => (
            <div
              className="col-12 col-md-6 col-xl-4"
              key={index}
            >
              <div
                className="card border-0 h-100"
                style={{
                  borderRadius: "18px",
                  boxShadow: "0 6px 24px rgba(15, 23, 42, 0.07)",
                  transition: "all 0.25s ease",
                  borderLeft: `4px solid ${card.color}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 30px rgba(15, 23, 42, 0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 24px rgba(15, 23, 42, 0.07)";
                }}
              >
                <div className="card-body p-4">

                  <div className="d-flex justify-content-between align-items-start">

                    <div>
                      <p
                        className="text-muted mb-2 fw-medium"
                        style={{ fontSize: "14px" }}
                      >
                        {card.title}
                      </p>

                      <h2
                        className="fw-bold mb-1"
                        style={{
                          fontSize: "34px",
                          color: "#111827",
                        }}
                      >
                        {card.value}
                      </h2>

                      <small className="text-muted">
                        {card.description}
                      </small>
                    </div>

                    <div
                      className="d-flex align-items-center justify-content-center rounded-4"
                      style={{
                        width: "54px",
                        height: "54px",
                        background: card.bg,
                        color: card.color,
                        fontSize: "23px",
                      }}
                    >
                      {card.icon}
                    </div>

                  </div>

                  <div
                    className="mt-4"
                    style={{
                      height: "4px",
                      borderRadius: "10px",
                      background: card.bg,
                    }}
                  >
                    <div
                      style={{
                        width:
                          card.value > 0 ? "65%" : "10%",
                        height: "100%",
                        borderRadius: "10px",
                        background: card.color,
                      }}
                    />
                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>

        {/* ================= REQUEST TABLE ================= */}

        <OrganizerLeaveTable
          leaves={leaves}
          fetchLeaves={fetchLeaves}
          fetchStats={fetchStats}
        />

      </div>
    </DashboardLayout>
  );
}

export default OrganizerDashboard;