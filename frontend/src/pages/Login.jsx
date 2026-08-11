import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaUserGraduate } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import API from "../api/axios";
import { firebaseLogin } from "../api/authApi";
import { Modal } from "react-bootstrap";
import Loader from "../components/Loader";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(300);
  const [canResend, setCanResend] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);      // Login Loader
  const [otpLoading, setOtpLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showForgot, setShowForgot] = useState(false);
    const [forgotData, setForgotData] = useState({
      email: "",
      otp: "",
      password: "",
    });
    const [otpSent, setOtpSent] = useState(false);

  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });

  setLoginError("");
  setEmailError("");
};

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  if (!formData.email || !formData.password) {
    toast.error("Please fill all fields");
    return;
  }

  try {

    // ==========================================
    // 1. CHECK PENDING REGISTRATION
    // ==========================================

    const pendingRegistration =
      localStorage.getItem("pendingRegistration");

    // ==========================================
    // 2. NEW STUDENT
    // ==========================================

    if (pendingRegistration) {

      const registrationData =
        JSON.parse(pendingRegistration);

      // Check same email
      if (
        registrationData.email.toLowerCase() ===
        formData.email.toLowerCase()
      ) {

        // --------------------------------------
        // Firebase Login
        // --------------------------------------

        const firebaseUser = await firebaseLogin(
          formData.email,
          formData.password
        );

        // --------------------------------------
        // Email verification
        // --------------------------------------

        if (!firebaseUser.emailVerified) {

          toast.error(
            "Please verify your email before login."
          );

          return;
        }

        // --------------------------------------
        // Register in MongoDB
        // --------------------------------------

        try {

          await API.post(
            "/auth/register",
            registrationData
          );

          localStorage.removeItem(
            "pendingRegistration"
          );

        } catch (registerError) {

          // If already exists, continue
          if (
            registerError.response?.status === 409
          ) {

            localStorage.removeItem(
              "pendingRegistration"
            );

          } else {

            throw registerError;

          }
        }
      }
    }

    // ==========================================
    // 3. BACKEND LOGIN
    // ==========================================

    const response = await API.post(
      "/auth/login",
      {
        email: formData.email,
        password: formData.password,
      }
    );

    // ==========================================
    // 4. SAVE JWT
    // ==========================================

    localStorage.setItem(
      "token",
      response.data.token
    );

    // ==========================================
    // 5. SAVE USER
    // ==========================================

    localStorage.setItem(
      "user",
      JSON.stringify(response.data.data)
    );

    // ==========================================
    // 6. SUCCESS
    // ==========================================

    toast.success("Login successful");

    // ==========================================
    // 7. ROLE REDIRECTION
    // ==========================================

    setTimeout(() => {

      switch (response.data.data.role) {

        case "student":
          navigate("/student-dashboard");
          break;

        case "organizer":
          navigate("/organizer-dashboard");
          break;

        case "mentor":
          navigate("/mentor-dashboard");
          break;

        case "hod":
          navigate("/hod-dashboard");
          break;

        case "admin":
          navigate("/admin-dashboard");
          break;

        default:
          navigate("/");
      }

    }, 1000);

  }catch (error) {

  console.error("Login Error:", error);

  const message =
    error.response?.data?.message ||
    error.message ||
    "";

  if (
    message.toLowerCase().includes("user not found") ||
    message.toLowerCase().includes("email not found") ||
    message.toLowerCase().includes("email does not exist") ||
    message.toLowerCase().includes("no user")
  ) {

    setEmailError("Email is not registered");

  } else if (
    message.toLowerCase().includes("password") ||
    message.toLowerCase().includes("invalid credentials")
  ) {

    setLoginError("Incorrect Password");

  } else {

    toast.error(message || "Login Failed");

  }

}finally {
    setLoading(false);
  }
};

const sendOTP = async () => {
  try {
    setOtpLoading(false);
    await API.post("/auth/forgot-password", {
      email: forgotData.email,
    });

    toast.success("OTP sent successfully");
    
    setOtpSent(true);
    setTimer(200); // 5 minutes
    setCanResend(false);

  } catch (err) {

    toast.error(
      err.response?.data?.message ||
      "Failed to send OTP"
    );

  }
  finally {

    setOtpLoading(false);

    }
};

const resetPassword = async () => {
  if (!forgotData.otp) {
    toast.error("Enter OTP");
    return;
  }

  if (!forgotData.password) {
    toast.error("Enter new password");
    return;
  }
  try {

    await API.post("/auth/reset-password", {
      email: forgotData.email,
      otp: forgotData.otp,
      password: forgotData.password,
    });

    toast.success("Password changed successfully");

    setShowForgot(false);

    setOtpSent(false);

    setForgotData({
      email: "",
      otp: "",
      password: "",
    });

  } catch (err) {

    toast.error(
      err.response?.data?.message ||
      "Failed"
    );

  }
};
useEffect(() => {
  let interval;

  if (otpSent && timer > 0) {
    interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
  }

  if (timer === 0) {
    setCanResend(true);
    clearInterval(interval);
  }

  return () => clearInterval(interval);
}, [otpSent, timer]);

if (loading) {
  return <Loader />;
}

  return (
  <div className="login-page">

    <ToastContainer />

    <div className="login-wrapper">

      {/* ================= LEFT BRAND ================= */}

      <div className="login-brand">

        <div className="login-brand-content">

          <div className="login-brand-logo">
            <FaUserGraduate />
          </div>

          <h1>
            Campus Duty Leave
            <br />
            Management System
          </h1>

          <p className="login-brand-description">
            A smart and centralized platform for managing
            student duty leaves, approvals, events and
            academic workflows with complete transparency.
          </p>

          <div className="login-features">

            <div className="login-feature">
              <span className="login-feature-icon">✓</span>
              <span>Digital Duty Leave Applications</span>
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">✓</span>
              <span>Multi-Level Approval Workflow</span>
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">✓</span>
              <span>Real-Time Leave Tracking</span>
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">✓</span>
              <span>Secure & Centralized Management</span>
            </div>

          </div>

        </div>

      </div>

      {/* ================= LOGIN ================= */}

      <div className="login-form-panel">

        <div className="login-form-wrapper">

          <h2 className="login-heading">
            Welcome Back
          </h2>

          <p className="login-subheading">
            Sign in to continue to your dashboard
          </p>

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="login-field">

              <label className="login-label">
                Email Address
              </label>

              <div className="login-input-wrapper">

                <span className="login-input-icon">
                  ✉
                </span>

                <input
                  type="email"
                  className="login-input"
                  placeholder="Enter your email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>

              {emailError && (
                <small className="login-error">
                  {emailError}
                </small>
              )}

            </div>

            {/* PASSWORD */}

            <div className="login-field">

              <label className="login-label">
                Password
              </label>

              <div className="login-input-wrapper">

                <span className="login-input-icon">
                  🔒
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  className="login-input"
                  style={{ paddingRight: "48px" }}
                  placeholder="Enter your password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "🙈" : "👁"}
                </button>

              </div>

              {loginError && (
                <small className="login-error">
                  {loginError}
                </small>
              )}

            </div>

            {/* FORGOT */}

            <div className="login-forgot">

              <button
                type="button"
                onClick={() => setShowForgot(true)}
              >
                Forgot Password?
              </button>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading
                ? "Logging in..."
                : "Sign In"}
            </button>

            {/* REGISTER */}

            <div className="login-register">

              Don't have an account?{" "}

              <Link to="/signup">
                Register as Student
              </Link>

            </div>

          </form>

        </div>

      </div>

    </div>

    {/* ================= FORGOT PASSWORD MODAL ================= */}

    <Modal
      show={showForgot}
      onHide={() => {
        setShowForgot(false);
        setOtpSent(false);
      }}
      centered
      className="login-modal"
    >

      <Modal.Header closeButton>

        <Modal.Title>
          Reset Your Password
        </Modal.Title>

      </Modal.Header>

      <Modal.Body>

        <p className="text-muted small mb-4">
          Enter your registered email address to
          receive a verification OTP.
        </p>

        <input
          type="email"
          className="login-modal-input mb-3"
          placeholder="Enter registered email"
          value={forgotData.email}
          onChange={(e) =>
            setForgotData({
              ...forgotData,
              email: e.target.value,
            })
          }
        />

        {!otpSent ? (

          <button
            className="btn btn-primary login-modal-btn"
            onClick={sendOTP}
            disabled={otpLoading}
          >
            {otpLoading
              ? "Sending OTP..."
              : "Send Verification OTP"}
          </button>

        ) : (

          <>

            <input
              type="text"
              className="login-modal-input mb-3"
              placeholder="Enter OTP"
              value={forgotData.otp}
              onChange={(e) =>
                setForgotData({
                  ...forgotData,
                  otp: e.target.value,
                })
              }
            />

            <div className="login-otp-timer">

              {!canResend ? (

                <>
                  OTP expires in{" "}
                  <strong>
                    {Math.floor(timer / 60)}:
                    {(timer % 60)
                      .toString()
                      .padStart(2, "0")}
                  </strong>
                </>

              ) : (

                <button
                  className="btn btn-link p-0"
                  onClick={sendOTP}
                >
                  Resend OTP
                </button>

              )}

            </div>

            <input
              type="password"
              className="login-modal-input mb-3"
              placeholder="Create new password"
              value={forgotData.password}
              onChange={(e) =>
                setForgotData({
                  ...forgotData,
                  password: e.target.value,
                })
              }
            />

            <button
              className="btn btn-success login-modal-btn"
              onClick={resetPassword}
            >
              Reset Password
            </button>

          </>

        )}

      </Modal.Body>

    </Modal>

  </div>
);
}

export default Login;