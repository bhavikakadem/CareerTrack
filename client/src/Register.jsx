import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

async function handleRegister(e) {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  if (password.length < 6) {
    alert("Password must contain at least 6 characters.");
    return;
  }

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/register",
      {
        name,
        email,
        password,
      }
    );

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));

   alert("Registration successful! Please login.");

   navigate("/");
  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Registration failed. Please try again."
    );
  }
}
  return (
    <div className="login-page">
      {/* LEFT PANEL */}
      <div className="login-left">
        <div className="login-brand">
          <BriefcaseBusiness size={30} />
          <span>CareerTrack</span>
        </div>

        <div className="login-content">
          <span className="welcome-tag">
            TAKE THE NEXT STEP IN YOUR CAREER
          </span>

          <h1>
            Your journey.
            <br />
            Your <span>next opportunity.</span>
          </h1>

          <p>
            Create your account and bring all your job and
            internship applications together in one place.
            Stay organized and move closer to your career goals.
          </p>

          <div className="login-features">
            <div>
              <CheckCircle2 size={20} />
              <span>Organize all your applications</span>
            </div>

            <div>
              <CheckCircle2 size={20} />
              <span>Monitor your application progress</span>
            </div>

            <div>
              <CheckCircle2 size={20} />
              <span>Stay focused on your career goals</span>
            </div>
          </div>
        </div>

        <p className="login-copyright">
          © 2026 CareerTrack. All rights reserved.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-right">
        <div className="login-form-wrapper login-card register-card">
          <div className="login-heading">
            <h2>Create your account</h2>
            <p>
              Get started with CareerTrack and manage your career journey.
            </p>
          </div>

          <form onSubmit={handleRegister}>
            <label>Full Name</label>

            <div className="login-field">
              <User size={19} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <label>Email Address</label>

            <div className="login-field">
              <Mail size={19} />
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label>Password</label>

            <div className="login-field">
              <Lock size={19} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <label>Confirm Password</label>

            <div className="login-field">
              <Lock size={19} />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            <button type="submit" className="login-submit">
              Create Account <ArrowRight size={19} />
            </button>
          </form>

          <p className="register-text">
            Already have an account?{" "}
            <Link to="/">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
