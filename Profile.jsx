
import { useState } from "react";
import {
  ArrowLeft,
  UserRound,
  Mail,
  ShieldCheck,
  Settings,
  Save,
  HeartPulse,
  CalendarDays,
} from "lucide-react";

import "./Profile.css";

function Profile({
  userName = "MediCare User",
  userEmail = "",
  onBack,
  onOpenSettings,
  onSaveProfile,
}) {
  const [name, setName] = useState(userName);
  const [email, setEmail] = useState(userEmail);
  const [message, setMessage] = useState("");

  const handleSave = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setMessage("Please enter your full name.");
      return;
    }

    onSaveProfile?.({
      name: name.trim(),
      email: email.trim(),
    });

    setMessage("Profile updated successfully!");
  };

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div>
          <button className="profile-back-button" onClick={onBack}>
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <h1>My Profile</h1>
          <p>Manage your personal information and account details.</p>
        </div>

        <div className="profile-header-icon">
          <UserRound size={25} />
        </div>
      </header>

      <main className="profile-content">
        <section className="profile-overview-card">
          <div className="profile-avatar">
            <UserRound size={42} />
          </div>

          <div className="profile-overview-info">
            <h2>{name || "MediCare User"}</h2>
            <p>{email || "No email added"}</p>
            <span className="profile-active-status">
              <span></span>
              Account active
            </span>
          </div>

          <div className="profile-brand">
            <HeartPulse size={23} />
            <span>MediCare</span>
          </div>
        </section>

        <div className="profile-layout">
          <section className="profile-form-card">
            <div className="profile-section-heading">
              <div className="profile-section-icon">
                <UserRound size={20} />
              </div>

              <div>
                <h2>Personal Information</h2>
                <p>Update your personal account information.</p>
              </div>
            </div>

            {message && (
              <div className="profile-message">
                {message}
              </div>
            )}

            <form onSubmit={handleSave}>
              <div className="profile-form-group">
                <label htmlFor="profileName">Full Name</label>

                <div className="profile-input-wrapper">
                  <UserRound size={18} />

                  <input
                    id="profileName"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div className="profile-form-group">
                <label htmlFor="profileEmail">Email Address</label>

                <div className="profile-input-wrapper">
                  <Mail size={18} />

                  <input
                    id="profileEmail"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <button className="profile-save-button" type="submit">
                <Save size={18} />
                Save Changes
              </button>
            </form>
          </section>

          <aside className="profile-side-content">
            <div className="profile-info-card">
              <div className="profile-info-icon">
                <ShieldCheck size={23} />
              </div>

              <h3>Account Security</h3>

              <p>
                Keep your account information accurate and protect your
                personal details.
              </p>

              <div className="profile-security-status">
                <span>Account status</span>
                <strong>Active</strong>
              </div>
            </div>

            <button
              type="button"
              className="profile-settings-card"
              onClick={onOpenSettings}
            >
              <div className="profile-settings-icon">
                <Settings size={21} />
              </div>

              <div>
                <strong>Account Settings</strong>
                <span>Manage your app preferences</span>
              </div>

              <ArrowLeft
                size={17}
                className="profile-settings-arrow"
              />
            </button>

            <div className="profile-reminder-note">
              <CalendarDays size={20} />

              <div>
                <strong>Stay consistent</strong>
                <p>
                  Keep your medicine details updated to manage your daily
                  health routine.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Profile;
