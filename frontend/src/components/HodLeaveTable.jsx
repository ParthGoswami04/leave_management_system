import { ToastContainer, toast } from "react-toastify";
import { hodApproval } from "../api/hodApi";
import { useState } from "react";
import {
  FaCheck,
  FaTimes,
  FaUserGraduate,
  FaCalendarAlt,
  FaIdCard,
  FaClipboardCheck,
  FaClock,
} from "react-icons/fa";
import RemarkModal from "./RemarkModal";

function HodLeaveTable({
  leaves,
  fetchLeaves,
  fetchStats,
}) {

  const [processingId, setProcessingId] =
    useState(null);

  const [showRemarkModal, setShowRemarkModal] =
    useState(false);

  const [selectedLeave, setSelectedLeave] =
    useState(null);

  const [remark, setRemark] = useState("");


  /* =====================================
      APPROVE / REJECT
  ===================================== */

  const handleDecision = async (id, status) => {

    if (status === "Approved") {

      try {

        setProcessingId(id);

        await hodApproval(id, {
          status: "Approved",
        });

        toast.success("Leave Approved Successfully");

        await fetchLeaves();
        await fetchStats();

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


  /* =====================================
      REJECT
  ===================================== */

  const submitReject = async () => {

    if (!remark.trim()) {
      return toast.error("Remark is required");
    }

    try {

      setProcessingId(selectedLeave);

      await hodApproval(selectedLeave, {
        status: "Rejected",
        remarks: remark,
      });

      toast.success("Leave Rejected Successfully");

      setShowRemarkModal(false);
      setRemark("");
      setSelectedLeave(null);

      await fetchLeaves();
      await fetchStats();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
      );

    } finally {

      setProcessingId(null);

    }
  };


  /* =====================================
      DATE FORMAT
  ===================================== */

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


  return (
    <>

      <ToastContainer />


      <div className="hod-table-card">

        {/* =================================
            TABLE HEADER
        ================================= */}

        <div className="hod-table-header">

          <div className="hod-table-title">

            <div className="hod-table-title-icon">
              <FaClipboardCheck />
            </div>

            <div>

              <h3>
                Mentor Approved Requests
              </h3>

              <p>
                Review applications requiring your
                final approval
              </p>

            </div>

          </div>


          <div className="hod-table-count">

            <FaClock />

            <span>
              {leaves.length} Pending
            </span>

          </div>

        </div>


        {/* =================================
            TABLE
        ================================= */}

        <div className="hod-table-wrapper">

          <table className="hod-leave-table">

            <thead>

              <tr>

                <th>Request</th>

                <th>Student</th>

                <th>Enrollment</th>

                <th>Event</th>

                <th>Mentor</th>

                <th>HOD Status</th>

                <th>Action</th>

              </tr>

            </thead>


            <tbody>

              {leaves.length > 0 ? (

                leaves.map((leave) => (

                  <tr key={leave._id}>


                    {/* REQUEST */}

                    <td>

                      <div className="hod-request-cell">

                        <div className="hod-request-icon">
                          <FaIdCard />
                        </div>

                        <div>

                          <strong>
                            #{leave._id.slice(-6).toUpperCase()}
                          </strong>

                          <small>
                            Leave Request
                          </small>

                        </div>

                      </div>

                    </td>


                    {/* STUDENT */}

                    <td>

                      <div className="hod-student-cell">

                        <div className="hod-student-avatar">

                          {leave.student?.name
                            ?.charAt(0)
                            ?.toUpperCase()}

                        </div>

                        <div>

                          <strong>
                            {leave.student?.name || "-"}
                          </strong>

                          <small>

                            {leave.student?.course ||
                              "-"}{" "}

                            •{" "}

                            {leave.student?.year
                              ? `${leave.student.year} Year`
                              : "-"}

                          </small>

                        </div>

                      </div>

                    </td>


                    {/* ENROLLMENT */}

                    <td>

                      <span className="hod-enrollment">

                        <FaIdCard />

                        {leave.student
                          ?.enrollmentNumber || "-"}

                      </span>

                    </td>


                    {/* EVENT */}

                    <td>

                      <div className="hod-event-cell">

                        <div className="hod-event-icon">
                          <FaCalendarAlt />
                        </div>

                        <div>

                          <strong>
                            {leave.eventName || "-"}
                          </strong>

                          <small>

                            {formatDate(
                              leave.fromDate
                            )}

                            {" — "}

                            {formatDate(
                              leave.toDate
                            )}

                          </small>

                        </div>

                      </div>

                    </td>


                    {/* MENTOR */}

                    <td>

                      <div className="hod-mentor-cell">

                        <span className="hod-status-badge mentor-approved">

                          <FaCheck />

                          {leave.mentorStatus ||
                            "Approved"}

                        </span>

                      </div>

                    </td>


                    {/* HOD STATUS */}

                    <td>

                      <span
                        className={`hod-status-badge ${
                          leave.hodStatus ===
                          "Approved"
                            ? "hod-approved"
                            : leave.hodStatus ===
                              "Rejected"
                            ? "hod-rejected"
                            : "hod-pending"
                        }`}
                      >

                        {leave.hodStatus ===
                        "Approved" ? (
                          <FaCheck />
                        ) : leave.hodStatus ===
                          "Rejected" ? (
                          <FaTimes />
                        ) : (
                          <FaClock />
                        )}

                        {leave.hodStatus ||
                          "Pending"}

                      </span>

                    </td>


                    {/* ACTION */}

                    <td>

                      <div className="hod-action-buttons">

                        <button
                          type="button"
                          className="hod-approve-btn"
                          disabled={
                            processingId ===
                            leave._id
                          }
                          onClick={() =>
                            handleDecision(
                              leave._id,
                              "Approved"
                            )
                          }
                        >

                          <FaCheck />

                          <span>
                            {processingId ===
                            leave._id
                              ? "Processing..."
                              : "Approve"}
                          </span>

                        </button>


                        <button
                          type="button"
                          className="hod-reject-btn"
                          disabled={
                            processingId ===
                            leave._id
                          }
                          onClick={() =>
                            handleDecision(
                              leave._id,
                              "Rejected"
                            )
                          }
                        >

                          <FaTimes />

                          <span>
                            Reject
                          </span>

                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="7"
                    className="hod-empty-state"
                  >

                    <div className="hod-empty-icon">
                      <FaClipboardCheck />
                    </div>

                    <strong>
                      No Pending Requests
                    </strong>

                    <span>
                      There are no mentor-approved
                      applications waiting for your
                      review.
                    </span>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>


        {/* =================================
            MOBILE CARD VIEW
        ================================= */}

        {leaves.length > 0 && (

          <div className="hod-mobile-list">

            {leaves.map((leave) => (

              <div
                className="hod-mobile-card"
                key={leave._id}
              >

                <div className="hod-mobile-top">

                  <span className="hod-mobile-id">
                    #{leave._id
                      .slice(-6)
                      .toUpperCase()}
                  </span>

                  <span className="hod-status-badge hod-pending">
                    <FaClock />
                    {leave.hodStatus ||
                      "Pending"}
                  </span>

                </div>


                <div className="hod-mobile-student">

                  <div className="hod-student-avatar">
                    {leave.student?.name
                      ?.charAt(0)
                      ?.toUpperCase()}
                  </div>

                  <div>

                    <strong>
                      {leave.student?.name ||
                        "-"}
                    </strong>

                    <small>
                      {leave.student
                        ?.enrollmentNumber ||
                        "-"}
                    </small>

                  </div>

                </div>


                <div className="hod-mobile-event">

                  <FaCalendarAlt />

                  <div>

                    <strong>
                      {leave.eventName ||
                        "-"}
                    </strong>

                    <small>

                      {formatDate(
                        leave.fromDate
                      )}

                      {" — "}

                      {formatDate(
                        leave.toDate
                      )}

                    </small>

                  </div>

                </div>


                <div className="hod-mobile-actions">

                  <button
                    type="button"
                    className="hod-approve-btn"
                    disabled={
                      processingId ===
                      leave._id
                    }
                    onClick={() =>
                      handleDecision(
                        leave._id,
                        "Approved"
                      )
                    }
                  >
                    <FaCheck />
                    Approve
                  </button>

                  <button
                    type="button"
                    className="hod-reject-btn"
                    disabled={
                      processingId ===
                      leave._id
                    }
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

              </div>

            ))}

          </div>

        )}


        {/* =================================
            REMARK MODAL
        ================================= */}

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

export default HodLeaveTable;