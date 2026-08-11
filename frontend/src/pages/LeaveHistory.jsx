// import { useEffect, useState } from "react";
// import DashboardLayout from "../layouts/DashboardLayout";
// import API from "../api/axios";
// import { toast } from "react-toastify";
// import Loader from "../components/Loader";

// function LeaveHistory() {
//   const [search, setSearch] = useState("");
//   const [leaveData, setLeaveData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [statusFilter, setStatusFilter] = useState("All");
  
//   useEffect(() => {
//     fetchLeaves();
//   }, []);

//   const fetchLeaves = async () => {
//     try {
//       setLoading(true);
//       const response = await API.get("/leave/my-leaves");

//       setLeaveData(response.data.data);

//     } catch (error) {
//       toast.error("Failed to fetch leave history");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filteredLeaves = leaveData.filter((leave) => {
//     const matchesSearch = leave.eventName
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     const matchesStatus =
//       statusFilter === "All" || leave.finalStatus === statusFilter;

//     return matchesSearch && matchesStatus;
//   });

//   const getBadge = (status) => {
//     switch (status) {
//       case "Approved":
//         return "success";
//       case "Rejected":
//         return "danger";
//       default:
//         return "warning";
//     }
//   };

//   if (loading) {
//   return <Loader />;
// }

//   return (
//     <DashboardLayout>
//       <div className="card shadow border-0">

//         <div className="card-header bg-primary text-white">
//           <h4 className="mb-0">Leave History</h4>
//         </div>

//         <div className="card-body">

//           {/* Search & Filter */}
//           <div className="row mb-4">

//             <div className="col-md-6 mb-2">
//               <input
//                 type="text"
//                 className="form-control"
//                 placeholder="Search by Event Name"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//               />
//             </div>

//             <div className="col-md-3 mb-2">
//               <select
//                 className="form-select"
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//               >
//                 <option>All</option>
//                 <option>Pending</option>
//                 <option>Approved</option>
//                 <option>Rejected</option>
//               </select>
//             </div>

//           </div>

//           {/* Table */}
//           <div className="table-responsive">

//             <table className="table table-bordered table-hover align-middle">

//               <thead className="table-dark">
//                 <tr>
//                   <th>ID</th>
//                   <th>Event</th>
//                   <th>Leave From</th>
//                   <th>Leave To</th>
//                   <th>Status</th>
//                   <th>Proof</th>
//                 </tr>
//               </thead>

//               <tbody>

//                 {filteredLeaves.length > 0 ? (
//                   filteredLeaves.map((leave) => (
//                     <tr key={leave._id.slice(-6)}>
//                       <td>{leave._id.slice(-6)}</td>
//                       <td>{leave.eventName}</td>
//                       <td>{new Date(leave.fromDate).toLocaleDateString()}</td>
//                       <td>{new Date(leave.toDate).toLocaleDateString()}</td>

//                       <td style={{ minWidth: "250px" }}>

//                         <div className="mb-2">

//                           <strong>Organizer :</strong>

//                           <span
//                             className={`badge ms-2 bg-${getBadge(
//                               leave.organizerStatus
//                             )}`}
//                           >
//                             {leave.organizerStatus}
//                           </span>

//                         </div>

//                         {leave.organizerRemark && (
//                           <small className="text-muted d-block mb-2">
//                             <strong>Remark:</strong>{" "}
//                             {leave.organizerRemark}
//                           </small>
//                         )}

//                         <div className="mb-2">

//                           <strong>Mentor :</strong>

//                           <span
//                             className={`badge ms-2 bg-${getBadge(
//                               leave.mentorStatus
//                             )}`}
//                           >
//                             {leave.mentorStatus}
//                           </span>

//                         </div>

//                         {leave.mentorRemark && (
//                           <small className="text-muted d-block mb-2">
//                             <strong>Remark:</strong>{" "}
//                             {leave.mentorRemark}
//                           </small>
//                         )}

//                         <div className="mb-2">

//                           <strong>HOD :</strong>

//                           <span
//                             className={`badge ms-2 bg-${getBadge(
//                               leave.hodStatus
//                             )}`}
//                           >
//                             {leave.hodStatus}
//                           </span>

//                         </div>

//                         {leave.hodRemark && (
//                           <small className="text-muted d-block mb-2">
//                             <strong>Remark:</strong>{" "}
//                             {leave.hodRemark}
//                           </small>
//                         )}

//                         <hr />

//                         <div>

//                           <strong>Final :</strong>

//                           <span
//                             className={`badge ms-2 bg-${getBadge(
//                               leave.finalStatus
//                             )}`}
//                           >
//                             {leave.finalStatus}
//                           </span>

//                         </div>

//                       </td>

//                       <td>
//                           {leave.proof ? (
//                             <a
//                               href={leave.proof}
//                               target="_blank"
//                               rel="noreferrer"
//                               className="btn btn-sm btn-primary"
//                             >
//                               View
//                             </a>
//                           ) : (
//                             <span className="text-muted">
//                               Not Uploaded
//                             </span>
//                           )}
//                         </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td
//                       colSpan="6"
//                       className="text-center text-muted"
//                     >
//                       No Leave Records Found
//                     </td>
//                   </tr>
//                 )}

//               </tbody>

//             </table>

//           </div>

//         </div>

//       </div>
//     </DashboardLayout>
//   );
// }

// export default LeaveHistory;
import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import API from "../api/axios";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import {
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaFileAlt,
  FaChevronRight,
  FaClipboardList,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
} from "react-icons/fa";
import "../styles/leaveHistory.css";

function LeaveHistory() {
  const [search, setSearch] = useState("");
  const [leaveData, setLeaveData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      setLoading(true);

      const response = await API.get("/leave/my-leaves");

      setLeaveData(response.data.data || []);
    } catch (error) {
      console.error("Leave History Error:", error);
      toast.error("Failed to fetch leave history");
    } finally {
      setLoading(false);
    }
  };

  const filteredLeaves = leaveData.filter((leave) => {
    const eventName = leave.eventName || "";

    const matchesSearch = eventName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      leave.finalStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getBadgeClass = (status) => {
    switch (status) {
      case "Approved":
        return "lh-status approved";

      case "Rejected":
        return "lh-status rejected";

      default:
        return "lh-status pending";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved":
        return <FaCheckCircle />;

      case "Rejected":
        return <FaTimesCircle />;

      default:
        return <FaClock />;
    }
  };

  const getStats = () => {
    return {
      total: leaveData.length,

      approved: leaveData.filter(
        (leave) => leave.finalStatus === "Approved"
      ).length,

      pending: leaveData.filter(
        (leave) => leave.finalStatus === "Pending"
      ).length,

      rejected: leaveData.filter(
        (leave) => leave.finalStatus === "Rejected"
      ).length,
    };
  };

  const stats = getStats();

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getDuration = (from, to) => {
    if (!from || !to) return "—";

    const start = new Date(from);
    const end = new Date(to);

    const difference =
      Math.ceil(
        (end - start) / (1000 * 60 * 60 * 24)
      ) + 1;

    return `${difference} ${
      difference === 1 ? "Day" : "Days"
    }`;
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <DashboardLayout>
      <div className="leave-history-page">

        {/* ==========================================
            HEADER
        ========================================== */}

        <div className="lh-page-header">

          <div className="lh-header-left">

            <div className="lh-header-icon">
              <FaClipboardList />
            </div>

            <div>
              <span className="lh-eyebrow">
                STUDENT PORTAL
              </span>

              <h1>Leave History</h1>

              <p>
                Track and manage all your leave applications
                in one place.
              </p>
            </div>

          </div>

          <div className="lh-total-badge">
            <FaClipboardList />
            <span>
              {stats.total} Applications
            </span>
          </div>

        </div>


        {/* ==========================================
            STATISTICS
        ========================================== */}

        <div className="lh-stats-grid">

          <div className="lh-stat-card total">
            <div className="lh-stat-icon">
              <FaClipboardList />
            </div>

            <div>
              <span>Total Applications</span>
              <strong>{stats.total}</strong>
            </div>
          </div>


          <div className="lh-stat-card approved">
            <div className="lh-stat-icon">
              <FaCheckCircle />
            </div>

            <div>
              <span>Approved</span>
              <strong>{stats.approved}</strong>
            </div>
          </div>


          <div className="lh-stat-card pending">
            <div className="lh-stat-icon">
              <FaClock />
            </div>

            <div>
              <span>Pending</span>
              <strong>{stats.pending}</strong>
            </div>
          </div>


          <div className="lh-stat-card rejected">
            <div className="lh-stat-icon">
              <FaTimesCircle />
            </div>

            <div>
              <span>Rejected</span>
              <strong>{stats.rejected}</strong>
            </div>
          </div>

        </div>


        {/* ==========================================
            FILTER BAR
        ========================================== */}

        <div className="lh-filter-card">

          <div className="lh-search-box">

            <FaSearch />

            <input
              type="text"
              placeholder="Search by event name..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            {search && (
              <button
                className="lh-clear-search"
                onClick={() => setSearch("")}
              >
                ×
              </button>
            )}

          </div>


          <div className="lh-filter-select">

            <FaFilter />

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
            >
              <option value="All">
                All Status
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="Approved">
                Approved
              </option>

              <option value="Rejected">
                Rejected
              </option>
            </select>

          </div>

        </div>


        {/* ==========================================
            RESULTS INFO
        ========================================== */}

        <div className="lh-results-info">

          <span>
            Showing{" "}
            <strong>{filteredLeaves.length}</strong>{" "}
            of <strong>{leaveData.length}</strong>{" "}
            applications
          </span>

        </div>


        {/* ==========================================
            DESKTOP TABLE
        ========================================== */}

        <div className="lh-table-wrapper">

          <div className="lh-table-scroll">

            <table className="lh-table">

              <thead>
                <tr>
                  <th>Application</th>
                  <th>Event</th>
                  <th>Leave Period</th>
                  <th>Approval Status</th>
                  <th>Proof</th>
                </tr>
              </thead>

              <tbody>

                {filteredLeaves.length > 0 ? (

                  filteredLeaves.map((leave) => (

                    <tr key={leave._id}>

                      {/* Application */}

                      <td>

                        <div className="lh-application">

                          <div className="lh-application-icon">
                            <FaFileAlt />
                          </div>

                          <div>
                            <strong>
                              #{leave._id.slice(-6)}
                            </strong>

                            <span>
                              Leave Application
                            </span>
                          </div>

                        </div>

                      </td>


                      {/* Event */}

                      <td>

                        <div className="lh-event">

                          <strong>
                            {leave.eventName}
                          </strong>

                        </div>

                      </td>


                      {/* Dates */}

                      <td>

                        <div className="lh-date-container">

                          <div className="lh-date">

                            <FaCalendarAlt />

                            <div>
                              <span>From</span>
                              <strong>
                                {formatDate(
                                  leave.fromDate
                                )}
                              </strong>
                            </div>

                          </div>

                          <FaChevronRight className="lh-date-arrow" />

                          <div className="lh-date">

                            <FaCalendarAlt />

                            <div>
                              <span>To</span>
                              <strong>
                                {formatDate(
                                  leave.toDate
                                )}
                              </strong>
                            </div>

                          </div>

                        </div>

                        <span className="lh-duration">
                          {getDuration(
                            leave.fromDate,
                            leave.toDate
                          )}
                        </span>

                      </td>


                      {/* Status */}

                      <td>

                        <div className="lh-approval-list">

                          <div className="lh-approval-row">
                            <span>Organizer</span>

                            <span
                              className={getBadgeClass(
                                leave.organizerStatus
                              )}
                            >
                              {getStatusIcon(
                                leave.organizerStatus
                              )}

                              {leave.organizerStatus}
                            </span>
                          </div>


                          {leave.organizerRemark && (
                            <p className="lh-remark">
                              {leave.organizerRemark}
                            </p>
                          )}


                          <div className="lh-approval-row">
                            <span>Mentor</span>

                            <span
                              className={getBadgeClass(
                                leave.mentorStatus
                              )}
                            >
                              {getStatusIcon(
                                leave.mentorStatus
                              )}

                              {leave.mentorStatus}
                            </span>
                          </div>


                          {leave.mentorRemark && (
                            <p className="lh-remark">
                              {leave.mentorRemark}
                            </p>
                          )}


                          <div className="lh-approval-row">
                            <span>HOD</span>

                            <span
                              className={getBadgeClass(
                                leave.hodStatus
                              )}
                            >
                              {getStatusIcon(
                                leave.hodStatus
                              )}

                              {leave.hodStatus}
                            </span>
                          </div>


                          {leave.hodRemark && (
                            <p className="lh-remark">
                              {leave.hodRemark}
                            </p>
                          )}


                          <div className="lh-final-status">

                            <span>Final Status</span>

                            <span
                              className={getBadgeClass(
                                leave.finalStatus
                              )}
                            >
                              {getStatusIcon(
                                leave.finalStatus
                              )}

                              {leave.finalStatus}
                            </span>

                          </div>

                        </div>

                      </td>


                      {/* Proof */}

                      <td>

                        {leave.proof ? (

                          <a
                            href={leave.proof}
                            target="_blank"
                            rel="noreferrer"
                            className="lh-proof-btn"
                          >
                            <FaFileAlt />
                            View
                          </a>

                        ) : (

                          <span className="lh-no-proof">
                            Not Uploaded
                          </span>

                        )}

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="5"
                      className="lh-empty-cell"
                    >

                      <div className="lh-empty">

                        <div className="lh-empty-icon">
                          <FaClipboardList />
                        </div>

                        <h3>
                          No Leave Records Found
                        </h3>

                        <p>
                          Try changing your search or
                          status filter.
                        </p>

                      </div>

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>


        {/* ==========================================
            MOBILE CARDS
        ========================================== */}

        <div className="lh-mobile-list">

          {filteredLeaves.length > 0 ? (

            filteredLeaves.map((leave) => (

              <div
                className="lh-mobile-card"
                key={leave._id}
              >

                <div className="lh-mobile-top">

                  <div className="lh-mobile-app">

                    <div className="lh-application-icon">
                      <FaFileAlt />
                    </div>

                    <div>
                      <strong>
                        #{leave._id.slice(-6)}
                      </strong>

                      <span>
                        Application
                      </span>
                    </div>

                  </div>

                  <span
                    className={getBadgeClass(
                      leave.finalStatus
                    )}
                  >
                    {getStatusIcon(
                      leave.finalStatus
                    )}

                    {leave.finalStatus}
                  </span>

                </div>


                <div className="lh-mobile-event">

                  <span>EVENT</span>

                  <strong>
                    {leave.eventName}
                  </strong>

                </div>


                <div className="lh-mobile-dates">

                  <div>
                    <span>FROM</span>
                    <strong>
                      {formatDate(leave.fromDate)}
                    </strong>
                  </div>

                  <FaChevronRight />

                  <div>
                    <span>TO</span>
                    <strong>
                      {formatDate(leave.toDate)}
                    </strong>
                  </div>

                </div>


                <div className="lh-mobile-duration">
                  <FaCalendarAlt />
                  {getDuration(
                    leave.fromDate,
                    leave.toDate
                  )}
                </div>


                <div className="lh-mobile-approval">

                  <div className="lh-mobile-approval-title">
                    Approval Progress
                  </div>


                  <div className="lh-mobile-approval-row">

                    <span>Organizer</span>

                    <span
                      className={getBadgeClass(
                        leave.organizerStatus
                      )}
                    >
                      {getStatusIcon(
                        leave.organizerStatus
                      )}

                      {leave.organizerStatus}
                    </span>

                  </div>


                  <div className="lh-mobile-approval-row">

                    <span>Mentor</span>

                    <span
                      className={getBadgeClass(
                        leave.mentorStatus
                      )}
                    >
                      {getStatusIcon(
                        leave.mentorStatus
                      )}

                      {leave.mentorStatus}
                    </span>

                  </div>


                  <div className="lh-mobile-approval-row">

                    <span>HOD</span>

                    <span
                      className={getBadgeClass(
                        leave.hodStatus
                      )}
                    >
                      {getStatusIcon(
                        leave.hodStatus
                      )}

                      {leave.hodStatus}
                    </span>

                  </div>

                </div>


                <div className="lh-mobile-bottom">

                  {leave.proof ? (

                    <a
                      href={leave.proof}
                      target="_blank"
                      rel="noreferrer"
                      className="lh-proof-btn"
                    >
                      <FaFileAlt />
                      View Proof
                    </a>

                  ) : (

                    <span className="lh-no-proof">
                      No Proof Uploaded
                    </span>

                  )}

                </div>

              </div>

            ))

          ) : (

            <div className="lh-mobile-empty">

              <div className="lh-empty-icon">
                <FaClipboardList />
              </div>

              <h3>
                No Leave Records Found
              </h3>

              <p>
                Try changing your search or
                status filter.
              </p>

            </div>

          )}

        </div>

      </div>
    </DashboardLayout>
  );
}

export default LeaveHistory;
