import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

import API from "../api/axios";
import { firebaseSignup } from "../api/authApi";
import Loader from "../components/Loader";
import "../styles/signup.css";

function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordStrength, setPasswordStrength] = useState("");

  const [formData, setFormData] = useState({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",

  role: "student",

  enrollmentNumber: "",

  course: "",

  department: "",

  year: "",

  semester: "",

  section: "",

  mentorYear: "",

  mentorSection: "",
});

const checkPasswordStrength = (password) => {
  if (password.length < 6) return "Weak";

  if (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  ) {
    return "Strong";
  }

  return "Medium";
};


const handleChange = (e) => {

  const { name, value } = e.target;

  setFormData({

    ...formData,

    [name]: value,

  });

  if (name === "password") {

    setPasswordStrength(
      checkPasswordStrength(value)
    );

  }

};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.name ||
    !formData.email ||
    !formData.password ||
    !formData.confirmPassword
  ) {
    toast.error("Please fill all required fields");
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  try {
    setLoading(true);

    // ==========================================
    // 1. CREATE ACCOUNT IN FIREBASE
    // ==========================================

    await firebaseSignup(
      formData.email,
      formData.password
    );

    // ==========================================
    // 2. SAVE REGISTRATION DATA TEMPORARILY
    // ==========================================

    const registrationData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,

      phone: formData.phone,

      enrollmentNumber: formData.enrollmentNumber,

      course: formData.course,
      department: formData.department,
      year: formData.year,
      semester: formData.semester,
      section: formData.section,

      mentorYear: formData.mentorYear,
      mentorSection: formData.mentorSection,
    };

    localStorage.setItem(
      "pendingRegistration",
      JSON.stringify(registrationData)
    );

    // ==========================================
    // 3. SHOW SUCCESS
    // ==========================================
    console.log("FIREBASE SIGNUP SUCCESS");

    toast.success(
      "Account created! Please verify your email (open Gmail -> Spam), then login.",
        {
          position: "top-right",
          autoClose: 5000,
        }
    );

    // console.log("TOAST CALLED");

    // ==========================================
    // 4. GO TO LOGIN
    // ==========================================

    setTimeout(() => {
      navigate("/");
    }, 6000);

  } catch (error) {
    toast.error(
      error.code === "auth/email-already-in-use"
        ? "This email is already registered in Firebase."
        : error.message || "Registration failed",
            {
      position: "top-right",
      autoClose: 5000,
    }
        
    );

  } finally {
    setLoading(false);
  }
};

if (loading) {
  return <Loader />;
}

return (
  <div className="signup-page">

    <ToastContainer />

    <div className="signup-shell">

      {/* ================= LEFT BRAND PANEL ================= */}

      <div className="signup-brand-panel">

        <div className="brand-content">

          <div className="brand-logo">
            🎓
          </div>

          <span className="brand-badge">
            CAMPUS MANAGEMENT
          </span>

          <h1>
            Build your
            <span> digital campus identity.</span>
          </h1>

          <p>
            Join the Campus Duty Leave Management System and
            manage your academic information, leave workflow
            and campus activities from one secure platform.
          </p>

          <div className="signup-features">

            <div className="signup-feature">
              <div className="feature-icon">✓</div>
              <div>
                <strong>Secure Authentication</strong>
                <small>Firebase powered account security</small>
              </div>
            </div>

            <div className="signup-feature">
              <div className="feature-icon">⚡</div>
              <div>
                <strong>Smart Leave Workflow</strong>
                <small>Connected student & faculty approvals</small>
              </div>
            </div>

            <div className="signup-feature">
              <div className="feature-icon">🛡</div>
              <div>
                <strong>Protected Data</strong>
                <small>Your academic information stays secure</small>
              </div>
            </div>

          </div>

          <div className="brand-footer">
            <span>Campus Duty Leave Management</span>
            <span>v1.0</span>
          </div>

        </div>

      </div>


      {/* ================= FORM PANEL ================= */}

      <div className="signup-form-panel">

        <div className="signup-form-container">

          <div className="signup-heading">

            <span className="mobile-brand-icon">
              🎓
            </span>

            <div>
              <span className="form-eyebrow">
                CREATE ACCOUNT
              </span>

              <h2>
                Student Registration
              </h2>

              <p>
                Create your campus account to continue.
              </p>
            </div>

          </div>


          <form onSubmit={handleSubmit}>


            {/* ================= PERSONAL ================= */}

            <div className="signup-section">

              <div className="section-heading">

                <div className="section-number">
                  01
                </div>

                <div>
                  <h4>Personal Information</h4>
                  <p>Tell us about yourself</p>
                </div>

              </div>


              <div className="row g-3">

                <div className="col-md-6">

                  <label className="signup-label">
                    Full Name
                  </label>

                  <div className="input-with-icon">
                    <span>👤</span>

                    <input
                      className="signup-input"
                      name="name"
                      value={formData.name}
                      placeholder="Enter your full name"
                      onChange={handleChange}
                    />
                  </div>

                </div>


                <div className="col-md-6">

                  <label className="signup-label">
                    Email Address
                  </label>

                  <div className="input-with-icon">
                    <span>✉</span>

                    <input
                      type="email"
                      className="signup-input"
                      name="email"
                      value={formData.email}
                      placeholder="name@example.com"
                      onChange={handleChange}
                    />
                  </div>

                </div>


                <div className="col-md-6">

                  <label className="signup-label">
                    Phone Number
                  </label>

                  <div className="input-with-icon">
                    <span>📱</span>

                    <input
                      type="tel"
                      className="signup-input"
                      name="phone"
                      value={formData.phone}
                      placeholder="10 digit mobile number"
                      onChange={handleChange}
                      maxLength={10}
                    />
                  </div>

                </div>


                <div className="col-md-6">

                  <label className="signup-label">
                    Enrollment Number
                  </label>

                  <div className="input-with-icon">
                    <span>🎫</span>

                    <input
                      className="signup-input"
                      name="enrollmentNumber"
                      value={formData.enrollmentNumber}
                      placeholder="University enrollment number"
                      onChange={handleChange}
                    />
                  </div>

                </div>

              </div>

            </div>


            {/* ================= SECURITY ================= */}

            <div className="signup-section">

              <div className="section-heading">

                <div className="section-number security-number">
                  02
                </div>

                <div>
                  <h4>Account Security</h4>
                  <p>Create a strong password</p>
                </div>

              </div>


              <div className="row g-3">

                {/* Password */}

                <div className="col-md-6">

                  <label className="signup-label">
                    Password
                  </label>

                  <div className="password-wrapper">

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      className="signup-input password-input"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create password"
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? "🙈" : "👁"}
                    </button>

                  </div>


                  {formData.password && (

                    <div className="password-strength">

                      <div className="strength-bars">

                        <span
                          className={
                            passwordStrength !== ""
                              ? "active"
                              : ""
                          }
                        />

                        <span
                          className={
                            passwordStrength === "Medium" ||
                            passwordStrength === "Strong"
                              ? "active"
                              : ""
                          }
                        />

                        <span
                          className={
                            passwordStrength === "Strong"
                              ? "active"
                              : ""
                          }
                        />

                      </div>

                      <small
                        className={
                          passwordStrength === "Strong"
                            ? "strength-strong"
                            : passwordStrength === "Medium"
                            ? "strength-medium"
                            : "strength-weak"
                        }
                      >
                        {passwordStrength} password
                      </small>

                    </div>

                  )}

                </div>


                {/* Confirm Password */}

                <div className="col-md-6">

                  <label className="signup-label">
                    Confirm Password
                  </label>

                  <div className="password-wrapper">

                    <input
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      className="signup-input password-input"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm password"
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowConfirmPassword(
                          !showConfirmPassword
                        )
                      }
                    >
                      {showConfirmPassword ? "🙈" : "👁"}
                    </button>

                  </div>


                  {formData.confirmPassword && (

                    <div
                      className={
                        formData.password ===
                        formData.confirmPassword
                          ? "password-match success"
                          : "password-match error"
                      }
                    >

                      {formData.password ===
                      formData.confirmPassword
                        ? "✓ Passwords match"
                        : "✕ Passwords don't match"}

                    </div>

                  )}

                </div>

              </div>

            </div>


            {/* ================= ACADEMIC ================= */}

            {formData.role === "student" && (

              <div className="signup-section">

                <div className="section-heading">

                  <div className="section-number academic-number">
                    03
                  </div>

                  <div>
                    <h4>Academic Information</h4>
                    <p>Set up your academic profile</p>
                  </div>

                </div>


                <div className="row g-3">

                  <div className="col-md-6">

                    <label className="signup-label">
                      Course
                    </label>

                    <select
                      className="signup-input"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select course
                      </option>

                      <option value="B.Tech">
                        B.Tech
                      </option>

                      <option value="BCA">
                        BCA
                      </option>

                      <option value="MCA">
                        MCA
                      </option>

                      <option value="MBA">
                        MBA
                      </option>

                      <option value="BBA">
                        BBA
                      </option>

                    </select>

                  </div>


                  <div className="col-md-6">

                    <label className="signup-label">
                      Department
                    </label>

                    <select
                      className="signup-input"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                    >

                      <option value="">
                        Select department
                      </option>

                      <option value="CSE">
                        Computer Science
                      </option>

                      <option value="IT">
                        Information Technology
                      </option>

                      <option value="ECE">
                        Electronics
                      </option>

                      <option value="EE">
                        Electrical
                      </option>

                      <option value="ME">
                        Mechanical
                      </option>

                      <option value="CE">
                        Civil
                      </option>

                    </select>

                  </div>


                  <div className="col-md-4">

                    <label className="signup-label">
                      Year
                    </label>

                    <select
                      className="signup-input"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                    >

                      <option value="">
                        Year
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


                  <div className="col-md-4">

                    <label className="signup-label">
                      Semester
                    </label>

                    <select
                      className="signup-input"
                      name="semester"
                      value={formData.semester}
                      onChange={handleChange}
                    >

                      <option value="">
                        Semester
                      </option>

                      {[1,2,3,4,5,6,7,8].map(
                        (sem) => (
                          <option
                            key={sem}
                            value={sem}
                          >
                            Semester {sem}
                          </option>
                        )
                      )}

                    </select>

                  </div>


                  <div className="col-md-4">

                    <label className="signup-label">
                      Section
                    </label>

                    <select
                      className="signup-input"
                      name="section"
                      value={formData.section}
                      onChange={handleChange}
                    >

                      <option value="">
                        Section
                      </option>

                      {["A","B","C","D"].map(
                        (section) => (
                          <option
                            key={section}
                            value={section}
                          >
                            Section {section}
                          </option>
                        )
                      )}

                    </select>

                  </div>

                </div>

              </div>

            )}


            {/* ================= MENTOR ================= */}

            {formData.role === "mentor" && (

              <div className="signup-section">

                <div className="section-heading">

                  <div className="section-number">
                    03
                  </div>

                  <div>
                    <h4>Mentor Information</h4>
                    <p>Configure your mentor assignment</p>
                  </div>

                </div>


                <div className="row g-3">

                  <div className="col-md-6">

                    <label className="signup-label">
                      Course
                    </label>

                    <select
                      className="signup-input"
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

                      <option value="MCA">
                        MCA
                      </option>

                      <option value="MBA">
                        MBA
                      </option>

                    </select>

                  </div>


                  <div className="col-md-6">

                    <label className="signup-label">
                      Department
                    </label>

                    <select
                      className="signup-input"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                    >

                      <option value="">
                        Select Department
                      </option>

                      <option value="CSE">
                        Computer Science
                      </option>

                      <option value="IT">
                        Information Technology
                      </option>

                      <option value="ECE">
                        Electronics
                      </option>

                      <option value="ME">
                        Mechanical
                      </option>

                    </select>

                  </div>


                  <div className="col-md-6">

                    <label className="signup-label">
                      Mentor Year
                    </label>

                    <select
                      className="signup-input"
                      name="mentorYear"
                      value={formData.mentorYear}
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


                  <div className="col-md-6">

                    <label className="signup-label">
                      Mentor Section
                    </label>

                    <select
                      className="signup-input"
                      name="mentorSection"
                      value={formData.mentorSection}
                      onChange={handleChange}
                    >

                      <option value="">
                        Select Section
                      </option>

                      {["A","B","C","D"].map(
                        (section) => (
                          <option
                            key={section}
                            value={section}
                          >
                            Section {section}
                          </option>
                        )
                      )}

                    </select>

                  </div>

                </div>

              </div>

            )}


            {/* ================= HOD ================= */}

            {formData.role === "hod" && (

              <div className="signup-section">

                <div className="section-heading">

                  <div className="section-number">
                    03
                  </div>

                  <div>
                    <h4>Department Information</h4>
                    <p>Configure your department</p>
                  </div>

                </div>


                <div className="row">

                  <div className="col-md-6">

                    <label className="signup-label">
                      Department
                    </label>

                    <select
                      className="signup-input"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                    >

                      <option value="">
                        Select Department
                      </option>

                      <option value="CSE">
                        Computer Science
                      </option>

                      <option value="IT">
                        Information Technology
                      </option>

                      <option value="ECE">
                        Electronics
                      </option>

                      <option value="ME">
                        Mechanical
                      </option>

                    </select>

                  </div>

                </div>

              </div>

            )}


            {/* ================= SUBMIT ================= */}

            <div className="signup-submit-area">

              <button
                type="submit"
                className="signup-submit-btn"
                disabled={loading}
              >

                <span>
                  {loading
                    ? "Creating Account..."
                    : "Create Campus Account"}
                </span>

                {!loading && (
                  <span className="submit-arrow">
                    →
                  </span>
                )}

              </button>


              <div className="login-link">

                Already have an account?

                <Link to="/">
                  Sign in
                </Link>

              </div>

              <div className="security-note">
                🔒 Your information is protected with secure authentication
              </div>

            </div>

          </form>

        </div>

      </div>

    </div>

  </div>
);

}

export default Signup;