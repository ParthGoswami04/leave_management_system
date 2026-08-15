import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import {
  getAllUsers,
  updateUser,
  deleteUser,
} from "../api/adminApi";

import {
  COURSES,
  YEARS,
  SEMESTERS,
  SECTIONS,
} from "../constants/collegeData";

import Loader from "../components/Loader";

import {
  FaUsers,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaCalendarCheck,
  FaUserTie,
  FaSearch,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSave,
  FaPhone,
  FaEnvelope,
  FaIdCard,
} from "react-icons/fa";

import "../styles/ManageUsers.css";

/* =================================
   SEARCH COMPONENT
================================= */

const SearchBox = ({
  value,
  onChange,
  placeholder,
}) => (
  <div className="manage-search-wrapper">
    <FaSearch />

    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />

    {value && (
      <button
        onClick={() => onChange("")}
        type="button"
      >
        <FaTimes />
      </button>
    )}
  </div>
);


function ManageUsers() {
  const [users, setUsers] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [studentSearch, setStudentSearch] = useState("");
  const [mentorSearch, setMentorSearch] = useState("");
  const [organizerSearch, setOrganizerSearch] = useState("");
  const [hodSearch, setHodSearch] = useState("");

  const [updating, setUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",

    enrollmentNumber: "",
    course: "",
    department: "",
    year: "",
    semester: "",
    section: "",

    mentorCourse: "",
    mentorDepartment: "",
    mentorYear: "",
    mentorSection: "",

    isHOD: false,
  });

  /* ================================
     FETCH USERS
  ================================= */

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await getAllUsers();

      setUsers(response.data.data || []);
    } catch (error) {
      console.log("Fetch Users Error:", error);
    } finally {
      setLoading(false);
    }
  };

  /* ================================
     EDIT USER
  ================================= */

  const handleEdit = (user) => {
    setEditingUser(user);

    setFormData({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      role: user.role || "",

      enrollmentNumber: user.enrollmentNumber || "",
      course: user.course || "",
      department: user.department || "",
      year: user.year || "",
      semester: user.semester || "",
      section: user.section || "",

      mentorCourse: user.mentorCourse || "",
      mentorDepartment: user.mentorDepartment || "",
      mentorYear: user.mentorYear || "",
      mentorSection: user.mentorSection || "",

      isHOD: user.isHOD || false,
    });

    setShowModal(true);
  };

  /* ================================
     UPDATE USER
  ================================= */

  const handleUpdate = async () => {
    try {
      setUpdating(true);

      await updateUser(editingUser._id, formData);

      await fetchUsers();

      setShowModal(false);
      setEditingUser(null);
    } catch (error) {
      console.log("Update User Error:", error);
    } finally {
      setUpdating(false);
    }
  };

  /* ================================
     DELETE USER
  ================================= */

  const handleDelete = async (id, name) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      await deleteUser(id);

      alert("User Deleted Successfully");

      await fetchUsers();
    } catch (error) {
      console.log("Delete User Error:", error);

      alert(
        error.response?.data?.message ||
          "Delete Failed"
      );
    } finally {
      setDeletingId(null);
    }
  };

  /* ================================
     USERS
  ================================= */

  const visibleUsers = users.filter(
    (user) => user.role !== "admin"
  );

  const students = visibleUsers.filter((user) => {
    if (user.role !== "student") return false;

    const query = studentSearch.toLowerCase();

    return (
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.phone?.includes(studentSearch) ||
      user.enrollmentNumber
        ?.toLowerCase()
        .includes(query)
    );
  });

  const mentors = visibleUsers.filter((user) => {
    if (user.role !== "mentor") return false;

    const query = mentorSearch.toLowerCase();

    return (
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.phone?.includes(mentorSearch)
    );
  });

  const organizers = visibleUsers.filter((user) => {
    if (user.role !== "organizer") return false;

    const query = organizerSearch.toLowerCase();

    return (
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.phone?.includes(organizerSearch)
    );
  });

  const hods = visibleUsers.filter((user) => {
    if (user.role !== "hod") return false;

    const query = hodSearch.toLowerCase();

    return (
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.phone?.includes(hodSearch)
    );
  });

  /* ================================
     STATS
  ================================= */

  const totalStudents = visibleUsers.filter(
    (u) => u.role === "student"
  ).length;

  const totalMentors = visibleUsers.filter(
    (u) => u.role === "mentor"
  ).length;

  const totalOrganizers = visibleUsers.filter(
    (u) => u.role === "organizer"
  ).length;

  const totalHods = visibleUsers.filter(
    (u) => u.role === "hod"
  ).length;

  /* ================================
     FIELD COMPONENT
  ================================= */

  const InputField = ({
    label,
    value,
    onChange,
    type = "text",
    icon,
    disabled = false,
  }) => (
    <div className="manage-form-group">
      <label>
        {icon && (
          <span className="manage-label-icon">
            {icon}
          </span>
        )}
        {label}
      </label>

      <input
        type={type}
        className="manage-input"
        value={value}
        disabled={disabled}
        onChange={onChange}
      />
    </div>
  );

  const SelectField = ({
    label,
    value,
    onChange,
    children,
  }) => (
    <div className="manage-form-group">
      <label>{label}</label>

      <select
        className="manage-input"
        value={value}
        onChange={onChange}
      >
        {children}
      </select>
    </div>
  );

  /* ================================
     SECTION COMPONENT
  ================================= */

  const SectionHeader = ({
    icon,
    title,
    subtitle,
    color,
  }) => (
    <div className={`manage-section-header ${color}`}>
      <div className="manage-section-icon">
        {icon}
      </div>

      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </div>
  );

  if (loading) {
    return <Loader />;
  }

  return (
    <DashboardLayout>
      <div className="manage-users-page">

        {/* =================================
            PAGE HEADER
        ================================= */}

        <div className="manage-page-header">

          <div>
            <div className="manage-title-row">
              <div className="manage-title-icon">
                <FaUsers />
              </div>

              <div>
                <h1>Manage Users</h1>

                <p>
                  Manage students, mentors,
                  organizers and HOD accounts
                </p>
              </div>
            </div>
          </div>

          <div className="manage-total-badge">
            <FaUsers />
            <span>
              {visibleUsers.length} Users
            </span>
          </div>

        </div>

        {/* =================================
            STATISTICS
        ================================= */}

        <div className="manage-stats-grid">

          <div className="manage-stat-card stat-blue">
            <div className="manage-stat-icon">
              <FaUserGraduate />
            </div>

            <div>
              <span>Students</span>
              <strong>{totalStudents}</strong>
            </div>
          </div>

          <div className="manage-stat-card stat-green">
            <div className="manage-stat-icon">
              <FaChalkboardTeacher />
            </div>

            <div>
              <span>Mentors</span>
              <strong>{totalMentors}</strong>
            </div>
          </div>

          <div className="manage-stat-card stat-orange">
            <div className="manage-stat-icon">
              <FaCalendarCheck />
            </div>

            <div>
              <span>Organizers</span>
              <strong>{totalOrganizers}</strong>
            </div>
          </div>

          <div className="manage-stat-card stat-red">
            <div className="manage-stat-icon">
              <FaUserTie />
            </div>

            <div>
              <span>HODs</span>
              <strong>{totalHods}</strong>
            </div>
          </div>

        </div>

        {/* =================================
            STUDENTS
        ================================= */}

        <section className="manage-user-section">

          <SectionHeader
            icon={<FaUserGraduate />}
            title="Students"
            subtitle={`${students.length} student accounts`}
            color="section-blue"
          />

          <div className="manage-section-toolbar">

            <SearchBox
              value={studentSearch}
              onChange={setStudentSearch}
              placeholder="Search by name, enrollment, phone or email..."
            />

            <span className="manage-result-count">
              {students.length} Results
            </span>

          </div>

          <div className="manage-table-wrapper">

            <table className="manage-table">

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Enrollment</th>
                  <th>Course</th>
                  <th>Department</th>
                  <th>Academic</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {students.length === 0 ? (

                  <tr>
                    <td
                      colSpan="7"
                      className="manage-empty"
                    >
                      No students found
                    </td>
                  </tr>

                ) : (

                  students.map((user) => (

                    <tr key={user._id}>

                      <td>
                        <div className="manage-user-cell">

                          <div className="manage-avatar blue">
                            {user.name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </div>

                          <div>
                            <strong>
                              {user.name}
                            </strong>

                            <small>
                              Student
                            </small>
                          </div>

                        </div>
                      </td>

                      <td>
                        <span className="manage-id">
                          <FaIdCard />
                          {user.enrollmentNumber || "-"}
                        </span>
                      </td>

                      <td>
                        {user.course || "-"}
                      </td>

                      <td>
                        <span className="manage-dept">
                          {user.department || "-"}
                        </span>
                      </td>

                      <td>
                        <div className="manage-academic">
                          <strong>
                            {user.year || "-"} Year
                          </strong>

                          <small>
                            Sem {user.semester || "-"} •{" "}
                            {user.section || "-"}
                          </small>
                        </div>
                      </td>

                      <td>
                        <div className="manage-contact">

                          <span>
                            <FaPhone />
                            {user.phone || "-"}
                          </span>

                          <span>
                            <FaEnvelope />
                            {user.email || "-"}
                          </span>

                        </div>
                      </td>

                      <td>
                        <div className="manage-actions">

                          <button
                            className="manage-edit-btn"
                            onClick={() =>
                              handleEdit(user)
                            }
                          >
                            <FaEdit />
                            Edit
                          </button>

                          <button
                            className="manage-delete-btn"
                            disabled={
                              deletingId === user._id
                            }
                            onClick={() =>
                              handleDelete(
                                user._id,
                                user.name
                              )
                            }
                          >
                            <FaTrash />

                            {deletingId === user._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </section>

        {/* =================================
            MENTORS
        ================================= */}

        <section className="manage-user-section">

          <SectionHeader
            icon={<FaChalkboardTeacher />}
            title="Mentors"
            subtitle={`${mentors.length} mentor accounts`}
            color="section-green"
          />

          <div className="manage-section-toolbar">

            <SearchBox
              value={mentorSearch}
              onChange={setMentorSearch}
              placeholder="Search mentor by name, phone or email..."
            />

            <span className="manage-result-count">
              {mentors.length} Results
            </span>

          </div>

          <div className="manage-table-wrapper">

            <table className="manage-table">

              <thead>
                <tr>
                  <th>Mentor</th>
                  <th>Course</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Section</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {mentors.length === 0 ? (

                  <tr>
                    <td
                      colSpan="7"
                      className="manage-empty"
                    >
                      No mentors found
                    </td>
                  </tr>

                ) : (

                  mentors.map((user) => (

                    <tr key={user._id}>

                      <td>
                        <div className="manage-user-cell">

                          <div className="manage-avatar green">
                            {user.name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </div>

                          <div>
                            <strong>
                              {user.name}
                            </strong>

                            <small>
                              Mentor
                            </small>
                          </div>

                        </div>
                      </td>

                      <td>
                        {user.mentorCourse || "-"}
                      </td>

                      <td>
                        {user.mentorDepartment || "-"}
                      </td>

                      <td>
                        {user.mentorYear || "-"} Year
                      </td>

                      <td>
                        {user.mentorSection || "-"}
                      </td>

                      <td>
                        <div className="manage-contact">

                          <span>
                            <FaPhone />
                            {user.phone || "-"}
                          </span>

                          <span>
                            <FaEnvelope />
                            {user.email || "-"}
                          </span>

                        </div>
                      </td>

                      <td>
                        <div className="manage-actions">

                          <button
                            className="manage-edit-btn"
                            onClick={() =>
                              handleEdit(user)
                            }
                          >
                            <FaEdit />
                            Edit
                          </button>

                          <button
                            className="manage-delete-btn"
                            disabled={
                              deletingId === user._id
                            }
                            onClick={() =>
                              handleDelete(
                                user._id,
                                user.name
                              )
                            }
                          >
                            <FaTrash />

                            {deletingId === user._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </section>

        {/* =================================
            ORGANIZERS
        ================================= */}

        <section className="manage-user-section">

          <SectionHeader
            icon={<FaCalendarCheck />}
            title="Organizers"
            subtitle={`${organizers.length} organizer accounts`}
            color="section-orange"
          />

          <div className="manage-section-toolbar">

            <SearchBox
              value={organizerSearch}
              onChange={setOrganizerSearch}
              placeholder="Search organizer by name, phone or email..."
            />

            <span className="manage-result-count">
              {organizers.length} Results
            </span>

          </div>

          <div className="manage-table-wrapper">

            <table className="manage-table">

              <thead>
                <tr>
                  <th>Organizer</th>
                  <th>Course</th>
                  <th>Department</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {organizers.length === 0 ? (

                  <tr>
                    <td
                      colSpan="6"
                      className="manage-empty"
                    >
                      No organizers found
                    </td>
                  </tr>

                ) : (

                  organizers.map((user) => (

                    <tr key={user._id}>

                      <td>
                        <div className="manage-user-cell">

                          <div className="manage-avatar orange">
                            {user.name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </div>

                          <div>
                            <strong>
                              {user.name}
                            </strong>

                            <small>
                              Organizer
                            </small>
                          </div>

                        </div>
                      </td>

                      <td>
                        {user.course || "-"}
                      </td>

                      <td>
                        {user.department || "-"}
                      </td>

                      <td>
                        {user.phone || "-"}
                      </td>

                      <td>
                        {user.email || "-"}
                      </td>

                      <td>
                        <div className="manage-actions">

                          <button
                            className="manage-edit-btn"
                            onClick={() =>
                              handleEdit(user)
                            }
                          >
                            <FaEdit />
                            Edit
                          </button>

                          <button
                            className="manage-delete-btn"
                            disabled={
                              deletingId === user._id
                            }
                            onClick={() =>
                              handleDelete(
                                user._id,
                                user.name
                              )
                            }
                          >
                            <FaTrash />

                            {deletingId === user._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </section>

        {/* =================================
            HOD
        ================================= */}

        <section className="manage-user-section">

          <SectionHeader
            icon={<FaUserTie />}
            title="HOD"
            subtitle={`${hods.length} HOD accounts`}
            color="section-red"
          />

          <div className="manage-section-toolbar">

            <SearchBox
              value={hodSearch}
              onChange={setHodSearch}
              placeholder="Search HOD by name, phone or email..."
            />

            <span className="manage-result-count">
              {hods.length} Results
            </span>

          </div>

          <div className="manage-table-wrapper">

            <table className="manage-table">

              <thead>
                <tr>
                  <th>HOD</th>
                  <th>Course</th>
                  <th>Department</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {hods.length === 0 ? (

                  <tr>
                    <td
                      colSpan="6"
                      className="manage-empty"
                    >
                      No HOD found
                    </td>
                  </tr>

                ) : (

                  hods.map((user) => (

                    <tr key={user._id}>

                      <td>
                        <div className="manage-user-cell">

                          <div className="manage-avatar red">
                            {user.name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </div>

                          <div>
                            <strong>
                              {user.name}
                            </strong>

                            <small>
                              Head of Department
                            </small>
                          </div>

                        </div>
                      </td>

                      <td>
                        {user.course || "-"}
                      </td>

                      <td>
                        {user.department || "-"}
                      </td>

                      <td>
                        {user.phone || "-"}
                      </td>

                      <td>
                        {user.email || "-"}
                      </td>

                      <td>
                        <div className="manage-actions">

                          <button
                            className="manage-edit-btn"
                            onClick={() =>
                              handleEdit(user)
                            }
                          >
                            <FaEdit />
                            Edit
                          </button>

                          <button
                            className="manage-delete-btn"
                            disabled={
                              deletingId === user._id
                            }
                            onClick={() =>
                              handleDelete(
                                user._id,
                                user.name
                              )
                            }
                          >
                            <FaTrash />

                            {deletingId === user._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </section>

      </div>

      {/* =========================================
          EDIT USER MODAL
      ========================================= */}

      {showModal && (

        <div className="manage-modal-overlay">

          <div className="manage-modal">

            <div className="manage-modal-header">

              <div>

                <h3>
                  Edit User
                </h3>

                <p>
                  Update account and academic details
                </p>

              </div>

              <button
                className="manage-modal-close"
                onClick={() => {
                  setShowModal(false);
                  setEditingUser(null);
                }}
              >
                <FaTimes />
              </button>

            </div>

            <div className="manage-modal-body">

              {/* BASIC DETAILS */}

              <div className="manage-form-section">

                <div className="manage-form-section-title">

                  <div>
                    <FaUsers />
                  </div>

                  <div>
                    <h4>Basic Information</h4>
                    <p>
                      User account information
                    </p>
                  </div>

                </div>

                <div className="manage-form-grid">

                  <InputField
                    label="Full Name"
                    icon={<FaUserGraduate />}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                  />

                  <InputField
                    label="Email Address"
                    icon={<FaEnvelope />}
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                  />

                  <InputField
                    label="Phone Number"
                    icon={<FaPhone />}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value,
                      })
                    }
                  />

                  <SelectField
                    label="User Role"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        role: e.target.value,
                      })
                    }
                  >
                    <option value="student">
                      Student
                    </option>

                    <option value="organizer">
                      Organizer
                    </option>

                    <option value="mentor">
                      Mentor
                    </option>

                    <option value="hod">
                      HOD
                    </option>

                    <option value="admin">
                      Admin
                    </option>
                  </SelectField>

                </div>

              </div>

              {/* STUDENT */}

              {formData.role === "student" && (

                <div className="manage-form-section">

                  <div className="manage-form-section-title">

                    <div className="blue-icon">
                      <FaUserGraduate />
                    </div>

                    <div>
                      <h4>Student Details</h4>
                      <p>
                        Academic information
                      </p>
                    </div>

                  </div>

                  <div className="manage-form-grid">

                    <InputField
                      label="Enrollment Number"
                      value={
                        formData.enrollmentNumber
                      }
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          enrollmentNumber:
                            e.target.value,
                        })
                      }
                    />

                    <SelectField
                      label="Course"
                      value={formData.course}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          course: e.target.value,
                        })
                      }
                    >
                      <option value="">
                        Select Course
                      </option>

                      {COURSES.map((course) => (
                        <option
                          key={course}
                          value={course}
                        >
                          {course}
                        </option>
                      ))}
                    </SelectField>

                    <SelectField
                      label="Department"
                      value={formData.department}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          department:
                            e.target.value,
                        })
                      }
                    >
                      <option value="">
                        Select Department
                      </option>

                      <option value="CSE">CSE</option>
                      <option value="CS">CS</option>
                      <option value="IT">IT</option>
                      <option value="ECE">ECE</option>
                      <option value="EEE">EEE</option>
                      <option value="ME">
                        Mechanical
                      </option>
                      <option value="CE">
                        Civil
                      </option>
                    </SelectField>

                    <SelectField
                      label="Year"
                      value={formData.year}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          year: e.target.value,
                        })
                      }
                    >
                      {YEARS.map((year) => (
                        <option
                          key={year}
                          value={year}
                        >
                          {year} Year
                        </option>
                      ))}
                    </SelectField>

                    <SelectField
                      label="Semester"
                      value={formData.semester}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          semester:
                            e.target.value,
                        })
                      }
                    >
                      {SEMESTERS.map(
                        (semester) => (
                          <option
                            key={semester}
                            value={semester}
                          >
                            Semester {semester}
                          </option>
                        )
                      )}
                    </SelectField>

                    <SelectField
                      label="Section"
                      value={formData.section}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          section:
                            e.target.value,
                        })
                      }
                    >
                      <option value="">
                        Select Section
                      </option>

                      {SECTIONS.map((section) => (
                        <option
                          key={section}
                          value={section}
                        >
                          {section}
                        </option>
                      ))}
                    </SelectField>

                  </div>

                </div>

              )}

              {/* MENTOR */}

              {formData.role === "mentor" && (

                <div className="manage-form-section">

                  <div className="manage-form-section-title">

                    <div className="green-icon">
                      <FaChalkboardTeacher />
                    </div>

                    <div>
                      <h4>Mentor Details</h4>
                      <p>
                        Mentor assignment information
                      </p>
                    </div>

                  </div>

                  <div className="manage-form-grid">

                    <SelectField
                      label="Mentor Course"
                      value={
                        formData.mentorCourse
                      }
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mentorCourse:
                            e.target.value,
                        })
                      }
                    >
                      <option value="">
                        Select Course
                      </option>

                      {COURSES.map((course) => (
                        <option
                          key={course}
                          value={course}
                        >
                          {course}
                        </option>
                      ))}
                    </SelectField>

                    <SelectField
                      label="Mentor Department"
                      value={
                        formData.mentorDepartment
                      }
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mentorDepartment:
                            e.target.value,
                        })
                      }
                    >
                      <option value="">
                        Select Department
                      </option>

                      <option value="CSE">CSE</option>
                      <option value="CS">CS</option>
                      <option value="IT">IT</option>
                      <option value="ECE">ECE</option>
                      <option value="EEE">EEE</option>
                      <option value="ME">
                        Mechanical
                      </option>
                      <option value="CE">
                        Civil
                      </option>
                    </SelectField>

                    <SelectField
                      label="Mentor Year"
                      value={formData.mentorYear}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mentorYear:
                            e.target.value,
                        })
                      }
                    >
                      {YEARS.map((year) => (
                        <option
                          key={year}
                          value={year}
                        >
                          {year} Year
                        </option>
                      ))}
                    </SelectField>

                    <SelectField
                      label="Mentor Section"
                      value={
                        formData.mentorSection
                      }
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mentorSection:
                            e.target.value,
                        })
                      }
                    >
                      <option value="">
                        Select Section
                      </option>

                      {SECTIONS.map((section) => (
                        <option
                          key={section}
                          value={section}
                        >
                          {section}
                        </option>
                      ))}
                    </SelectField>

                  </div>

                </div>

              )}

              {/* ORGANIZER / HOD */}

              {(formData.role === "organizer" ||
                formData.role === "hod") && (

                <div className="manage-form-section">

                  <div className="manage-form-section-title">

                    <div className="orange-icon">
                      <FaCalendarCheck />
                    </div>

                    <div>
                      <h4>
                        {formData.role === "hod"
                          ? "HOD Details"
                          : "Organizer Details"}
                      </h4>

                      <p>
                        Department assignment
                      </p>
                    </div>

                  </div>

                  <div className="manage-form-grid">

                    <SelectField
                      label="Course"
                      value={formData.course}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          course: e.target.value,
                        })
                      }
                    >
                      <option value="">
                        Select Course
                      </option>

                      {COURSES.map((course) => (
                        <option
                          key={course}
                          value={course}
                        >
                          {course}
                        </option>
                      ))}
                    </SelectField>

                    <SelectField
                      label="Department"
                      value={formData.department}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          department:
                            e.target.value,
                        })
                      }
                    >
                      <option value="">
                        Select Department
                      </option>

                      <option value="CSE">CSE</option>
                      <option value="CS">CS</option>
                      <option value="IT">IT</option>
                      <option value="ECE">ECE</option>
                      <option value="EEE">EEE</option>
                      <option value="ME">
                        Mechanical
                      </option>
                      <option value="CE">
                        Civil
                      </option>
                    </SelectField>

                  </div>

                </div>

              )}

            </div>

            {/* MODAL FOOTER */}

            <div className="manage-modal-footer">

              <button
                className="manage-cancel-btn"
                onClick={() => {
                  setShowModal(false);
                  setEditingUser(null);
                }}
              >
                <FaTimes />
                Cancel
              </button>

              <button
                className="manage-save-btn"
                onClick={handleUpdate}
                disabled={updating}
              >
                <FaSave />

                {updating
                  ? "Saving Changes..."
                  : "Save Changes"}
              </button>

            </div>

          </div>

        </div>

      )}

    </DashboardLayout>
  );
}

export default ManageUsers;