import { ToastContainer, toast } from "react-toastify";
import { mentorApproval } from "../api/mentorApi";
import { useState } from "react";

import {
  FaCheck,
  FaTimes,
  FaUserGraduate,
  FaCalendarAlt,
  FaBuilding,
  FaIdCard,
  FaBook,
  FaLayerGroup,
  FaClock,
  FaClipboardList,
  FaSearch,
  FaInbox,
  FaShieldAlt,
} from "react-icons/fa";

import RemarkModal from "./RemarkModal";

import "../styles/MentorLeaveTable.css";

function MentorLeaveTable({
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

  const [search, setSearch] = useState("");

  /* =================================
     APPROVE / REJECT
  ================================= */

  const handleDecision = async (id, status) => {
    if (status === "Approved") {
      try {
        setProcessingId(id);

        await mentorApproval(id, {
          status: "Approved",
        });

        toast.success("Leave Approved");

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

  /* =================================
     REJECT
  ================================= */

  const submitReject = async () => {
    if (!remark.trim()) {
      return toast.error(
        "Remark is required"
      );
    }

    try {
      setProcessingId(selectedLeave);

      await mentorApproval(selectedLeave, {
        status: "Rejected",
        remarks: remark,
      });

      toast.success("Leave Rejected");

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

  /* =================================
     SEARCH
  ================================= */

  const filteredLeaves = leaves.filter(
    (leave) => {
      const query = search
        .trim()
        .toLowerCase();

      if (!query) return true;

      return (
        leave.student?.name
          ?.toLowerCase()
          .includes(query) ||

        leave.student?.enrollmentNumber
          ?.toLowerCase()
          .includes(query) ||

        leave.eventName
          ?.toLowerCase()
          .includes(query) ||

        leave.student?.course
          ?.toLowerCase()
          .includes(query) ||

        leave.student?.section
          ?.toLowerCase()
          .includes(query)
      );
    }
  );

  /* =================================
     DATE FORMAT
  ================================= */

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

  /* =================================
     INITIAL
  ================================= */

  const getInitial = (name) => {
    return (
      name
        ?.charAt(0)
        ?.toUpperCase() || "S"
    );
  };

  return (
    <>
      <ToastContainer />

      <div className="mentor-leave-container">

        {/* =================================
            TABLE HEADER
        ================================= */}

        <div className="mentor-leave-toolbar">

          <div className="mentor-leave-toolbar-left">

            <div className="mentor-leave-toolbar-icon">
              <FaClipboardList />
            </div>

            <div>
              <span className="mentor-leave-eyebrow">
                ORGANIZER APPROVED
              </span>

              <h3>
                Leave Requests
              </h3>

              <p>
                Review and take action on student
                duty leave applications.
              </p>
            </div>

          </div>


          <div className="mentor-leave-summary">

            <div className="mentor-summary-number">
              {filteredLeaves.length}
            </div>

            <div>
              <span>Showing</span>
              <strong>Requests</strong>
            </div>

          </div>

        </div>


        {/* =================================
            SEARCH
        ================================= */}

        <div className="mentor-leave-search-row">

          <div className="mentor-leave-search">

            <FaSearch />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search student, enrollment, event, course..."
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mentor-search-clear"
              >
                <FaTimes />
              </button>
            )}

          </div>

          <div className="mentor-search-result">

            {search
              ? `${filteredLeaves.length} matching requests`
              : `${leaves.length} total requests`}

          </div>

        </div>


        {/* =================================
            TABLE
        ================================= */}

        <div className="mentor-leave-table-wrapper">

          <table className="mentor-leave-table">

            <thead>

              <tr>

                <th>
                  <span>#</span>
                </th>

                <th>
                  Student
                </th>

                <th>
                  Academic
                </th>

                <th>
                  Event
                </th>

                <th>
                  Leave Period
                </th>

                <th>
                  Organizer
                </th>

                <th>
                  Mentor Status
                </th>

                <th className="mentor-action-column">
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredLeaves.length > 0 ? (

                filteredLeaves.map(
                  (leave, index) => {

                    const isProcessing =
                      processingId ===
                      leave._id;

                    return (
                      <tr
                        key={leave._id}
                        className={
                          isProcessing
                            ? "mentor-row-processing"
                            : ""
                        }
                      >

                        {/* ID */}

                        <td>

                          <div className="mentor-request-id">

                            <span>
                              {String(
                                index + 1
                              ).padStart(2, "0")}
                            </span>

                            <small>
                              #{leave._id.slice(-6)}
                            </small>

                          </div>

                        </td>


                        {/* STUDENT */}

                        <td>

                          <div className="mentor-student-cell">

                            <div className="mentor-student-avatar">
                              {getInitial(
                                leave.student?.name
                              )}
                            </div>

                            <div>

                              <strong>
                                {leave.student?.name ||
                                  "Unknown Student"}
                              </strong>

                              <span>
                                <FaIdCard />
                                {leave.student
                                  ?.enrollmentNumber ||
                                  "-"}
                              </span>

                            </div>

                          </div>

                        </td>


                        {/* ACADEMIC */}

                        <td>

                          <div className="mentor-academic-cell">

                            <div>
                              <FaBook />

                              <span>
                                {leave.student
                                  ?.course || "-"}
                              </span>
                            </div>

                            <div>
                              <FaLayerGroup />

                              <span>
                                Year{" "}
                                {leave.student
                                  ?.year || "-"}
                                {" • "}
                                Sem{" "}
                                {leave.student
                                  ?.semester || "-"}
                              </span>
                            </div>

                            <div>
                              <FaBuilding />

                              <span>
                                Section{" "}
                                {leave.student
                                  ?.section || "-"}
                              </span>
                            </div>

                          </div>

                        </td>


                        {/* EVENT */}

                        <td>

                          <div className="mentor-event-cell">

                            <div className="mentor-event-icon">
                              <FaCalendarAlt />
                            </div>

                            <div>

                              <strong>
                                {leave.eventName ||
                                  "Event"}
                              </strong>

                              <span>
                                Duty Leave
                              </span>

                            </div>

                          </div>

                        </td>


                        {/* DATES */}

                        <td>

                          <div className="mentor-date-cell">

                            <div>

                              <span>
                                FROM
                              </span>

                              <strong>
                                {formatDate(
                                  leave.fromDate
                                )}
                              </strong>

                            </div>

                            <div className="mentor-date-arrow">
                              →
                            </div>

                            <div>

                              <span>
                                TO
                              </span>

                              <strong>
                                {formatDate(
                                  leave.toDate
                                )}
                              </strong>

                            </div>

                          </div>

                        </td>


                        {/* ORGANIZER STATUS */}

                        <td>

                          <span className="mentor-status-badge organizer-status">

                            <FaCheck />

                            {leave.organizerStatus ||
                              "Approved"}

                          </span>

                        </td>


                        {/* MENTOR STATUS */}

                        <td>

                          <span
                            className={`mentor-status-badge ${
                              leave.mentorStatus ===
                              "Approved"
                                ? "mentor-approved"
                                : leave.mentorStatus ===
                                  "Rejected"
                                ? "mentor-rejected"
                                : "mentor-pending"
                            }`}
                          >

                            {leave.mentorStatus ===
                            "Approved" ? (
                              <FaCheck />
                            ) : leave.mentorStatus ===
                              "Rejected" ? (
                              <FaTimes />
                            ) : (
                              <FaClock />
                            )}

                            {leave.mentorStatus ||
                              "Pending"}

                          </span>

                        </td>


                        {/* ACTION */}

                        <td>

                          <div className="mentor-action-buttons">

                            <button
                              type="button"
                              disabled={isProcessing}
                              className="mentor-approve-button"
                              onClick={() =>
                                handleDecision(
                                  leave._id,
                                  "Approved"
                                )
                              }
                            >

                              {isProcessing ? (
                                <span className="mentor-button-spinner"></span>
                              ) : (
                                <FaCheck />
                              )}

                              <span>
                                {isProcessing
                                  ? "Processing"
                                  : "Approve"}
                              </span>

                            </button>


                            <button
                              type="button"
                              disabled={isProcessing}
                              className="mentor-reject-button"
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
                    );
                  }
                )

              ) : (

                <tr>

                  <td
                    colSpan="8"
                    className="mentor-empty-cell"
                  >

                    <div className="mentor-empty-state">

                      <div className="mentor-empty-icon">
                        <FaInbox />
                      </div>

                      <h4>
                        {search
                          ? "No matching requests"
                          : "No pending requests"}
                      </h4>

                      <p>
                        {search
                          ? "Try searching with another student, enrollment number or event."
                          : "There are currently no organizer-approved leave requests waiting for your review."}
                      </p>

                      {search && (
                        <button
                          type="button"
                          onClick={() =>
                            setSearch("")
                          }
                        >
                          Clear Search
                        </button>
                      )}

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>


        {/* =================================
            FOOTER
        ================================= */}

        <div className="mentor-leave-footer">

          <div>
            <FaShieldAlt />

            <span>
              Only organizer-approved requests
              are shown here.
            </span>
          </div>

          <span>
            {filteredLeaves.length} request
            {filteredLeaves.length !== 1
              ? "s"
              : ""}
          </span>

        </div>

      </div>


      {/* =================================
          REJECT MODAL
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

    </>
  );
}

export default MentorLeaveTable;
