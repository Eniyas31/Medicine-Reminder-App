
import { useState } from "react";
import {
  ArrowLeft,
  Pill,
  CalendarDays,
  Clock,
  FileText,
  ClipboardList,
  Save,
  RotateCcw,
} from "lucide-react";
import "./AddMedicine.css";

function AddMedicine({ onBack, onSave }) {
  const [medicine, setMedicine] = useState({
    name: "",
    dosage: "",
    instructions: "After food",
    startDate: "",
    endDate: "",
    time: "",
    frequency: "Once daily",
    notes: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setMedicine((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !medicine.name.trim() ||
      !medicine.dosage.trim() ||
      !medicine.startDate ||
      !medicine.endDate ||
      !medicine.time
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (medicine.endDate < medicine.startDate) {
      setError("End date cannot be earlier than start date.");
      return;
    }

    onSave({
      ...medicine,
      id: Date.now(),
      name: medicine.name.trim(),
      dosage: medicine.dosage.trim(),
      status: "Pending",
    });
  };

  const handleReset = () => {
    setMedicine({
      name: "",
      dosage: "",
      instructions: "After food",
      startDate: "",
      endDate: "",
      time: "",
      frequency: "Once daily",
      notes: "",
    });

    setError("");
  };

  return (
    <div className="add-medicine-page">
      <div className="add-medicine-header">
        <button
          type="button"
          className="add-back-button"
          onClick={onBack}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="add-page-heading">
          <div className="add-heading-icon">
            <Pill size={25} />
          </div>

          <div>
            <h1>Add New Medicine</h1>
            <p>
              Enter your medicine details and schedule your medication.
            </p>
          </div>
        </div>
      </div>

      <div className="add-medicine-content">
        <div className="add-form-card">
          <div className="add-form-title">
            <div>
              <h2>Medicine Information</h2>
              <p>Fields marked with * are required.</p>
            </div>

            <span className="add-required-label">
              <span>*</span> Required
            </span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="add-form-section">
              <div className="add-section-heading">
                <Pill size={18} />
                <h3>Basic Details</h3>
              </div>

              <div className="add-form-grid">
                <div className="add-input-group full-width">
                  <label htmlFor="medicine-name">
                    Medicine Name <span>*</span>
                  </label>

                  <input
                    id="medicine-name"
                    type="text"
                    name="name"
                    placeholder="e.g. Paracetamol"
                    value={medicine.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="add-input-group">
                  <label htmlFor="medicine-dosage">
                    Dosage <span>*</span>
                  </label>

                  <input
                    id="medicine-dosage"
                    type="text"
                    name="dosage"
                    placeholder="e.g. 500 mg"
                    value={medicine.dosage}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="add-input-group">
                  <label htmlFor="medicine-instructions">
                    Instructions
                  </label>

                  <select
                    id="medicine-instructions"
                    name="instructions"
                    value={medicine.instructions}
                    onChange={handleChange}
                  >
                    <option>Before food</option>
                    <option>After food</option>
                    <option>With food</option>
                    <option>Anytime</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="add-form-divider" />

            <div className="add-form-section">
              <div className="add-section-heading">
                <CalendarDays size={18} />
                <h3>Medication Period</h3>
              </div>

              <div className="add-form-grid">
                <div className="add-input-group">
                  <label htmlFor="medicine-start">
                    Start Date <span>*</span>
                  </label>

                  <input
                    id="medicine-start"
                    type="date"
                    name="startDate"
                    value={medicine.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="add-input-group">
                  <label htmlFor="medicine-end">
                    End Date <span>*</span>
                  </label>

                  <input
                    id="medicine-end"
                    type="date"
                    name="endDate"
                    min={medicine.startDate || undefined}
                    value={medicine.endDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="add-form-divider" />

            <div className="add-form-section">
              <div className="add-section-heading">
                <Clock size={18} />
                <h3>Reminder Schedule</h3>
              </div>

              <div className="add-form-grid">
                <div className="add-input-group">
                  <label htmlFor="medicine-time">
                    Reminder Time <span>*</span>
                  </label>

                  <input
                    id="medicine-time"
                    type="time"
                    name="time"
                    value={medicine.time}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="add-input-group">
                  <label htmlFor="medicine-frequency">
                    Frequency
                  </label>

                  <select
                    id="medicine-frequency"
                    name="frequency"
                    value={medicine.frequency}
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
              </div>
            </div>

            <div className="add-form-divider" />

            <div className="add-form-section">
              <div className="add-section-heading">
                <FileText size={18} />
                <h3>Additional Notes</h3>
              </div>

              <div className="add-input-group full-width">
                <label htmlFor="medicine-notes">
                  Notes <span className="optional-label">(Optional)</span>
                </label>

                <textarea
                  id="medicine-notes"
                  name="notes"
                  placeholder="Add any additional instructions..."
                  rows="3"
                  value={medicine.notes}
                  onChange={handleChange}
                />
              </div>
            </div>

            {error && (
              <div className="add-form-error">
                {error}
              </div>
            )}

            <div className="add-form-actions">
              <button
                type="button"
                className="add-reset-button"
                onClick={handleReset}
              >
                <RotateCcw size={17} />
                Reset
              </button>

              <button
                type="submit"
                className="add-save-button"
              >
                <Save size={18} />
                Save Medicine
              </button>
            </div>
          </form>
        </div>

        <div className="add-info-card">
          <div className="add-info-icon">
            <ClipboardList size={22} />
          </div>

          <h3>Medication Tips</h3>

          <ul>
            <li>Enter the correct medicine name and dosage.</li>
            <li>Follow the schedule prescribed by your healthcare professional.</li>
            <li>Check the start and end dates before saving.</li>
            <li>Do not change your prescribed dosage without medical advice.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AddMedicine;
