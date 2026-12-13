import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  
async function handleLogin(e) {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));

    alert("Login successful!");

    navigate("/dashboard");
  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Login failed. Please try again."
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
            YOUR CAREER JOURNEY STARTS HERE
          </span>

          <h1>
            Every opportunity.
            <br />
            One <span>smart tracker.</span>
          </h1>

          <p>
            Manage your job and internship applications,
            track interview progress, and stay organized
            throughout your career journey.
          </p>

          <div className="login-features">
            <div>
              <CheckCircle2 size={20} />
              <span>Manage jobs and internship applications</span>
            </div>

            <div>
              <CheckCircle2 size={20} />
              <span>Track application and interview status</span>
            </div>

            <div>
              <CheckCircle2 size={20} />
              <span>Keep your career journey organized</span>
            </div>
          </div>
        </div>

        <p className="login-copyright">
          © 2026 CareerTrack. All rights reserved.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-right">
        <div className="login-form-wrapper login-card">
          <div className="login-heading">
            <h2>Welcome to CareerTrack</h2>
            <p>
              Sign in to manage your applications and stay
              updated on your career progress.
            </p>
          </div>

          <form onSubmit={handleLogin}>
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
    placeholder="Enter your password"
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

<div className="forgot-password-link">
  <Link to="/forgot-password">
    Forgot Password?
  </Link>
</div>

            <button type="submit" className="login-submit">
              Login to CareerTrack <ArrowRight size={19} />
            </button>
          </form>

          <p className="register-text">
            New to CareerTrack?{" "}
            <Link to="/register">Create your account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
