import { organizerApproval } from "../api/organizerApi";
import { toast, ToastContainer } from "react-toastify";
import { useState } from "react";
import {
  FaCheck,
  FaTimes,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUserGraduate,
  FaIdCard,
  FaGraduationCap,
  FaSpinner,
  FaClipboardList,
} from "react-icons/fa";

import RemarkModal from "../components/RemarkModal";

function OrganizerLeaveTable({
  leaves,
  fetchLeaves,
  fetchStats,
}) {
  const [processingId, setProcessingId] = useState(null);
  const [showRemarkModal, setShowRemarkModal] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [remark, setRemark] = useState("");

  const handleDecision = async (id, status) => {
    if (status === "Approved") {
      try {
        setProcessingId(id);

        await organizerApproval(id, {
          status: "Approved",
        });

        toast.success("Leave Approved");

        await Promise.all([
          fetchLeaves(),
          fetchStats(),
        ]);
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            "Something went wrong"
        );
      } finally {
        setProcessingId(null);
      }

      return;
    }

    setSelectedLeave(id);
    setRemark("");
    setShowRemarkModal(true);
  };

  const submitReject = async () => {
    if (!remark.trim()) {
      return toast.error("Remark is required");
    }

    try {
      setProcessingId(selectedLeave);

      await organizerApproval(selectedLeave, {
        status: "Rejected",
        remarks: remark,
      });

      toast.success("Leave Rejected");

      setShowRemarkModal(false);
      setRemark("");
      setSelectedLeave(null);

      await Promise.all([
        fetchLeaves(),
        fetchStats(),
      ]);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setProcessingId(null);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Approved") {
      return {
        background: "#dcfce7",
        color: "#15803d",
        dot: "#16a34a",
      };
    }

    if (status === "Rejected") {
      return {
        background: "#fee2e2",
        color: "#b91c1c",
        dot: "#dc2626",
      };
    }

    return {
      background: "#fef3c7",
      color: "#b45309",
      dot: "#f59e0b",
    };
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <>
      <ToastContainer position="top-right" />

      <div
        className="card border-0 mt-4 overflow-hidden"
        style={{
          borderRadius: "18px",
          boxShadow:
            "0 8px 30px rgba(15, 23, 42, 0.08)",
        }}
      >

        {/* ================= TABLE HEADER ================= */}

        <div
          className="card-header border-0 bg-white p-4"
          style={{
            borderBottom: "1px solid #eef2f7",
          }}
        >
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">

            <div className="d-flex align-items-center gap-3">

              <div
                className="d-flex align-items-center justify-content-center rounded-4"
                style={{
                  width: "50px",
                  height: "50px",
                  background: "#eff6ff",
                  color: "#2563eb",
                  fontSize: "21px",
                }}
              >
                <FaClipboardList />
              </div>

              <div>
                <h5
                  className="fw-bold mb-1"
                  style={{ color: "#111827" }}
                >
                  Pending Leave Requests
                </h5>

                <p
                  className="text-muted mb-0"
                  style={{ fontSize: "13px" }}
                >
                  Review student applications submitted
                  for organizer approval.
                </p>
              </div>

            </div>

            <div
              className="px-3 py-2 rounded-pill fw-semibold"
              style={{
                background: "#eff6ff",
                color: "#2563eb",
                fontSize: "13px",
                whiteSpace: "nowrap",
              }}
            >
              {leaves.length} Request
              {leaves.length !== 1 ? "s" : ""}
            </div>

          </div>
        </div>

        {/* ================= TABLE ================= */}

        <div className="table-responsive">

          <table
            className="table align-middle mb-0"
            style={{
              minWidth: "1450px",
            }}
          >

            <thead
              style={{
                background: "#f8fafc",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <tr>

                <th className="px-4 py-3 text-muted small fw-semibold">
                  REQUEST
                </th>

                <th className="px-3 py-3 text-muted small fw-semibold">
                  STUDENT
                </th>

                <th className="px-3 py-3 text-muted small fw-semibold">
                  ACADEMIC
                </th>

                <th className="px-3 py-3 text-muted small fw-semibold">
                  EVENT
                </th>

                <th className="px-3 py-3 text-muted small fw-semibold">
                  VENUE
                </th>

                <th className="px-3 py-3 text-muted small fw-semibold">
                  DURATION
                </th>

                <th className="px-3 py-3 text-muted small fw-semibold">
                  STATUS
                </th>

                <th
                  className="px-4 py-3 text-muted small fw-semibold text-center"
                  style={{
                    position: "sticky",
                    right: 0,
                    background: "#f8fafc",
                    zIndex: 2,
                  }}
                >
                  ACTION
                </th>

              </tr>
            </thead>

            <tbody>

              {leaves.length > 0 ? (

                leaves.map((leave) => {

                  const statusStyle =
                    getStatusStyle(
                      leave.organizerStatus
                    );

                  const isProcessing =
                    processingId === leave._id;

                  return (
                    <tr
                      key={leave._id}
                      style={{
                        borderBottom:
                          "1px solid #f1f5f9",
                      }}
                    >

                      {/* REQUEST ID */}

                      <td className="px-4 py-4">

                        <div
                          className="fw-semibold"
                          style={{
                            color: "#475569",
                            fontSize: "13px",
                          }}
                        >
                          #{leave._id.slice(-6).toUpperCase()}
                        </div>

                        <div
                          className="text-muted mt-1"
                          style={{
                            fontSize: "11px",
                          }}
                        >
                          Leave Request
                        </div>

                      </td>

                      {/* STUDENT */}

                      <td className="px-3 py-4">

                        <div className="d-flex align-items-center gap-3">

                          <div
                            className="d-flex align-items-center justify-content-center rounded-circle"
                            style={{
                              width: "42px",
                              height: "42px",
                              background: "#eef2ff",
                              color: "#4f46e5",
                              flexShrink: 0,
                            }}
                          >
                            <FaUserGraduate />
                          </div>

                          <div>

                            <div
                              className="fw-semibold"
                              style={{
                                color: "#111827",
                                fontSize: "14px",
                              }}
                            >
                              {leave.student?.name ||
                                "Unknown Student"}
                            </div>

                            <div
                              className="text-muted d-flex align-items-center gap-1 mt-1"
                              style={{
                                fontSize: "12px",
                              }}
                            >
                              <FaIdCard
                                style={{
                                  fontSize: "10px",
                                }}
                              />

                              {leave.student
                                ?.enrollmentNumber ||
                                "-"}
                            </div>

                          </div>

                        </div>

                      </td>

                      {/* ACADEMIC */}

                      <td className="px-3 py-4">

                        <div className="d-flex align-items-center gap-2 mb-1">

                          <FaGraduationCap
                            style={{
                              color: "#64748b",
                              fontSize: "13px",
                            }}
                          />

                          <span
                            className="fw-semibold"
                            style={{
                              color: "#334155",
                              fontSize: "13px",
                            }}
                          >
                            {leave.student?.course ||
                              "-"}
                          </span>

                        </div>

                        <div
                          className="text-muted"
                          style={{
                            fontSize: "12px",
                          }}
                        >
                          Year {leave.student?.year || "-"}
                          {" • "}
                          Sem {leave.student?.semester || "-"}
                          {" • "}
                          Sec {leave.student?.section || "-"}
                        </div>

                      </td>

                      {/* EVENT */}

                      <td className="px-3 py-4">

                        <div
                          className="fw-semibold"
                          style={{
                            color: "#1e293b",
                            fontSize: "13px",
                            maxWidth: "220px",
                          }}
                        >
                          {leave.event?.eventName ||
                            "Event"}
                        </div>

                      </td>

                      {/* VENUE */}

                      <td className="px-3 py-4">

                        <div
                          className="d-flex align-items-center gap-2"
                          style={{
                            color: "#475569",
                            fontSize: "13px",
                          }}
                        >
                          <FaMapMarkerAlt
                            style={{
                              color: "#ef4444",
                            }}
                          />

                          {leave.event?.venue || "-"}
                        </div>

                      </td>

                      {/* DURATION */}

                      <td className="px-3 py-4">

                        <div
                          className="d-flex align-items-center gap-2 mb-1"
                          style={{
                            color: "#334155",
                            fontSize: "12px",
                          }}
                        >
                          <FaCalendarAlt
                            style={{
                              color: "#2563eb",
                            }}
                          />

                          <span className="fw-semibold">
                            {formatDate(
                              leave.fromDate
                            )}
                          </span>
                        </div>

                        <div
                          className="text-muted"
                          style={{
                            fontSize: "11px",
                            marginLeft: "20px",
                          }}
                        >
                          to{" "}
                          {formatDate(
                            leave.toDate
                          )}
                        </div>

                      </td>

                      {/* STATUS */}

                      <td className="px-3 py-4">

                        <span
                          className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill fw-semibold"
                          style={{
                            background:
                              statusStyle.background,
                            color:
                              statusStyle.color,
                            fontSize: "11px",
                          }}
                        >

                          <span
                            style={{
                              width: "7px",
                              height: "7px",
                              borderRadius: "50%",
                              background:
                                statusStyle.dot,
                            }}
                          />

                          {leave.organizerStatus ||
                            "Pending"}

                        </span>

                      </td>

                      {/* ACTION */}

                      <td
                        className="px-4 py-4 text-center"
                        style={{
                          position: "sticky",
                          right: 0,
                          background: "white",
                          boxShadow:
                            "-5px 0 10px rgba(15,23,42,0.04)",
                          zIndex: 1,
                        }}
                      >

                        <div
                          className="d-flex justify-content-center gap-2"
                        >

                          <button
                            type="button"
                            disabled={isProcessing}
                            className="btn btn-sm d-flex align-items-center gap-2"
                            style={{
                              background: "#16a34a",
                              color: "white",
                              border: "none",
                              borderRadius: "8px",
                              padding:
                                "8px 12px",
                              fontSize: "12px",
                              fontWeight: 600,
                            }}
                            onClick={() =>
                              handleDecision(
                                leave._id,
                                "Approved"
                              )
                            }
                          >

                            {isProcessing ? (
                              <FaSpinner
                                className="fa-spin"
                              />
                            ) : (
                              <FaCheck />
                            )}

                            Approve

                          </button>

                          <button
                            type="button"
                            disabled={isProcessing}
                            className="btn btn-sm d-flex align-items-center gap-2"
                            style={{
                              background: "#fff",
                              color: "#dc2626",
                              border:
                                "1px solid #fecaca",
                              borderRadius: "8px",
                              padding:
                                "8px 12px",
                              fontSize: "12px",
                              fontWeight: 600,
                            }}
                            onClick={() =>
                              handleDecision(
                                leave._id,
                                "Rejected"
                              )
                            }
                          >

                            <FaTimes />

                            Reject

                          </button>

                        </div>

                      </td>

                    </tr>
                  );
                })

              ) : (

                <tr>
                  <td
                    colSpan="8"
                    className="py-5 text-center"
                  >

                    <div
                      className="d-flex flex-column align-items-center"
                    >

                      <div
                        className="d-flex align-items-center justify-content-center rounded-circle mb-3"
                        style={{
                          width: "65px",
                          height: "65px",
                          background: "#f1f5f9",
                          color: "#94a3b8",
                          fontSize: "25px",
                        }}
                      >
                        <FaClipboardList />
                      </div>

                      <h6
                        className="fw-bold mb-1"
                        style={{
                          color: "#334155",
                        }}
                      >
                        No Pending Requests
                      </h6>

                      <p
                        className="text-muted mb-0"
                        style={{
                          fontSize: "13px",
                        }}
                      >
                        All leave applications have
                        been processed.
                      </p>

                    </div>

                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* ================= FOOTER ================= */}

        {leaves.length > 0 && (
          <div
            className="px-4 py-3"
            style={{
              background: "#f8fafc",
              borderTop:
                "1px solid #eef2f7",
            }}
          >
            <div
              className="d-flex justify-content-between align-items-center"
            >
              <small className="text-muted">
                Showing{" "}
                <strong>{leaves.length}</strong>{" "}
                pending request
                {leaves.length !== 1
                  ? "s"
                  : ""}
              </small>

              <small className="text-muted">
                Review each application carefully
                before approval.
              </small>
            </div>
          </div>
        )}

        <RemarkModal
          show={showRemarkModal}
          title="Reject Leave"
          remark={remark}
          setRemark={setRemark}
          onClose={() => {
            setShowRemarkModal(false);
            setRemark("");
            setSelectedLeave(null);
          }}
          onSubmit={submitReject}
        />

      </div>
    </>
  );
}

export default OrganizerLeaveTable;
