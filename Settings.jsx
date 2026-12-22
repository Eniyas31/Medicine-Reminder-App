
import { useState } from "react";
import {
  ArrowLeft,
  Settings as SettingsIcon,
  Bell,
  Clock,
  Moon,
  Sun,
  ShieldCheck,
  Save,
  RotateCcw,
  Smartphone,
  Mail,
  Pill,
} from "lucide-react";

import "./Settings.css";

function Settings({ onBack }) {
  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: false,
    medicineReminders: true,
    soundAlerts: true,
    darkMode: false,
    reminderBefore: "10",
    reminderSound: "Default",
  });

  const [message, setMessage] = useState("");

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "medicareSettings",
      JSON.stringify(settings)
    );

    setMessage("Your settings have been saved successfully!");
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings to default?"
    );

    if (!confirmed) return;

    const defaultSettings = {
      notifications: true,
      emailNotifications: false,
      medicineReminders: true,
      soundAlerts: true,
      darkMode: false,
      reminderBefore: "10",
      reminderSound: "Default",
    };

    setSettings(defaultSettings);

    localStorage.setItem(
      "medicareSettings",
      JSON.stringify(defaultSettings)
    );

    setMessage("Settings have been reset to default.");
  };

  return (
    <div className="settings-page">
      <header className="settings-header">
        <div>
          <button
            className="settings-back-button"
            onClick={onBack}
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <h1>Settings</h1>

          <p>
            Customize your MediCare application preferences.
          </p>
        </div>

        <div className="settings-header-icon">
          <SettingsIcon size={25} />
        </div>
      </header>

      <main className="settings-content">
        {message && (
          <div className="settings-success-message">
            {message}
          </div>
        )}

        <form onSubmit={handleSave}>
          {/* Notifications */}

          <section className="settings-card">
            <div className="settings-section-heading">
              <div className="settings-section-icon">
                <Bell size={21} />
              </div>

              <div>
                <h2>Notifications</h2>
                <p>Manage how you receive notifications.</p>
              </div>
            </div>

            <div className="settings-option">
              <div className="settings-option-info">
                <Smartphone size={19} />
                <div>
                  <strong>App Notifications</strong>
                  <span>Receive notifications from MediCare.</span>
                </div>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={settings.notifications}
                  onChange={(e) =>
                    updateSetting("notifications", e.target.checked)
                  }
                />
                <span className="settings-slider"></span>
              </label>
            </div>

            <div className="settings-option">
              <div className="settings-option-info">
                <Mail size={19} />
                <div>
                  <strong>Email Notifications</strong>
                  <span>Receive updates through email.</span>
                </div>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(e) =>
                    updateSetting(
                      "emailNotifications",
                      e.target.checked
                    )
                  }
                />
                <span className="settings-slider"></span>
              </label>
            </div>
          </section>

          {/* Medicine reminders */}

          <section className="settings-card">
            <div className="settings-section-heading">
              <div className="settings-section-icon">
                <Pill size={21} />
              </div>

              <div>
                <h2>Medicine Reminders</h2>
                <p>Customize your medicine reminder preferences.</p>
              </div>
            </div>

            <div className="settings-option">
              <div className="settings-option-info">
                <Clock size={19} />
                <div>
                  <strong>Medicine Reminder Alerts</strong>
                  <span>Enable or disable medicine reminder alerts.</span>
                </div>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={settings.medicineReminders}
                  onChange={(e) =>
                    updateSetting(
                      "medicineReminders",
                      e.target.checked
                    )
                  }
                />
                <span className="settings-slider"></span>
              </label>
            </div>

            <div className="settings-option">
              <div className="settings-option-info">
                <Bell size={19} />
                <div>
                  <strong>Sound Alerts</strong>
                  <span>Play a sound when a reminder is triggered.</span>
                </div>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={settings.soundAlerts}
                  onChange={(e) =>
                    updateSetting("soundAlerts", e.target.checked)
                  }
                />
                <span className="settings-slider"></span>
              </label>
            </div>

            <div className="settings-select-group">
              <label htmlFor="reminderBefore">
                Remind me before scheduled time
              </label>

              <select
                id="reminderBefore"
                value={settings.reminderBefore}
                onChange={(e) =>
                  updateSetting("reminderBefore", e.target.value)
                }
              >
                <option value="0">At scheduled time</option>
                <option value="5">5 minutes before</option>
                <option value="10">10 minutes before</option>
                <option value="15">15 minutes before</option>
                <option value="30">30 minutes before</option>
              </select>
            </div>

            <div className="settings-select-group">
              <label htmlFor="reminderSound">
                Reminder Sound
              </label>

              <select
                id="reminderSound"
                value={settings.reminderSound}
                onChange={(e) =>
                  updateSetting("reminderSound", e.target.value)
                }
              >
                <option value="Default">Default</option>
                <option value="Soft">Soft</option>
                <option value="Chime">Chime</option>
                <option value="None">No sound</option>
              </select>
            </div>
          </section>

          {/* Appearance */}

          <section className="settings-card">
            <div className="settings-section-heading">
              <div className="settings-section-icon">
                <Sun size={21} />
              </div>

              <div>
                <h2>Appearance</h2>
                <p>Choose your preferred application appearance.</p>
              </div>
            </div>

            <div className="settings-option">
              <div className="settings-option-info">
                {settings.darkMode ? (
                  <Moon size={19} />
                ) : (
                  <Sun size={19} />
                )}

                <div>
                  <strong>Dark Mode Preference</strong>
                  <span>
                    Save your preference for dark appearance.
                  </span>
                </div>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={settings.darkMode}
                  onChange={(e) =>
                    updateSetting("darkMode", e.target.checked)
                  }
                />
                <span className="settings-slider"></span>
              </label>
            </div>
          </section>

          {/* Privacy */}

          <section className="settings-card">
            <div className="settings-section-heading">
              <div className="settings-section-icon">
                <ShieldCheck size={21} />
              </div>

              <div>
                <h2>Privacy & Security</h2>
                <p>Information about your account and data.</p>
              </div>
            </div>

            <div className="settings-privacy-note">
              <ShieldCheck size={21} />

              <div>
                <strong>Your information matters</strong>
                <p>
                  Keep your account details private. Do not share your
                  password or sensitive medical information with others.
                </p>
              </div>
            </div>
          </section>

          {/* Actions */}

          <div className="settings-actions">
            <button
              type="button"
              className="settings-reset-button"
              onClick={handleReset}
            >
              <RotateCcw size={17} />
              Reset Settings
            </button>

            <button
              type="submit"
              className="settings-save-button"
            >
              <Save size={18} />
              Save Settings
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default Settings;
