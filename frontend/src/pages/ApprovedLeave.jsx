import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getApprovedMyLeaves } from "../api/leaveApi";
import { toast, ToastContainer } from "react-toastify";
import jsPDF from "jspdf";
import { FaDownload } from "react-icons/fa";
import Loader from "../components/Loader";

import "../styles/ApprovedLeave.css";

function ApprovedLeave() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApprovedLeaves();
  }, []);

  const fetchApprovedLeaves = async () => {
    try {
      const response = await getApprovedMyLeaves();

      setLeaves(response.data.data || []);
    } catch (error) {
      console.error("Approved Leave Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to load approved leaves"
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  /*
   * =========================================================
   * YOUR EXISTING downloadPDF FUNCTION
   * =========================================================
   *
   * Yahan tumhara existing downloadPDF(leave) function
   * exactly same rahega.
   *
   * Sirf UI change ki gayi hai.
   */

  const downloadPDF = (leave) => {
    const doc = new jsPDF("p", "mm", "a4");

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const margin = 15;
    const contentWidth = pageWidth - margin * 2;

    const primaryColor = [13, 110, 253];
    const successColor = [25, 135, 84];
    const darkColor = [33, 37, 41];
    const mutedColor = [108, 117, 125];
    const lightColor = [248, 249, 250];
    const borderColor = [220, 220, 220];

    let y = 15;

    const formatDatePDF = (date) => {
      if (!date) return "-";

      return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    };

    const formatDateTime = (date) => {
      if (!date) return "-";

      return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    };

    const addFooter = () => {
      doc.setTextColor(...mutedColor);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);

      doc.text(
        `Generated on: ${formatDateTime(new Date())}`,
        margin,
        pageHeight - 8
      );

      doc.text(
        "System Generated Duty Leave Approval Certificate",
        pageWidth - margin,
        pageHeight - 8,
        { align: "right" }
      );
    };

    const checkPageSpace = (requiredHeight = 20) => {
      if (y + requiredHeight > pageHeight - 18) {
        addFooter();
        doc.addPage();
        y = 18;
        return true;
      }

      return false;
    };

    const addSectionTitle = (title) => {
      checkPageSpace(18);

      doc.setFillColor(...primaryColor);

      doc.roundedRect(
        margin,
        y,
        contentWidth,
        9,
        2,
        2,
        "F"
      );

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);

      doc.text(title, margin + 5, y + 6);

      y += 14;

      doc.setTextColor(...darkColor);
    };

    const addField = (label, value, x, width) => {
      const text = String(value || "-");

      const lines = doc.splitTextToSize(text, width);

      const requiredHeight =
        Math.max(12, lines.length * 5 + 7);

      checkPageSpace(requiredHeight);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(...mutedColor);

      doc.text(label, x, y);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...darkColor);

      doc.text(lines, x, y + 5);

      return requiredHeight;
    };

    doc.setFillColor(...primaryColor);

    doc.rect(
      0,
      0,
      pageWidth,
      38,
      "F"
    );

    doc.setTextColor(255, 255, 255);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);

    doc.text(
      "CAMPUS DUTY LEAVE MANAGEMENT SYSTEM",
      pageWidth / 2,
      13,
      { align: "center" }
    );

    doc.setFontSize(12);

    doc.text(
      "DUTY LEAVE APPROVAL CERTIFICATE",
      pageWidth / 2,
      22,
      { align: "center" }
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);

    doc.text(
      "Official Leave Approval Record",
      pageWidth / 2,
      29,
      { align: "center" }
    );

    doc.setTextColor(...darkColor);

    y = 48;

    doc.setFillColor(...lightColor);

    doc.roundedRect(
      margin,
      y,
      contentWidth,
      20,
      3,
      3,
      "F"
    );

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...mutedColor);

    doc.text(
      "LEAVE ID",
      margin + 5,
      y + 7
    );

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...darkColor);

    doc.text(
      leave._id || "-",
      margin + 5,
      y + 13
    );

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...mutedColor);

    doc.text(
      "FINAL STATUS",
      pageWidth - 65,
      y + 7
    );

    doc.setTextColor(...successColor);
    doc.setFontSize(10);

    doc.text(
      leave.finalStatus || "Approved",
      pageWidth - 65,
      y + 14
    );

    y += 30;

    addSectionTitle("STUDENT DETAILS");

    addField(
      "Student Name",
      leave.student?.name,
      margin,
      75
    );

    addField(
      "Enrollment Number",
      leave.student?.enrollmentNumber,
      105,
      75
    );

    y += 13;

    addField(
      "Email",
      leave.student?.email,
      margin,
      75
    );

    addField(
      "Course",
      leave.student?.course,
      105,
      35
    );

    addField(
      "Year",
      leave.student?.year,
      145,
      20
    );

    addField(
      "Section",
      leave.student?.section,
      175,
      20
    );

    y += 15;

    addSectionTitle("EVENT DETAILS");

    addField(
      "Event Name",
      leave.event?.eventName ||
        leave.eventName,
      margin,
      85
    );

    addField(
      "Organizer",
      leave.organizer?.name ||
        leave.organizerName,
      110,
      75
    );

    y += 13;

    addField(
      "Venue",
      leave.event?.venue ||
        "Venue not specified",
      margin,
      85
    );

    addField(
      "Event Start",
      formatDatePDF(
        leave.event?.startDate
      ),
      110,
      35
    );

    addField(
      "Event End",
      formatDatePDF(
        leave.event?.endDate
      ),
      155,
      35
    );

    y += 15;

    addSectionTitle("LEAVE DETAILS");

    addField(
      "Leave From",
      formatDatePDF(
        leave.fromDate
      ),
      margin,
      75
    );

    addField(
      "Leave To",
      formatDatePDF(
        leave.toDate
      ),
      105,
      75
    );

    y += 13;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...mutedColor);

    doc.text(
      "Reason",
      margin,
      y
    );

    y += 5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...darkColor);

    const reasonLines =
      doc.splitTextToSize(
        leave.reason || "-",
        contentWidth
      );

    checkPageSpace(
      reasonLines.length * 5 + 10
    );

    doc.text(
      reasonLines,
      margin,
      y
    );

    y += reasonLines.length * 5 + 12;

    addSectionTitle("APPROVAL TIMELINE");

    const approvals = [
      {
        role: "Organizer",
        name: leave.organizer?.name,
        status: leave.organizerStatus,
        date: leave.organizerDecisionAt,
        remark: leave.organizerRemark,
      },
      {
        role: "Mentor",
        name: leave.mentor?.name,
        status: leave.mentorStatus,
        date: leave.mentorDecisionAt,
        remark: leave.mentorRemark,
      },
      {
        role: "HOD",
        name: leave.hod?.name,
        status: leave.hodStatus,
        date: leave.hodDecisionAt,
        remark: leave.hodRemark,
      },
    ];

    approvals.forEach((approval, index) => {
      checkPageSpace(34);

      doc.setFillColor(...lightColor);

      doc.roundedRect(
        margin,
        y,
        contentWidth,
        28,
        3,
        3,
        "F"
      );

      doc.setFillColor(...successColor);

      doc.circle(
        margin + 7,
        y + 8,
        4,
        "F"
      );

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);

      doc.text(
        String(index + 1),
        margin + 7,
        y + 10.5,
        { align: "center" }
      );

      doc.setTextColor(...darkColor);
      doc.setFontSize(10);

      doc.text(
        `${approval.role} Approval`,
        margin + 15,
        y + 7
      );

      doc.setTextColor(...successColor);
      doc.setFontSize(9);

      doc.text(
        approval.status || "Approved",
        pageWidth - margin - 5,
        y + 7,
        { align: "right" }
      );

      doc.setTextColor(...mutedColor);
      doc.setFontSize(7);

      doc.text(
        "Approved By",
        margin + 15,
        y + 14
      );

      doc.setTextColor(...darkColor);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);

      doc.text(
        approval.name || "-",
        margin + 40,
        y + 14
      );

      doc.setTextColor(...mutedColor);
      doc.setFont("helvetica", "bold");

      doc.text(
        "Date",
        110,
        y + 14
      );

      doc.setTextColor(...darkColor);
      doc.setFont("helvetica", "normal");

      doc.text(
        formatDateTime(
          approval.date
        ),
        123,
        y + 14
      );

      doc.setTextColor(...mutedColor);
      doc.setFont("helvetica", "bold");

      doc.text(
        "Remark",
        margin + 15,
        y + 21
      );

      doc.setTextColor(...darkColor);
      doc.setFont("helvetica", "normal");

      const remarkLines =
        doc.splitTextToSize(
          approval.remark ||
            "No remark",
          125
        );

      doc.text(
        remarkLines.slice(0, 1),
        margin + 32,
        y + 21
      );

      y += 33;
    });

    checkPageSpace(32);

    doc.setFillColor(...successColor);

    doc.roundedRect(
      margin,
      y,
      contentWidth,
      22,
      3,
      3,
      "F"
    );

    doc.setTextColor(255, 255, 255);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);

    doc.text(
      "FINAL APPROVAL: LEAVE APPROVED",
      pageWidth / 2,
      y + 9,
      { align: "center" }
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);

    doc.text(
      "Approved by Organizer, Mentor and HOD",
      pageWidth / 2,
      y + 16,
      { align: "center" }
    );

    y += 32;

    checkPageSpace(35);

    const boxGap = 5;
    const boxWidth =
      (contentWidth - boxGap * 2) / 3;

    const boxes = [
      {
        x: margin,
        title: "Organizer",
      },
      {
        x: margin + boxWidth + boxGap,
        title: "Mentor",
      },
      {
        x:
          margin +
          (boxWidth + boxGap) * 2,
        title: "HOD",
      },
    ];

    boxes.forEach((box) => {
      doc.setDrawColor(...borderColor);

      doc.rect(
        box.x,
        y,
        boxWidth,
        25
      );

      doc.setTextColor(...darkColor);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);

      doc.text(
        box.title,
        box.x + boxWidth / 2,
        y + 8,
        { align: "center" }
      );

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(...mutedColor);

      doc.text(
        "Digitally Approved",
        box.x + boxWidth / 2,
        y + 18,
        { align: "center" }
      );
    });

    addFooter();

    const safeEventName = (
      leave.eventName ||
      "Duty_Leave"
    )
      .replace(/[^a-z0-9]/gi, "_")
      .replace(/_+/g, "_");

    const enrollment =
      leave.student?.enrollmentNumber ||
      "Student";

    doc.save(
      `Duty_Leave_Certificate_${enrollment}_${safeEventName}.pdf`
    );
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <DashboardLayout>
      <ToastContainer />

      <div className="approved-page">

        {/* ================= HEADER ================= */}

        <div className="approved-page-header">

          <div>
            <div className="approved-eyebrow">
              STUDENT PORTAL
            </div>

            <h1>
              Approved Leaves
            </h1>

            <p>
              View your fully approved duty leave
              applications and download official certificates.
            </p>
          </div>

          <div className="approved-summary">

            <div className="summary-icon">
              ✓
            </div>

            <div>
              <span>Approved Applications</span>
              <strong>{leaves.length}</strong>
            </div>

          </div>

        </div>


        {/* ================= EMPTY STATE ================= */}

        {leaves.length === 0 ? (

          <div className="approved-empty">

            <div className="empty-icon">
              ✓
            </div>

            <h3>
              No Approved Leaves
            </h3>

            <p>
              Your fully approved duty leave records
              will appear here.
            </p>

          </div>

        ) : (

          <div className="approved-list">

            {leaves.map((leave, index) => (

              <article
                className="approved-card"
                key={leave._id}
              >

                {/* ================= CARD HEADER ================= */}

                <div className="approved-card-header">

                  <div className="event-heading">

                    <div className="event-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div>

                      <span className="approved-label">
                        APPROVED DUTY LEAVE
                      </span>

                      <h2>
                        {leave.event?.eventName ||
                          leave.eventName ||
                          "Duty Leave"}
                      </h2>

                      <p>
                        Official approval record
                      </p>

                    </div>

                  </div>


                  <div className="card-actions">

                    <span className="approved-status">
                      <span className="status-dot" />
                      {leave.finalStatus || "Approved"}
                    </span>

                    <button
                      className="download-btn"
                      onClick={() => downloadPDF(leave)}
                    >
                      <FaDownload />
                      <span>Download Certificate</span>
                    </button>

                  </div>

                </div>


                {/* ================= CARD BODY ================= */}

                <div className="approved-card-body">


                  {/* STUDENT */}

                  <section className="info-section">

                    <div className="section-heading">

                      <div className="section-line" />

                      <div>
                        <span>
                          INFORMATION
                        </span>

                        <h3>
                          Student Details
                        </h3>
                      </div>

                    </div>


                    <div className="info-grid">

                      <InfoItem
                        label="Student Name"
                        value={leave.student?.name}
                      />

                      <InfoItem
                        label="Enrollment Number"
                        value={
                          leave.student?.enrollmentNumber
                        }
                      />

                      <InfoItem
                        label="Email Address"
                        value={leave.student?.email}
                      />

                      <InfoItem
                        label="Course"
                        value={leave.student?.course}
                      />

                      <InfoItem
                        label="Department"
                        value={
                          leave.student?.department
                        }
                      />

                      <InfoItem
                        label="Academic Year"
                        value={leave.student?.year}
                      />

                      <InfoItem
                        label="Semester"
                        value={
                          leave.student?.semester
                        }
                      />

                      <InfoItem
                        label="Section"
                        value={
                          leave.student?.section
                        }
                      />

                    </div>

                  </section>


                  {/* EVENT */}

                  <section className="info-section">

                    <div className="section-heading">

                      <div className="section-line" />

                      <div>
                        <span>
                          EVENT
                        </span>

                        <h3>
                          Event Details
                        </h3>
                      </div>

                    </div>


                    <div className="info-grid">

                      <InfoItem
                        wide
                        label="Event Name"
                        value={
                          leave.event?.eventName ||
                          leave.eventName
                        }
                      />

                      <InfoItem
                        wide
                        label="Venue"
                        value={
                          leave.event?.venue ||
                          "Venue not specified"
                        }
                      />

                      <InfoItem
                        label="Event Start"
                        value={formatDate(
                          leave.event?.startDate
                        )}
                      />

                      <InfoItem
                        label="Event End"
                        value={formatDate(
                          leave.event?.endDate
                        )}
                      />

                      <InfoItem
                        label="Organizer"
                        value={
                          leave.organizer?.name ||
                          leave.organizerName
                        }
                      />

                    </div>

                  </section>


                  {/* LEAVE */}

                  <section className="info-section">

                    <div className="section-heading">

                      <div className="section-line" />

                      <div>
                        <span>
                          LEAVE
                        </span>

                        <h3>
                          Leave Details
                        </h3>
                      </div>

                    </div>


                    <div className="leave-date-row">

                      <div className="date-box">

                        <span>
                          LEAVE FROM
                        </span>

                        <strong>
                          {formatDate(
                            leave.fromDate
                          )}
                        </strong>

                      </div>


                      <div className="date-arrow">
                        →
                      </div>


                      <div className="date-box">

                        <span>
                          LEAVE TO
                        </span>

                        <strong>
                          {formatDate(
                            leave.toDate
                          )}
                        </strong>

                      </div>

                    </div>


                    <div className="reason-box">

                      <span>
                        REASON FOR LEAVE
                      </span>

                      <p>
                        {leave.reason || "-"}
                      </p>

                    </div>

                  </section>


                  {/* APPROVAL TIMELINE */}

                  <section className="info-section">

                    <div className="section-heading">

                      <div className="section-line" />

                      <div>
                        <span>
                          WORKFLOW
                        </span>

                        <h3>
                          Approval Timeline
                        </h3>
                      </div>

                    </div>


                    <div className="approval-timeline">

                      <ApprovalStep
                        number="01"
                        role="Organizer"
                        status={leave.organizerStatus}
                        name={leave.organizer?.name}
                        date={formatDate(
                          leave.organizerDecisionAt
                        )}
                        remark={
                          leave.organizerRemark
                        }
                      />

                      <ApprovalStep
                        number="02"
                        role="Mentor"
                        status={leave.mentorStatus}
                        name={leave.mentor?.name}
                        date={formatDate(
                          leave.mentorDecisionAt
                        )}
                        remark={
                          leave.mentorRemark
                        }
                      />

                      <ApprovalStep
                        number="03"
                        role="HOD"
                        status={leave.hodStatus}
                        name={leave.hod?.name}
                        date={formatDate(
                          leave.hodDecisionAt
                        )}
                        remark={
                          leave.hodRemark
                        }
                        last
                      />

                    </div>

                  </section>


                  {/* FINAL APPROVAL */}

                  <div className="final-approved">

                    <div className="final-check">
                      ✓
                    </div>

                    <div>
                      <span>
                        FINAL APPROVAL
                      </span>

                      <h3>
                        Leave Successfully Approved
                      </h3>

                      <p>
                        This duty leave has been approved
                        by Organizer, Mentor and HOD.
                      </p>
                    </div>

                    <div className="final-badge">
                      APPROVED
                    </div>

                  </div>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>

    </DashboardLayout>
  );
}


/* =========================================================
   SMALL REUSABLE UI COMPONENTS
========================================================= */

function InfoItem({
  label,
  value,
  wide = false,
}) {
  return (
    <div
      className={`info-item ${
        wide ? "info-item-wide" : ""
      }`}
    >
      <span>
        {label}
      </span>

      <strong>
        {value || "-"}
      </strong>
    </div>
  );
}


function ApprovalStep({
  number,
  role,
  status,
  name,
  date,
  remark,
  last = false,
}) {
  return (
    <div
      className={`approval-step ${
        last ? "approval-step-last" : ""
      }`}
    >

      <div className="timeline-marker">

        <div className="timeline-number">
          {number}
        </div>

        {!last && (
          <div className="timeline-line" />
        )}

      </div>


      <div className="approval-content">

        <div className="approval-top">

          <div>

            <span>
              {role.toUpperCase()} APPROVAL
            </span>

            <h4>
              {role}
            </h4>

          </div>

          <div className="approval-status">
            <span className="status-dot" />
            {status || "Approved"}
          </div>

        </div>


        <div className="approval-details">

          <div>
            <span>Approved By</span>
            <strong>
              {name || "-"}
            </strong>
          </div>

          <div>
            <span>Approved On</span>
            <strong>
              {date || "-"}
            </strong>
          </div>

          <div className="remark">
            <span>Remark</span>
            <strong>
              {remark || "No remark"}
            </strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ApprovedLeave;