// export default ApplyLeave;
import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { toast, ToastContainer } from "react-toastify";
import API from "../api/axios";
import { getStudentEvents } from "../api/eventApi";
import Loader from "../components/Loader";
import "../styles/applyLeave.css";

function ApplyLeave() {
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [formData, setFormData] = useState({
      studentName: "",
      enrollmentNo: "",
      course: "",
      year: "",
      section: "",
      semester: "",

      event: "",
      eventName: "",

      organizer: "",      
      organizerId: "",    

      leaveFrom: "",
      leaveTo: "",
      reason: "",
      proof: null,
      });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setFormData((prev) => ({
        ...prev,
        studentName: user.name || "",
        enrollmentNo: user.enrollmentNumber || "",
        course: user.course || "",
        year: user.year || "",
        section: user.section || "",
        semester: user.semester || "",
      }));
    }
  }, []);


const handleChange = (e) => {
  const { name, value } = e.target;

  if (name === "event") {
    const selectedEvent = events.find(
      (event) => event._id === value
    );

    setFormData((prev) => ({
      ...prev,
      event: value,
      eventName: selectedEvent?.eventName || "",
      organizer: selectedEvent?.organizer?.name || "",
      organizerId: selectedEvent?.organizer?._id || "",

      // Event ki dates automatically fill hongi
      leaveFrom: selectedEvent?.startDate
        ? selectedEvent.startDate.split("T")[0]
        : "",

      leaveTo: selectedEvent?.endDate
        ? selectedEvent.endDate.split("T")[0]
        : "",
    }));

    return;
  }

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
        !formData.event ||
        !formData.leaveFrom ||
        !formData.leaveTo ||
        !formData.reason
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setSubmitLoading(true);
      const response = await API.post("/leave/apply", {
      event: formData.event,
      organizer: formData.organizerId,

      eventName: formData.eventName,
      organizer: formData.organizerId,
      organizerName: formData.organizer,

      fromDate: formData.leaveFrom,
      toDate: formData.leaveTo,
      reason: formData.reason,
    });

      toast.success(response.data.message);

      setFormData((prev) => ({
          event: "",
          organizerId: "",
          eventName: "",  
          organizer: "",
          leaveFrom: "",
          leaveTo: "",
          reason: "",
          proof: null,
      }));

      document.getElementById("proof").value = "";
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to apply leave"
      );
    }finally {

    setSubmitLoading(false);

  }
  };
  const [events, setEvents] = useState([]);
  useEffect(() => {
  fetchEvents();
}, []);

const fetchEvents = async () => {
  try {
    setLoading(true);
    const res = await getStudentEvents();

    setEvents(res.data.data);

  } catch (error) {

    console.log(error);

    toast.error("Failed to load events");

  }finally {

    setLoading(false);

  }
};

console.log("Events State:", events);

if (loading || submitLoading) {
  return <Loader />;
}
  return (
  <DashboardLayout>
    <ToastContainer />

    <div className="apply-leave-page">

      {/* Header */}
      <div className="apply-leave-header">
        <div>
          <span className="apply-leave-eyebrow">
            DUTY LEAVE MANAGEMENT
          </span>

          <h2>Apply for Duty Leave</h2>

          <p>
            Submit your duty leave application with the required event
            and supporting information.
          </p>
        </div>

        <div className="apply-leave-header-icon">
          <i className="bi bi-calendar-check"></i>
        </div>
      </div>


      <form onSubmit={handleSubmit}>

        {/* Student Information */}
        <div className="apply-section-card">

          <div className="apply-section-title">
            <div className="apply-section-icon">
              <i className="bi bi-person"></i>
            </div>

            <div>
              <h5>Student Information</h5>
              <span>Your registered student details</span>
            </div>
          </div>


          <div className="row g-4">

            <div className="col-12 col-md-6">
              <label>Student Name</label>

              <div className="apply-input-wrapper">
                <i className="bi bi-person"></i>

                <input
                  type="text"
                  value={formData.studentName}
                  readOnly
                />
              </div>
            </div>


            <div className="col-12 col-md-6">
              <label>Enrollment Number</label>

              <div className="apply-input-wrapper">
                <i className="bi bi-card-text"></i>

                <input
                  type="text"
                  value={formData.enrollmentNo}
                  readOnly
                />
              </div>
            </div>


            <div className="col-12 col-md-6">
              <label>Course</label>

              <div className="apply-input-wrapper">
                <i className="bi bi-mortarboard"></i>

                <input
                  type="text"
                  value={formData.course}
                  readOnly
                />
              </div>
            </div>


            <div className="col-12 col-md-6">
              <label>Year</label>

              <div className="apply-input-wrapper">
                <i className="bi bi-calendar3"></i>

                <input
                  type="text"
                  value={formData.year}
                  readOnly
                />
              </div>
            </div>


            <div className="col-12 col-md-6">
              <label>Section</label>

              <div className="apply-input-wrapper">
                <i className="bi bi-diagram-3"></i>

                <input
                  type="text"
                  value={formData.section}
                  readOnly
                />
              </div>
            </div>


            <div className="col-12 col-md-6">
              <label>Semester</label>

              <div className="apply-input-wrapper">
                <i className="bi bi-book"></i>

                <input
                  type="text"
                  value={formData.semester}
                  readOnly
                />
              </div>
            </div>

          </div>
        </div>


        {/* Leave Details */}
        <div className="apply-section-card">

          <div className="apply-section-title">
            <div className="apply-section-icon blue">
              <i className="bi bi-calendar-event"></i>
            </div>

            <div>
              <h5>Leave Details</h5>
              <span>Select the event for which you need duty leave</span>
            </div>
          </div>


          <div className="row g-4">

            {/* Event */}
            <div className="col-12 col-md-6">

              <label>
                Event <span>*</span>
              </label>

              <div className="apply-input-wrapper">

                <i className="bi bi-calendar-event"></i>

                <select
                  name="event"
                  value={formData.event}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select Event
                  </option>

                  {events.map((event) => (
                    <option
                      key={event._id}
                      value={event._id}
                    >
                      {event.eventName}
                    </option>
                  ))}
                </select>

              </div>

            </div>


            {/* Organizer */}
            <div className="col-12 col-md-6">

              <label>Organizer</label>

              <div className="apply-input-wrapper">

                <i className="bi bi-person-badge"></i>

                <input
                  type="text"
                  value={formData.organizer}
                  readOnly
                />

              </div>

            </div>


            {/* From */}
            <div className="col-12 col-md-6">

              <label>Leave From</label>

              <div className="apply-input-wrapper">

                <i className="bi bi-calendar2-minus"></i>

                <input
                  type="date"
                  name="leaveFrom"
                  value={formData.leaveFrom}
                  readOnly
                  required
                />

              </div>

            </div>


            {/* To */}
            <div className="col-12 col-md-6">

              <label>Leave To</label>

              <div className="apply-input-wrapper">

                <i className="bi bi-calendar2-plus"></i>

                <input
                  type="date"
                  name="leaveTo"
                  value={formData.leaveTo}
                  readOnly
                  required
                />

              </div>

            </div>


            {/* Reason */}
            <div className="col-12">

              <label>
                Reason <span>*</span>
              </label>

              <div className="apply-textarea-wrapper">

                <i className="bi bi-chat-left-text"></i>

                <textarea
                  rows="5"
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  placeholder="Explain the reason for your duty leave..."
                  required
                />

              </div>

            </div>


            {/* Proof */}
            <div className="col-12">

              <label>Supporting Proof</label>

              <div className="apply-file-box">

                <div className="apply-file-icon">
                  <i className="bi bi-cloud-arrow-up"></i>
                </div>

                <div className="apply-file-content">

                  <strong>Upload supporting document</strong>

                  <span>
                    PDF, JPG, JPEG or PNG
                  </span>

                </div>

                <input
                  type="file"
                  id="proof"
                  name="proof"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleChange}
                />

              </div>

              <small className="apply-help-text">
                Optional — upload any document supporting your duty leave request.
              </small>

            </div>

          </div>

        </div>


        {/* Bottom Action */}
        <div className="apply-submit-card">

          <div className="apply-submit-info">

            <div className="apply-submit-check">
              <i className="bi bi-shield-check"></i>
            </div>

            <div>
              <strong>Ready to submit?</strong>

              <span>
                Please verify your information before applying.
              </span>
            </div>

          </div>


          <button
            type="submit"
            className="apply-submit-btn"
            disabled={submitLoading}
          >

            {submitLoading ? (
              <>
                <span className="spinner-border spinner-border-sm"></span>
                Submitting...
              </>
            ) : (
              <>
                <i className="bi bi-send"></i>
                Apply Leave
              </>
            )}

          </button>

        </div>

      </form>

    </div>
  </DashboardLayout>
);
}

export default ApplyLeave;