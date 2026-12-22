
import { useState, useEffect } from "react";

import {
  HeartPulse,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ShieldCheck,
  Bell,
  CalendarCheck,
  Pill,
  ArrowLeft,
} from "lucide-react";

import Dashboard from "./Dashboard/Dashboard";
import AddMedicine from "./Dashboard/AddMedicine";
import Reminders from "./Dashboard/Reminders";
import History from "./Dashboard/History";
import Profile from "./Dashboard/Profile";
import Settings from "./Dashboard/Settings";

import {
  getMedicines,
  addMedicine,
  updateMedicine,
  deleteMedicine,
} from "./services/medicineService";

import "./App.css";

function App() {
  // Authentication states
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loggedIn, setLoggedIn] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Application states
  const [medicines, setMedicines] = useState([]);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [loadingMedicines, setLoadingMedicines] = useState(false);

  // Load medicines from MongoDB after login
  useEffect(() => {
    if (!loggedIn) return;

    const loadMedicines = async () => {
      try {
        setLoadingMedicines(true);

        const data = await getMedicines();

        setMedicines(
          data.map((medicine) => ({
            ...medicine,
            id: medicine._id,
          }))
        );
      } catch (error) {
        console.error("Loading medicines failed:", error);
        alert("Unable to load medicines. Please check your backend server.");
      } finally {
        setLoadingMedicines(false);
      }
    };

    loadMedicines();
  }, [loggedIn]);

  // Login and registration
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your email and password.");
      setMessageType("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      setMessageType("error");
      return;
    }

    if (!isLogin) {
      if (!name.trim()) {
        setMessage("Please enter your full name.");
        setMessageType("error");
        return;
      }

      if (password !== confirmPassword) {
        setMessage("Passwords do not match.");
        setMessageType("error");
        return;
      }

      setMessage("Registration successful! You can now log in.");
      setMessageType("success");
      setIsLogin(true);
      setPassword("");
      setConfirmPassword("");
      return;
    }

    // Demo login only. Real authentication will be connected later.
    setLoggedIn(true);
    setCurrentPage("dashboard");
    setMessage("");
  };

  // Forgot password demo
  const handleForgotPassword = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your registered email address.");
      setMessageType("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    setMessage(
      "Password recovery will be available after authentication integration."
    );
    setMessageType("success");
  };

  // Add medicine to MongoDB
  const handleSaveMedicine = async (newMedicine) => {
    try {
      const savedMedicine = await addMedicine({
        ...newMedicine,
        status: "Pending",
      });

      setMedicines((previousMedicines) => [
        ...previousMedicines,
        {
          ...savedMedicine,
          id: savedMedicine._id,
        },
      ]);

      setCurrentPage("dashboard");
      alert("Medicine saved successfully!");
    } catch (error) {
      console.error("Adding medicine failed:", error);
      alert(error.message || "Unable to save medicine.");
    }
  };

  // Update medicine in MongoDB
  const handleUpdateMedicine = async (updatedMedicine) => {
    try {
      const medicineId = updatedMedicine._id || updatedMedicine.id;

      const savedMedicine = await updateMedicine(
        medicineId,
        updatedMedicine
      );

      setMedicines((previousMedicines) =>
        previousMedicines.map((medicine) =>
          medicine.id === medicineId
            ? {
                ...savedMedicine,
                id: savedMedicine._id,
              }
            : medicine
        )
      );

      alert("Medicine updated successfully!");
    } catch (error) {
      console.error("Updating medicine failed:", error);
      alert(error.message || "Unable to update medicine.");
    }
  };

  // Delete medicine from MongoDB
  const handleDeleteMedicine = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmed) return;

    try {
      await deleteMedicine(id);

      setMedicines((previousMedicines) =>
        previousMedicines.filter((medicine) => medicine.id !== id)
      );

      alert("Medicine deleted successfully!");
    } catch (error) {
      console.error("Deleting medicine failed:", error);
      alert(error.message || "Unable to delete medicine.");
    }
  };

  // Save profile information
  const handleSaveProfile = (updatedProfile) => {
    setName(updatedProfile.name);
    setEmail(updatedProfile.email);
  };

  // Logout
  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to log out?");

    if (confirmed) {
      setLoggedIn(false);
      setCurrentPage("dashboard");
      setMedicines([]);
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setMessage("");
    }
  };

  // Main application pages
  if (loggedIn) {
    if (loadingMedicines) {
      return (
        <div className="auth-page">
          <div className="auth-card" style={{ padding: "40px" }}>
            <HeartPulse size={40} />
            <h2>Loading your medicines...</h2>
            <p>Please wait while we connect to your database.</p>
          </div>
        </div>
      );
    }

    if (currentPage === "addMedicine") {
      return (
        <AddMedicine
          onBack={() => setCurrentPage("dashboard")}
          onSave={handleSaveMedicine}
        />
      );
    }

    if (currentPage === "reminders") {
      return (
        <Reminders
          medicines={medicines}
          onBack={() => setCurrentPage("dashboard")}
        />
      );
    }

    if (currentPage === "history") {
      return (
        <History
          medicines={medicines}
          onBack={() => setCurrentPage("dashboard")}
        />
      );
    }

    if (currentPage === "profile") {
      return (
        <Profile
          userName={name}
          userEmail={email}
          onBack={() => setCurrentPage("dashboard")}
          onOpenSettings={() => setCurrentPage("settings")}
          onSaveProfile={handleSaveProfile}
        />
      );
    }

    if (currentPage === "settings") {
      return (
        <Settings
          onBack={() => setCurrentPage("dashboard")}
        />
      );
    }

    return (
      <Dashboard
        onAddMedicine={() => setCurrentPage("addMedicine")}
        onOpenReminders={() => setCurrentPage("reminders")}
        onOpenHistory={() => setCurrentPage("history")}
        onOpenProfile={() => setCurrentPage("profile")}
        onOpenSettings={() => setCurrentPage("settings")}
        onLogout={handleLogout}
        medicines={medicines}
        onUpdateMedicine={handleUpdateMedicine}
        onDeleteMedicine={handleDeleteMedicine}
      />
    );
  }

  // Forgot password screen
  if (showForgotPassword) {
    return (
      <div className="auth-page">
        <div className="auth-card">

          <section className="auth-brand-panel">
            <div className="auth-brand-logo">
              <div className="auth-logo-icon">
                <HeartPulse size={27} />
              </div>
              <h1>MediCare</h1>
            </div>

            <div className="auth-brand-content">
              <h2>Your health deserves consistent care.</h2>
              <p>
                Manage your medicines and build a healthier daily routine
                with MediCare.
              </p>
            </div>

            <div className="auth-brand-footer">
              Your personal medicine management space.
            </div>
          </section>

          <section className="auth-form-panel">
            <div className="auth-form-content">

              <div className="auth-mobile-logo">
                <HeartPulse size={30} />
                <h1>MediCare</h1>
              </div>

              <button
                className="auth-text-button"
                onClick={() => {
                  setShowForgotPassword(false);
                  setMessage("");
                }}
                type="button"
              >
                <ArrowLeft size={15} style={{ verticalAlign: "middle" }} />
                {" "}Back to login
              </button>

              <div className="auth-heading" style={{ marginTop: "25px" }}>
                <h2>Forgot password?</h2>
                <p>
                  Enter your email address to continue with password recovery.
                </p>
              </div>

              {message && (
                <div className={`auth-message ${messageType}`}>
                  {message}
                </div>
              )}

              <form className="auth-form" onSubmit={handleForgotPassword}>
                <div className="auth-field">
                  <label>Email address</label>

                  <div className="auth-input-wrap">
                    <Mail size={18} />

                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button className="auth-submit-button" type="submit">
                  Continue
                </button>
              </form>

              <div className="auth-security-note">
                <ShieldCheck size={15} />
                Secure personal health management
              </div>

            </div>
          </section>
        </div>
      </div>
    );
  }

  // Login and registration screen
  return (
    <div className="auth-page">
      <div className="auth-card">

        <section className="auth-brand-panel">

          <div className="auth-brand-logo">
            <div className="auth-logo-icon">
              <HeartPulse size={27} />
            </div>
            <h1>MediCare</h1>
          </div>

          <div className="auth-brand-content">
            <h2>Take control of your health, one day at a time.</h2>

            <p>
              Your personal medicine management companion.
              Keep track of your medicines, reminders and daily health routine
              in one simple place.
            </p>

            <div className="auth-brand-features">

              <div className="auth-brand-feature">
                <div className="auth-brand-feature-icon">
                  <Pill size={16} />
                </div>
                Manage your medicines
              </div>

              <div className="auth-brand-feature">
                <div className="auth-brand-feature-icon">
                  <Bell size={16} />
                </div>
                Organise your reminders
              </div>

              <div className="auth-brand-feature">
                <div className="auth-brand-feature-icon">
                  <CalendarCheck size={16} />
                </div>
                Track your medicine history
              </div>

            </div>
          </div>

          <div className="auth-brand-footer">
            © 2026 MediCare. All rights reserved.
          </div>

        </section>

        <section className="auth-form-panel">

          <div className="auth-form-content">

            <div className="auth-mobile-logo">
              <HeartPulse size={30} />
              <h1>MediCare</h1>
            </div>

            <div className="auth-heading">
              <h2>
                {isLogin ? "Welcome back!" : "Create your account"}
              </h2>

              <p>
                {isLogin
                  ? "Sign in to manage your personal medicine routine."
                  : "Register to get started with your health dashboard."}
              </p>
            </div>

            <div className="auth-tabs">

              <button
                type="button"
                className={`auth-tab ${isLogin ? "active" : ""}`}
                onClick={() => {
                  setIsLogin(true);
                  setMessage("");
                }}
              >
                Login
              </button>

              <button
                type="button"
                className={`auth-tab ${!isLogin ? "active" : ""}`}
                onClick={() => {
                  setIsLogin(false);
                  setMessage("");
                }}
              >
                Sign Up
              </button>

            </div>

            {message && (
              <div className={`auth-message ${messageType}`}>
                {message}
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>

              {!isLogin && (
                <div className="auth-field">
                  <label>Full name</label>

                  <div className="auth-input-wrap">
                    <User size={18} />

                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required={!isLogin}
                    />
                  </div>
                </div>
              )}

              <div className="auth-field">
                <label>Email address</label>

                <div className="auth-input-wrap">
                  <Mail size={18} />

                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label>Password</label>

                <div className="auth-input-wrap">
                  <Lock size={18} />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="auth-field">
                  <label>Confirm password</label>

                  <div className="auth-input-wrap">
                    <Lock size={18} />

                    <input
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required={!isLogin}
                      minLength={6}
                    />
                  </div>
                </div>
              )}

              {isLogin && (
                <div className="auth-forgot-row">
                  <button
                    type="button"
                    className="auth-text-button"
                    onClick={() => {
                      setShowForgotPassword(true);
                      setMessage("");
                    }}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button className="auth-submit-button" type="submit">
                {isLogin ? "Sign In to MediCare" : "Create Account"}
              </button>

            </form>

            <p className="auth-switch-text">
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setMessage("");
                }}
              >
                {isLogin ? "Sign Up" : "Login"}
              </button>
            </p>

            <div className="auth-security-note">
              <ShieldCheck size={15} />
              Your health information should remain private and secure.
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

export default App;
