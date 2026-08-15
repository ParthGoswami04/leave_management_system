import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { createUser } from "../api/adminApi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  COURSES,
  YEARS,
  SEMESTERS,
  SECTIONS,
} from "../constants/collegeData";

import Loader from "../components/Loader";

import {
  FaUserPlus,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaCalendarCheck,
  FaUserTie,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaIdCard,
  FaBook,
  FaBuilding,
  FaGraduationCap,
  FaLayerGroup,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

import "../styles/CreateUser.css";

function CreateUser() {
  const [creating, setCreating] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "student",

    enrollmentNumber: "",

    course: "",
    department: "",
    year: 1,
    semester: 1,
    section: "",

    mentorCourse: "",
    mentorDepartment: "",
    mentorYear: 1,
    mentorSemester: 1,
    mentorSection: "",
  });

  const [confirmPassword, setConfirmPassword] =
    useState("");

  /* =================================
     HANDLE CHANGE
  ================================= */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* =================================
     HANDLE SUBMIT
  ================================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* PHONE VALIDATION */

    if (!formData.phone || formData.phone.length !== 10) {
      toast.error("Phone number must be exactly 10 digits");
      return;
    }

    /* ENROLLMENT VALIDATION */

    if (
      formData.role === "student" &&
      formData.enrollmentNumber.length !== 10
    ) {
      toast.error(
        "Enrollment number must be exactly 10 digits"
      );
      return;
    }

    /* NAME */

    if (!formData.name.trim()) {
      toast.error("Name is required");
      return;
    }

    /* EMAIL */

    if (!formData.email.trim()) {
      toast.error("Email is required");
      return;
    }

    /* PASSWORD */

    if (formData.password.length < 6) {
      toast.error(
        "Password must be at least 6 characters"
      );
      return;
    }

    /* CONFIRM PASSWORD */

    if (formData.password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setCreating(true);

      const response = await createUser(formData);

      toast.success(response.data.message);

      /* RESET FORM */

      setFormData({
        name: "",
        email: "",
        password: "",
        phone: "",
        role: "student",

        enrollmentNumber: "",

        course: "",
        department: "",
        year: 1,
        semester: 1,
        section: "",

        mentorCourse: "",
        mentorDepartment: "",
        mentorYear: 1,
        mentorSemester: 1,
        mentorSection: "",
      });

      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to create user"
      );
    } finally {
      setCreating(false);
    }
  };

  /* =================================
     ROLE CONFIG
  ================================= */

  const roleConfig = {
    student: {
      label: "Student",
      icon: <FaUserGraduate />,
      description:
        "Create a student account with academic details",
      className: "create-role-student",
    },

    mentor: {
      label: "Mentor",
      icon: <FaChalkboardTeacher />,
      description:
        "Create a mentor account and assign students",
      className: "create-role-mentor",
    },

    organizer: {
      label: "Organizer",
      icon: <FaCalendarCheck />,
      description:
        "Create an organizer account for event management",
      className: "create-role-organizer",
    },

    hod: {
      label: "HOD",
      icon: <FaUserTie />,
      description:
        "Create a Head of Department account",
      className: "create-role-hod",
    },
  };

  const currentRole = roleConfig[formData.role];

  /* =================================
     INPUT COMPONENT
  ================================= */

  const InputField = ({
    label,
    name,
    value,
    onChange,
    type = "text",
    icon,
    placeholder,
    required = false,
  }) => (
    <div className="create-field">
      <label htmlFor={name}>
        <span className="create-label-icon">
          {icon}
        </span>

        {label}

        {required && (
          <span className="create-required">*</span>
        )}
      </label>

      <div className="create-input-wrapper">
        {icon && (
          <span className="create-input-icon">
            {icon}
          </span>
        )}

        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
        />
      </div>
    </div>
  );

  /* =================================
     SELECT COMPONENT
  ================================= */

  const SelectField = ({
    label,
    name,
    value,
    onChange,
    icon,
    children,
  }) => (
    <div className="create-field">
      <label htmlFor={name}>
        <span className="create-label-icon">
          {icon}
        </span>

        {label}

        <span className="create-required">*</span>
      </label>

      <div className="create-input-wrapper">
        {icon && (
          <span className="create-input-icon">
            {icon}
          </span>
        )}

        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
        >
          {children}
        </select>
      </div>
    </div>
  );

  /* =================================
     SECTION HEADER
  ================================= */

  const SectionHeader = ({
    icon,
    title,
    subtitle,
  }) => (
    <div className="create-section-header">
      <div className="create-section-icon">
        {icon}
      </div>

      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </div>
  );

  return (
    <DashboardLayout>
      {creating && <Loader />}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />

      <div className="create-user-page">

        {/* =================================
            PAGE HEADER
        ================================= */}

        <div className="create-page-header">
          <div className="create-header-left">

            <div className="create-header-icon">
              <FaUserPlus />
            </div>

            <div>
              <span className="create-eyebrow">
                ADMINISTRATION
              </span>

              <h1>Create New User</h1>

              <p>
                Create and configure a new account
                for your college management system.
              </p>
            </div>

          </div>

          <div className="create-header-status">
            <FaCheckCircle />
            <span>Admin Access</span>
          </div>
        </div>

        {/* =================================
            MAIN FORM
        ================================= */}

        <form
          className="create-user-card"
          onSubmit={handleSubmit}
        >

          {/* =================================
              ROLE SELECTION - FIRST
          ================================= */}

          <div className="create-role-section">

            <div className="create-role-heading">
              <div>
                <span>STEP 01</span>

                <h2>
                  Select User Role
                </h2>

                <p>
                  Choose the type of account you want
                  to create.
                </p>
              </div>
            </div>

            <div className="create-role-grid">

              {Object.entries(roleConfig).map(
                ([role, config]) => (
                  <button
                    key={role}
                    type="button"
                    className={`create-role-card ${
                      formData.role === role
                        ? `active ${config.className}`
                        : ""
                    }`}
                    onClick={() =>
                      setFormData({
                        ...formData,
                        role,
                      })
                    }
                  >
                    <div className="create-role-card-icon">
                      {config.icon}
                    </div>

                    <div className="create-role-card-content">
                      <strong>
                        {config.label}
                      </strong>

                      <span>
                        {config.description}
                      </span>
                    </div>

                    {formData.role === role && (
                      <FaCheckCircle className="create-role-check" />
                    )}
                  </button>
                )
              )}

            </div>

          </div>

          {/* =================================
              BASIC INFORMATION
          ================================= */}

          <div className="create-form-section">

            <SectionHeader
              icon={<FaUser />}
              title="Basic Information"
              subtitle={`Enter ${currentRole.label.toLowerCase()} account details`}
            />

            <div className="create-form-grid">

              <InputField
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                icon={<FaUser />}
                placeholder="Enter full name"
                required
              />

              <InputField
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                icon={<FaEnvelope />}
                placeholder="example@college.edu"
                required
              />

              <div className="create-field">
                <label htmlFor="phone">
                  <span className="create-label-icon">
                    <FaPhone />
                  </span>

                  Phone Number
                  <span className="create-required">*</span>
                </label>

                <div className="create-input-wrapper">
                  <span className="create-input-icon">
                    <FaPhone />
                  </span>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    placeholder="10 digit phone number"
                    maxLength={10}
                    onChange={(e) => {
                      const value =
                        e.target.value.replace(
                          /\D/g,
                          ""
                        );

                      setFormData({
                        ...formData,
                        phone: value,
                      });
                    }}
                    required
                  />
                </div>

                {formData.phone.length > 0 &&
                  formData.phone.length !== 10 && (
                    <small className="create-error-text">
                      Phone number must be exactly 10 digits
                    </small>
                  )}
              </div>

              {/* PASSWORD */}

              <div className="create-field">
                <label htmlFor="password">
                  <span className="create-label-icon">
                    <FaLock />
                  </span>

                  Password
                  <span className="create-required">*</span>
                </label>

                <div className="create-input-wrapper create-password-wrapper">

                  <span className="create-input-icon">
                    <FaLock />
                  </span>

                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    required
                  />

                  <button
                    type="button"
                    className="create-eye-btn"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                  >
                    {showPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </button>

                </div>
              </div>

              {/* CONFIRM PASSWORD */}

              <div className="create-field">
                <label htmlFor="confirmPassword">
                  <span className="create-label-icon">
                    <FaLock />
                  </span>

                  Confirm Password
                  <span className="create-required">*</span>
                </label>

                <div
                  className={`create-input-wrapper create-password-wrapper ${
                    confirmPassword &&
                    confirmPassword !==
                      formData.password
                      ? "password-mismatch"
                      : ""
                  }`}
                >
                  <span className="create-input-icon">
                    <FaLock />
                  </span>

                  <input
                    id="confirmPassword"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(
                        e.target.value
                      )
                    }
                    placeholder="Re-enter password"
                    required
                  />

                  <button
                    type="button"
                    className="create-eye-btn"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                  >
                    {showConfirmPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </button>
                </div>

                {confirmPassword &&
                  confirmPassword ===
                    formData.password && (
                    <small className="create-success-text">
                      Passwords match
                    </small>
                  )}

                {confirmPassword &&
                  confirmPassword !==
                    formData.password && (
                    <small className="create-error-text">
                      Passwords do not match
                    </small>
                  )}
              </div>

            </div>

          </div>

          {/* =================================
              STUDENT DETAILS
          ================================= */}

          {formData.role === "student" && (
            <div className="create-form-section">

              <SectionHeader
                icon={<FaGraduationCap />}
                title="Student Academic Details"
                subtitle="Enter the student's academic information"
              />

              <div className="create-form-grid">

                <div className="create-field">
                  <label>
                    <span className="create-label-icon">
                      <FaIdCard />
                    </span>

                    Enrollment Number
                    <span className="create-required">
                      *
                    </span>
                  </label>

                  <div className="create-input-wrapper">
                    <span className="create-input-icon">
                      <FaIdCard />
                    </span>

                    <input
                      type="text"
                      name="enrollmentNumber"
                      value={
                        formData.enrollmentNumber
                      }
                      maxLength={10}
                      placeholder="10 digit enrollment number"
                      onChange={(e) => {
                        const value =
                          e.target.value.replace(
                            /\D/g,
                            ""
                          );

                        setFormData({
                          ...formData,
                          enrollmentNumber: value,
                        });
                      }}
                      required
                    />
                  </div>
                </div>

                <SelectField
                  label="Course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  icon={<FaBook />}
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
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  icon={<FaBuilding />}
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
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  icon={<FaGraduationCap />}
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
                  name="semester"
                  value={formData.semester}
                  onChange={handleChange}
                  icon={<FaLayerGroup />}
                >
                  {SEMESTERS.map((semester) => (
                    <option
                      key={semester}
                      value={semester}
                    >
                      Semester {semester}
                    </option>
                  ))}
                </SelectField>

                <SelectField
                  label="Section"
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  icon={<FaUsers />}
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

          {/* =================================
              MENTOR DETAILS
          ================================= */}

          {formData.role === "mentor" && (
            <div className="create-form-section">

              <SectionHeader
                icon={<FaChalkboardTeacher />}
                title="Mentor Assignment"
                subtitle="Configure the students and academic group assigned to this mentor"
              />

              <div className="create-form-grid">

                <SelectField
                  label="Mentor Course"
                  name="mentorCourse"
                  value={formData.mentorCourse}
                  onChange={handleChange}
                  icon={<FaBook />}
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
                  name="mentorDepartment"
                  value={
                    formData.mentorDepartment
                  }
                  onChange={handleChange}
                  icon={<FaBuilding />}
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
                  name="mentorYear"
                  value={formData.mentorYear}
                  onChange={handleChange}
                  icon={<FaGraduationCap />}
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
                  name="mentorSection"
                  value={
                    formData.mentorSection
                  }
                  onChange={handleChange}
                  icon={<FaUsers />}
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

          {/* =================================
              HOD DETAILS
          ================================= */}

          {formData.role === "hod" && (
            <div className="create-form-section">

              <SectionHeader
                icon={<FaUserTie />}
                title="HOD Department Details"
                subtitle="Assign the Head of Department to a course and department"
              />

              <div className="create-form-grid">

                <SelectField
                  label="Course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  icon={<FaBook />}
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
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  icon={<FaBuilding />}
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

          {/* =================================
              ORGANIZER DETAILS
          ================================= */}

          {formData.role === "organizer" && (
            <div className="create-form-section">

              <SectionHeader
                icon={<FaCalendarCheck />}
                title="Organizer Account"
                subtitle="This account will have organizer-level access"
              />

              <div className="create-organizer-info">
                <div className="create-organizer-icon">
                  <FaCalendarCheck />
                </div>

                <div>
                  <strong>
                    Organizer access enabled
                  </strong>

                  <p>
                    No additional academic details
                    are required for organizer accounts.
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* =================================
              SUBMIT
          ================================= */}

          <div className="create-form-footer">

            <div className="create-footer-info">
              <FaCheckCircle />

              <span>
                All information will be securely
                stored in the system.
              </span>
            </div>

            <button
              type="submit"
              className="create-submit-btn"
              disabled={creating}
            >
              <FaUserPlus />

              {creating
                ? "Creating User..."
                : `Create ${currentRole.label}`}
            </button>

          </div>

        </form>
      </div>
    </DashboardLayout>
  );
}

export default CreateUser;
