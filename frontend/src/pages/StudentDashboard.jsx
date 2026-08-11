import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import API from "../api/axios";
import { getStudentEvents } from "../api/eventApi";
import Loader from "../components/Loader";

import {
  FaFileAlt,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaArrowRight,
} from "react-icons/fa";

import "../styles/StudentDashboard.css";

function StudentDashboard() {

  const navigate = useNavigate();

  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaves = async () => {

    try {

      const res = await API.get("/leave/my-leaves");

      setLeaves(res.data.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchLeaves();

  }, []);


  useEffect(() => {

    loadEvents();

  }, []);


  const loadEvents = async () => {

    try {

      const res = await getStudentEvents();

      console.log("Student Events =>", res.data);

    } catch (error) {

      console.log(error);

    }

  };


  const total = leaves.length;

  const pending = leaves.filter(
    (leave) => leave.finalStatus === "Pending"
  ).length;

  const approved = leaves.filter(
    (leave) => leave.finalStatus === "Approved"
  ).length;

  const rejected = leaves.filter(
    (leave) => leave.finalStatus === "Rejected"
  ).length;


  const getStatusClass = (status) => {

    if (status === "Approved") {
      return "approved";
    }

    if (status === "Rejected") {
      return "rejected";
    }

    return "pending";

  };


  if (loading) {

    return <Loader />;

  }


  return (

    <DashboardLayout>

      <div className="student-dashboard">


        {/* =================================
            HEADER
        ================================= */}

        <div className="student-dashboard-header">

          <div>

            <div className="student-dashboard-label">
              STUDENT PORTAL
            </div>

            <h1 className="student-dashboard-title">
              Student Dashboard
            </h1>

            <p className="student-dashboard-subtitle">
              Manage your duty leave applications and track their approval status.
            </p>

          </div>


          <button
            className="student-apply-btn"
            onClick={() => navigate("/apply-leave")}
          >

            <FaFileAlt className="me-2" />

            Apply New Leave

            <FaArrowRight className="ms-2" />

          </button>

        </div>


        {/* =================================
            STATISTICS
        ================================= */}

        <div className="row g-4">


          {/* TOTAL */}

          <div className="col-xl-3 col-md-6">

            <div className="student-stat-card">

              <div className="student-stat-content">

                <div className="student-stat-icon blue">

                  <FaFileAlt />

                </div>

                <div className="student-stat-label">
                  Total Applications
                </div>

                <div className="student-stat-number">
                  {total}
                </div>

                <div className="student-stat-description">
                  All leave requests
                </div>

              </div>

            </div>

          </div>


          {/* PENDING */}

          <div className="col-xl-3 col-md-6">

            <div className="student-stat-card">

              <div className="student-stat-content">

                <div className="student-stat-icon orange">

                  <FaClock />

                </div>

                <div className="student-stat-label">
                  Pending
                </div>

                <div className="student-stat-number">
                  {pending}
                </div>

                <div className="student-stat-description">
                  Awaiting approval
                </div>

              </div>

            </div>

          </div>


          {/* APPROVED */}

          <div className="col-xl-3 col-md-6">

            <div className="student-stat-card">

              <div className="student-stat-content">

                <div className="student-stat-icon green">

                  <FaCheckCircle />

                </div>

                <div className="student-stat-label">
                  Approved
                </div>

                <div className="student-stat-number">
                  {approved}
                </div>

                <div className="student-stat-description">
                  Successfully approved
                </div>

              </div>

            </div>

          </div>


          {/* REJECTED */}

          <div className="col-xl-3 col-md-6">

            <div className="student-stat-card">

              <div className="student-stat-content">

                <div className="student-stat-icon red">

                  <FaTimesCircle />

                </div>

                <div className="student-stat-label">
                  Rejected
                </div>

                <div className="student-stat-number">
                  {rejected}
                </div>

                <div className="student-stat-description">
                  Rejected applications
                </div>

              </div>

            </div>

          </div>


        </div>


        {/* =================================
            RECENT LEAVES
        ================================= */}

        <div className="student-requests-card">


          <div className="student-requests-header">

            <div>

              <h2 className="student-requests-title">
                Recent Leave Requests
              </h2>

              <p className="student-requests-subtitle">
                Overview of your latest duty leave applications
              </p>

            </div>


            <div className="student-request-count">

              {total} Requests

            </div>

          </div>


          <div className="student-table-wrapper">

            <table className="student-table">

              <thead>

                <tr>

                  <th>#</th>

                  <th>Event</th>

                  <th>From</th>

                  <th>To</th>

                  <th>Status</th>

                </tr>

              </thead>


              <tbody>


                {leaves.length === 0 ? (

                  <tr>

                    <td
                      colSpan="5"
                      className="student-empty-state"
                    >

                      No Leave Applications Found

                    </td>

                  </tr>

                ) : (

                  leaves.map((leave, index) => (

                    <tr key={leave._id}>


                      <td>

                        <div className="student-row-number">

                          {(index + 1)
                            .toString()
                            .padStart(2, "0")}

                        </div>

                      </td>


                      <td>

                        <span className="student-event-name">

                          {leave.eventName}

                        </span>

                      </td>


                      <td>

                        {new Date(
                          leave.fromDate
                        ).toLocaleDateString()}

                      </td>


                      <td>

                        {new Date(
                          leave.toDate
                        ).toLocaleDateString()}

                      </td>


                      <td>

                        <span
                          className={`student-status ${getStatusClass(
                            leave.finalStatus
                          )}`}
                        >

                          <span className="student-status-dot" />

                          {leave.finalStatus}

                        </span>

                      </td>


                    </tr>

                  ))

                )}


              </tbody>

            </table>

          </div>


        </div>


      </div>

    </DashboardLayout>

  );

}

export default StudentDashboard;