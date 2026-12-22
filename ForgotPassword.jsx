
import { useState } from "react";
import { HeartPulse, Mail, ArrowLeft } from "lucide-react";

function ForgotPassword({ onBack }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage(
      "Your email is valid. Password reset will be available after backend integration."
    );
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <HeartPulse size={40} color="#176f65" />

        <h1>Forgot Password?</h1>

        <p>
          Enter your registered email address to reset
          your password.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <div className="input-group">
            <Mail size={20} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit">
            Send Reset Link
          </button>
        </form>

        {message && <p>{message}</p>}

        <button
          type="button"
          className="back-button"
          onClick={onBack}
        >
          <ArrowLeft size={18} />
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;
