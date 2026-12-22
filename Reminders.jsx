
import { useState } from "react";
import {
  ArrowLeft,
  Bell,
  Plus,
  Clock,
  Pill,
  CheckCircle2,
  XCircle,
  Trash2,
  CalendarDays,
  AlarmClock,
  BellRing,
} from "lucide-react";
import "./Reminders.css";

function Reminders({ medicines = [], onBack }) {
  const [reminders, setReminders] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  const [formData, setFormData] = useState({
    medicineId: "",
    time: "",
    frequency: "Once daily",
    period: "Morning",
  });

  const getMedicineName = (medicineId) => {
    return medicines.find(
      (medicine) => String(medicine.id) === String(medicineId)
    )?.name || "Unknown medicine";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleAddReminder = (event) => {
    event.preventDefault();

    if (!formData.medicineId || !formData.time) {
      setNotificationMessage("Please select a medicine and reminder time.");
      return;
    }

    const selectedMedicine = medicines.find(
      (medicine) => String(medicine.id) === String(formData.medicineId)
    );

    if (!selectedMedicine) {
      setNotificationMessage("Please select a valid medicine.");
      return;
    }

    const newReminder = {
      id: Date.now(),
      medicineId: formData.medicineId,
      medicineName: selectedMedicine.name,
      dosage: selectedMedicine.dosage,
      time: formData.time,
      frequency: formData.frequency,
      period: formData.period,
      status: "Pending",
    };

    setReminders((previous) => [...previous, newReminder]);

    setFormData({
      medicineId: "",
      time: "",
      frequency: "Once daily",
      period: "Morning",
    });

    setShowForm(false);
    setNotificationMessage("Reminder added successfully.");
  };

  const updateReminderStatus = (id, status) => {
    setReminders((previous) =>
      previous.map((reminder) =>
        reminder.id === id ? { ...reminder, status } : reminder
      )
    );
  };

  const deleteReminder = (id) => {
    if (window.confirm("Are you sure you want to delete this reminder?")) {
      setReminders((previous) =>
        previous.filter((reminder) => reminder.id !== id)
      );
    }
  };

  const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
      setNotificationMessage(
        "Browser notifications are not supported in this browser."
      );
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      new Notification("Medicine Reminder", {
        body: "Browser notifications are enabled.",
      });

      setNotificationMessage("Browser notification permission enabled.");
    } else {
      setNotificationMessage("Notification permission was not granted.");
    }
  };

  const pendingCount = reminders.filter(
    (reminder) => reminder.status === "Pending"
  ).length;

  const takenCount = reminders.filter(
    (reminder) => reminder.status === "Taken"
  ).length;

  const missedCount = reminders.filter(
    (reminder) => reminder.status === "Missed"
  ).length;

  const sortedReminders = [...reminders].sort((a, b) =>
    a.time.localeCompare(b.time)
  );

  return (
    <div className="reminders-page">
      <div className="reminders-header">
        <button
          className="reminders-back-button"
          type="button"
          onClick={onBack}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="reminders-heading-row">
          <div>
            <div className="reminders-title">
              <div className="reminders-title-icon">
                <Bell size={23} />
              </div>

              <div>
                <h1>Medicine Reminders</h1>
                <p>Manage your medicine schedule and daily reminders.</p>
              </div>
            </div>
          </div>

          <button
            className="reminders-add-button"
            type="button"
            onClick={() => {
              setShowForm(!showForm);
              setNotificationMessage("");
            }}
            disabled={medicines.length === 0}
          >
            <Plus size={18} />
            Add Reminder
          </button>
        </div>
      </div>

      {notificationMessage && (
        <div className="reminders-message">
          {notificationMessage}
        </div>
      )}

      <div className="reminders-stats">
        <div className="reminder-stat-card">
          <div className="reminder-stat-icon total">
            <BellRing size={21} />
          </div>
          <div>
            <p>Total Reminders</p>
            <h2>{reminders.length}</h2>
          </div>
        </div>

        <div className="reminder-stat-card">
          <div className="reminder-stat-icon pending">
            <Clock size={21} />
          </div>
          <div>
            <p>Pending</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="reminder-stat-card">
          <div className="reminder-stat-icon taken">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <p>Taken</p>
            <h2>{takenCount}</h2>
          </div>
        </div>

        <div className="reminder-stat-card">
          <div className="reminder-stat-icon missed">
            <XCircle size={21} />
          </div>
          <div>
            <p>Missed</p>
            <h2>{missedCount}</h2>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="reminder-form-card">
          <div className="reminder-form-heading">
            <div>
              <h2>Create New Reminder</h2>
              <p>Choose a medicine and set its reminder schedule.</p>
            </div>

            <button
              type="button"
              className="reminder-close-button"
              onClick={() => setShowForm(false)}
            >
              ×
            </button>
          </div>

          <form onSubmit={handleAddReminder}>
            <div className="reminder-form-grid">
              <div className="reminder-input-group">
                <label>Select Medicine *</label>

                <select
                  name="medicineId"
                  value={formData.medicineId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a medicine</option>

                  {medicines.map((medicine) => (
                    <option
                      key={medicine.id}
                      value={medicine.id}
                    >
                      {medicine.name} - {medicine.dosage}
                    </option>
                  ))}
                </select>
              </div>

              <div className="reminder-input-group">
                <label>Reminder Time *</label>

                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="reminder-input-group">
                <label>Frequency</label>

                <select
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleChange}
                >
                  <option>Once daily</option>
                  <option>Twice daily</option>
                  <option>Three times daily</option>
                  <option>Every 4 hours</option>
                  <option>Every 6 hours</option>
                  <option>Every 8 hours</option>
                  <option>Every 12 hours</option>
                  <option>As needed</option>
                </select>
              </div>

              <div className="reminder-input-group">
                <label>Time of Day</label>

                <select
                  name="period"
                  value={formData.period}
                  onChange={handleChange}
                >
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                  <option>Night</option>
                </select>
              </div>
            </div>

            <div className="reminder-form-actions">
              <button
                type="button"
                className="reminder-cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="reminder-submit-button"
              >
                <Plus size={17} />
                Save Reminder
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="reminders-main-card">
        <div className="reminders-list-heading">
          <div>
            <h2>Scheduled Reminders</h2>
            <p>Your saved medicine reminder schedule.</p>
          </div>

          <div className="reminder-date-label">
            <CalendarDays size={16} />
            {new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </div>
        </div>

        {reminders.length === 0 ? (
          <div className="reminders-empty-state">
            <div className="reminders-empty-icon">
              <AlarmClock size={32} />
            </div>

            <h3>No reminders yet</h3>

            <p>
              Create your first medicine reminder to manage your schedule.
            </p>

            {medicines.length === 0 ? (
              <p className="reminders-empty-note">
                Add a medicine to your dashboard before creating a reminder.
              </p>
            ) : (
              <button
                type="button"
                className="reminders-empty-button"
                onClick={() => setShowForm(true)}
              >
                <Plus size={17} />
                Create First Reminder
              </button>
            )}
          </div>
        ) : (
          <div className="reminders-list">
            {sortedReminders.map((reminder) => (
              <div className="reminder-item" key={reminder.id}>
                <div className="reminder-item-icon">
                  <Pill size={21} />
                </div>

                <div className="reminder-item-details">
                  <h3>{reminder.medicineName}</h3>

                  <p>
                    {reminder.dosage} · {reminder.instructions || reminder.period}
                  </p>

                  <div className="reminder-item-meta">
                    <span>
                      <Clock size={14} />
                      {reminder.time}
                    </span>

                    <span>{reminder.frequency}</span>
                    <span>{reminder.period}</span>
                  </div>
                </div>

                <div className="reminder-item-actions">
                  <span
                    className={`reminder-status ${reminder.status.toLowerCase()}`}
                  >
                    {reminder.status}
                  </span>

                  {reminder.status === "Pending" && (
                    <>
                      <button
                        type="button"
                        className="reminder-taken-button"
                        onClick={() =>
                          updateReminderStatus(reminder.id, "Taken")
                        }
                      >
                        Taken
                      </button>

                      <button
                        type="button"
                        className="reminder-missed-button"
                        onClick={() =>
                          updateReminderStatus(reminder.id, "Missed")
                        }
                      >
                        Missed
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    className="reminder-delete-button"
                    onClick={() => deleteReminder(reminder.id)}
                    aria-label="Delete reminder"
                    title="Delete reminder"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="reminders-notification-card">
        <div className="reminders-notification-icon">
          <BellRing size={22} />
        </div>

        <div className="reminders-notification-text">
          <h3>Browser Notifications</h3>
          <p>
            Allow browser notifications to receive a one-time test notification.
            Automatic scheduled alerts will be added later.
          </p>
        </div>

        <button
          type="button"
          className="reminders-notification-button"
          onClick={requestNotificationPermission}
        >
          Enable Notifications
        </button>
      </div>
    </div>
  );
}

export default Reminders;
