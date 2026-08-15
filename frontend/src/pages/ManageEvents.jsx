import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import {
  FaCalendarAlt,
  FaCalendarCheck,
  FaEdit,
  FaTrash,
  FaSearch,
  FaPlus,
  FaTimes,
  FaSave,
  FaUserTie,
  FaMapMarkerAlt,
  FaUsers,
  FaGraduationCap,
  FaLayerGroup,
  FaInfoCircle,
  FaClock,
} from "react-icons/fa";

import DashboardLayout from "../layouts/DashboardLayout";

import {
  createEvent,
  getOrganizers,
  getEvents,
  deleteEvent,
  updateEvent,
} from "../api/eventApi";

import "../styles/ManageEvents.css";

const INITIAL_FORM = {
  eventName: "",
  organizer: "",
  course: "",
  year: "",
  section: "",
  venue: "",
  maxParticipants: "",
  description: "",
  startDate: "",
  endDate: "",
};

function ManageEvents() {
  const [organizers, setOrganizers] = useState([]);
  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [editingEventId, setEditingEventId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [formData, setFormData] = useState(INITIAL_FORM);

  /* ================================
     FETCH DATA
  ================================= */

  useEffect(() => {
    fetchOrganizers();
    fetchEvents();
  }, []);

  const fetchOrganizers = async () => {
    try {
      const res = await getOrganizers();

      setOrganizers(res.data.data || []);
    } catch (error) {
      console.log(error);

      toast.error("Failed to load organizers");
    }
  };

  const fetchEvents = async () => {
    try {
      setLoading(true);

      const res = await getEvents();

      setEvents(res.data.data || []);
    } catch (error) {
      console.log(error);

      toast.error("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  /* ================================
     FORM
  ================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM);
    setEditingEventId(null);
  };

  /* ================================
     EDIT
  ================================= */

  const handleEdit = (event) => {
    setEditingEventId(event._id);

    setFormData({
      eventName: event.eventName || "",
      organizer: event.organizer?._id || event.organizer || "",
      course: event.course || "",
      year: event.year || "",
      section: event.section || "",
      venue: event.venue || "",
      maxParticipants: event.maxParticipants || "",
      description: event.description || "",
      startDate: event.startDate
        ? event.startDate.split("T")[0]
        : "",
      endDate: event.endDate
        ? event.endDate.split("T")[0]
        : "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* ================================
     SUBMIT
  ================================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.eventName.trim() ||
      !formData.organizer ||
      !formData.course ||
      !formData.year ||
      !formData.section ||
      !formData.startDate ||
      !formData.endDate
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    if (
      new Date(formData.endDate) <
      new Date(formData.startDate)
    ) {
      toast.error("End date cannot be before start date");
      return;
    }

    if (
      formData.maxParticipants &&
      Number(formData.maxParticipants) <= 0
    ) {
      toast.error("Maximum participants must be greater than 0");
      return;
    }

    try {
      setSaving(true);

      if (editingEventId) {
        await updateEvent(editingEventId, formData);

        toast.success("Event updated successfully");
      } else {
        await createEvent(formData);

        toast.success("Event created successfully");
      }

      await fetchEvents();

      resetForm();
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to save event"
      );
    } finally {
      setSaving(false);
    }
  };

  /* ================================
     DELETE
  ================================= */

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const res = await deleteEvent(id);

      toast.success(
        res.data?.message ||
          "Event deleted successfully"
      );

      await fetchEvents();
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Delete failed"
      );
    } finally {
      setDeletingId(null);
    }
  };

  /* ================================
     FILTER EVENTS
  ================================= */

  const filteredEvents = useMemo(() => {
    const query = search.toLowerCase().trim();

    return events.filter((event) => {
      const matchesSearch =
        !query ||
        event.eventName
          ?.toLowerCase()
          .includes(query) ||
        event.organizer?.name
          ?.toLowerCase()
          .includes(query) ||
        event.course
          ?.toLowerCase()
          .includes(query) ||
        event.venue
          ?.toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && event.isActive) ||
        (statusFilter === "inactive" && !event.isActive);

      return matchesSearch && matchesStatus;
    });
  }, [events, search, statusFilter]);

  /* ================================
     STATS
  ================================= */

  const totalEvents = events.length;

  const activeEvents = events.filter(
    (event) => event.isActive
  ).length;

  const inactiveEvents = events.filter(
    (event) => !event.isActive
  ).length;

  const totalParticipants = events.reduce(
    (total, event) =>
      total + Number(event.maxParticipants || 0),
    0
  );

  /* ================================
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

  return (
    <DashboardLayout>
      <div className="manage-events-page">

        {/* =================================
            PAGE HEADER
        ================================= */}

        <div className="events-page-header">

          <div className="events-title-wrapper">

            <div className="events-title-icon">
              <FaCalendarAlt />
            </div>

            <div>
              <div className="events-title-row">
                <h1>Manage Events</h1>

                <span className="events-count-badge">
                  {totalEvents} Events
                </span>
              </div>

              <p>
                Create, manage and monitor college
                events from one place.
              </p>
            </div>

          </div>

          <button
            className="events-new-btn"
            onClick={() => {
              resetForm();

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
          >
            <FaPlus />
            Create New Event
          </button>

        </div>

        {/* =================================
            STATS
        ================================= */}

        <div className="events-stats-grid">

          <div className="events-stat-card blue">
            <div className="events-stat-icon">
              <FaCalendarAlt />
            </div>

            <div>
              <span>Total Events</span>
              <strong>{totalEvents}</strong>
            </div>
          </div>

          <div className="events-stat-card green">
            <div className="events-stat-icon">
              <FaCalendarCheck />
            </div>

            <div>
              <span>Active Events</span>
              <strong>{activeEvents}</strong>
            </div>
          </div>

          <div className="events-stat-card red">
            <div className="events-stat-icon">
              <FaClock />
            </div>

            <div>
              <span>Inactive Events</span>
              <strong>{inactiveEvents}</strong>
            </div>
          </div>

          <div className="events-stat-card purple">
            <div className="events-stat-icon">
              <FaUsers />
            </div>

            <div>
              <span>Total Capacity</span>
              <strong>{totalParticipants}</strong>
            </div>
          </div>

        </div>

        {/* =================================
            CREATE / EDIT FORM
        ================================= */}

        <section className="events-form-card">

          <div className="events-form-header">

            <div className="events-form-heading">

              <div className="events-form-header-icon">
                {editingEventId ? (
                  <FaEdit />
                ) : (
                  <FaPlus />
                )}
              </div>

              <div>
                <h2>
                  {editingEventId
                    ? "Edit Event"
                    : "Create New Event"}
                </h2>

                <p>
                  {editingEventId
                    ? "Update event information and details"
                    : "Fill in the details to create a new college event"}
                </p>
              </div>

            </div>

            {editingEventId && (
              <button
                type="button"
                className="events-cancel-top"
                onClick={resetForm}
              >
                <FaTimes />
                Cancel Edit
              </button>
            )}

          </div>

          <form
            className="events-form"
            onSubmit={handleSubmit}
          >

            {/* BASIC INFORMATION */}

            <div className="events-form-section">

              <div className="events-section-title">
                <div>
                  <FaInfoCircle />
                </div>

                <div>
                  <h3>Basic Information</h3>
                  <p>
                    General information about the event
                  </p>
                </div>
              </div>

              <div className="events-form-grid">

                <div className="events-field full">

                  <label>
                    Event Name
                    <span>*</span>
                  </label>

                  <div className="events-input-wrapper">
                    <FaCalendarAlt />

                    <input
                      type="text"
                      name="eventName"
                      value={formData.eventName}
                      onChange={handleChange}
                      placeholder="Enter event name"
                    />
                  </div>

                </div>

                <div className="events-field">

                  <label>
                    Organizer
                    <span>*</span>
                  </label>

                  <div className="events-input-wrapper">
                    <FaUserTie />

                    <select
                      name="organizer"
                      value={formData.organizer}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select Organizer
                      </option>

                      {organizers.map((org) => (
                        <option
                          key={org._id}
                          value={org._id}
                        >
                          {org.name}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                <div className="events-field">

                  <label>
                    Venue
                  </label>

                  <div className="events-input-wrapper">
                    <FaMapMarkerAlt />

                    <input
                      type="text"
                      name="venue"
                      value={formData.venue}
                      onChange={handleChange}
                      placeholder="e.g. Seminar Hall"
                    />
                  </div>

                </div>

              </div>

            </div>

            {/* TARGET AUDIENCE */}

            <div className="events-form-section">

              <div className="events-section-title">
                <div>
                  <FaGraduationCap />
                </div>

                <div>
                  <h3>Target Audience</h3>
                  <p>
                    Define which students can participate
                  </p>
                </div>
              </div>

              <div className="events-form-grid">

                <div className="events-field">

                  <label>
                    Course
                    <span>*</span>
                  </label>

                  <div className="events-input-wrapper">
                    <FaGraduationCap />

                    <select
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select Course
                      </option>

                      <option value="B.Tech">
                        B.Tech
                      </option>

                      <option value="BCA">
                        BCA
                      </option>

                      <option value="BBA">
                        BBA
                      </option>
                    </select>
                  </div>

                </div>

                <div className="events-field">

                  <label>
                    Year
                    <span>*</span>
                  </label>

                  <div className="events-input-wrapper">
                    <FaLayerGroup />

                    <select
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select Year
                      </option>

                      <option value="1">
                        1st Year
                      </option>

                      <option value="2">
                        2nd Year
                      </option>

                      <option value="3">
                        3rd Year
                      </option>

                      <option value="4">
                        4th Year
                      </option>
                    </select>
                  </div>

                </div>

                <div className="events-field">

                  <label>
                    Section
                    <span>*</span>
                  </label>

                  <div className="events-input-wrapper">
                    <FaUsers />

                    <select
                      name="section"
                      value={formData.section}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select Section
                      </option>

                      <option value="A">
                        Section A
                      </option>

                      <option value="B">
                        Section B
                      </option>

                      <option value="C">
                        Section C
                      </option>
                    </select>
                  </div>

                </div>

                <div className="events-field">

                  <label>
                    Maximum Participants
                  </label>

                  <div className="events-input-wrapper">
                    <FaUsers />

                    <input
                      type="number"
                      min="1"
                      name="maxParticipants"
                      value={formData.maxParticipants}
                      onChange={handleChange}
                      placeholder="e.g. 100"
                    />
                  </div>

                </div>

              </div>

            </div>

            {/* SCHEDULE */}

            <div className="events-form-section">

              <div className="events-section-title">
                <div>
                  <FaClock />
                </div>

                <div>
                  <h3>Event Schedule</h3>
                  <p>
                    Select the event start and end dates
                  </p>
                </div>
              </div>

              <div className="events-form-grid">

                <div className="events-field">

                  <label>
                    Start Date
                    <span>*</span>
                  </label>

                  <div className="events-input-wrapper">
                    <FaCalendarAlt />

                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                    />
                  </div>

                </div>

                <div className="events-field">

                  <label>
                    End Date
                    <span>*</span>
                  </label>

                  <div className="events-input-wrapper">
                    <FaCalendarCheck />

                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                    />
                  </div>

                </div>

              </div>

            </div>

            {/* DESCRIPTION */}

            <div className="events-form-section">

              <div className="events-section-title">
                <div>
                  <FaInfoCircle />
                </div>

                <div>
                  <h3>Event Description</h3>
                  <p>
                    Provide additional information about the event
                  </p>
                </div>
              </div>

              <div className="events-field">

                <label>Description</label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write a short description about the event..."
                />

              </div>

            </div>

            {/* ACTIONS */}

            <div className="events-form-actions">

              <button
                type="button"
                className="events-secondary-btn"
                onClick={resetForm}
                disabled={saving}
              >
                <FaTimes />
                Clear
              </button>

              <button
                type="submit"
                className="events-primary-btn"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <span className="events-spinner" />
                    {editingEventId
                      ? "Updating..."
                      : "Creating..."}
                  </>
                ) : (
                  <>
                    {editingEventId ? (
                      <FaSave />
                    ) : (
                      <FaPlus />
                    )}

                    {editingEventId
                      ? "Update Event"
                      : "Create Event"}
                  </>
                )}
              </button>

            </div>

          </form>

        </section>

        {/* =================================
            EVENT LIST
        ================================= */}

        <section className="events-list-card">

          <div className="events-list-header">

            <div className="events-list-title">

              <div className="events-list-icon">
                <FaCalendarCheck />
              </div>

              <div>
                <h2>Event List</h2>
                <p>
                  Manage all created events
                </p>
              </div>

            </div>

            <div className="events-list-count">
              {filteredEvents.length} Results
            </div>

          </div>

          {/* SEARCH / FILTER */}

          <div className="events-toolbar">

            <div className="events-search">

              <FaSearch />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search event, organizer, course or venue..."
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                >
                  <FaTimes />
                </button>
              )}

            </div>

            <div className="events-filter">

              <button
                className={
                  statusFilter === "all"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setStatusFilter("all")
                }
              >
                All
              </button>

              <button
                className={
                  statusFilter === "active"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setStatusFilter("active")
                }
              >
                Active
              </button>

              <button
                className={
                  statusFilter === "inactive"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setStatusFilter("inactive")
                }
              >
                Inactive
              </button>

            </div>

          </div>

          {/* TABLE */}

          <div className="events-table-wrapper">

            {loading ? (

              <div className="events-loading">

                <div className="events-loading-spinner" />

                <h3>Loading Events...</h3>

                <p>
                  Please wait while we fetch your events.
                </p>

              </div>

            ) : filteredEvents.length === 0 ? (

              <div className="events-empty">

                <div className="events-empty-icon">
                  <FaCalendarAlt />
                </div>

                <h3>No Events Found</h3>

                <p>
                  {search
                    ? "Try changing your search or filter."
                    : "Create your first event using the form above."}
                </p>

                {search && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setStatusFilter("all");
                    }}
                  >
                    Clear Filters
                  </button>
                )}

              </div>

            ) : (

              <table className="events-table">

                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Organizer</th>
                    <th>Audience</th>
                    <th>Schedule</th>
                    <th>Venue</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredEvents.map((event) => (

                    <tr key={event._id}>

                      {/* EVENT */}

                      <td>

                        <div className="event-name-cell">

                          <div className="event-avatar">
                            <FaCalendarAlt />
                          </div>

                          <div>
                            <strong>
                              {event.eventName}
                            </strong>

                            <small>
                              {event.description
                                ? event.description.length >
                                  55
                                  ? `${event.description.slice(
                                      0,
                                      55
                                    )}...`
                                  : event.description
                                : "No description"}
                            </small>
                          </div>

                        </div>

                      </td>

                      {/* ORGANIZER */}

                      <td>

                        <div className="event-organizer-cell">

                          <div className="event-mini-avatar">
                            {event.organizer?.name
                              ?.charAt(0)
                              ?.toUpperCase() || "O"}
                          </div>

                          <span>
                            {event.organizer?.name ||
                              "Unknown"}
                          </span>

                        </div>

                      </td>

                      {/* AUDIENCE */}

                      <td>

                        <div className="event-audience">

                          <strong>
                            {event.course || "-"}
                          </strong>

                          <span>
                            Year {event.year || "-"} •{" "}
                            Section{" "}
                            {event.section || "-"}
                          </span>

                        </div>

                      </td>

                      {/* DATES */}

                      <td>

                        <div className="event-dates">

                          <span>
                            <FaCalendarAlt />
                            {formatDate(
                              event.startDate
                            )}
                          </span>

                          <span>
                            <FaCalendarCheck />
                            {formatDate(
                              event.endDate
                            )}
                          </span>

                        </div>

                      </td>

                      {/* VENUE */}

                      <td>

                        <div className="event-venue">

                          <FaMapMarkerAlt />

                          <span>
                            {event.venue || "Not specified"}
                          </span>

                        </div>

                      </td>

                      {/* STATUS */}

                      <td>

                        {event.isActive ? (

                          <span className="event-status active">
                            <span />
                            Active
                          </span>

                        ) : (

                          <span className="event-status inactive">
                            <span />
                            Inactive
                          </span>

                        )}

                      </td>

                      {/* ACTIONS */}

                      <td>

                        <div className="event-actions">

                          <button
                            className="event-edit-btn"
                            onClick={() =>
                              handleEdit(event)
                            }
                            title="Edit Event"
                          >
                            <FaEdit />
                          </button>

                          <button
                            className="event-delete-btn"
                            disabled={
                              deletingId === event._id
                            }
                            onClick={() =>
                              handleDelete(event._id)
                            }
                            title="Delete Event"
                          >
                            {deletingId === event._id ? (
                              <span className="events-small-spinner" />
                            ) : (
                              <FaTrash />
                            )}
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            )}

          </div>

        </section>

      </div>
    </DashboardLayout>
  );
}

export default ManageEvents;