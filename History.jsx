
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  History as HistoryIcon,
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  Pill,
  CalendarDays,
  ClipboardList,
} from "lucide-react";
import "./History.css";

function History({ medicines = [], onBack }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredMedicines = useMemo(() => {
    return medicines.filter((medicine) => {
      const matchesSearch =
        medicine.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.dosage?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter =
        activeFilter === "All" ||
        medicine.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [medicines, searchTerm, activeFilter]);

  const totalCount = medicines.length;

  const takenCount = medicines.filter(
    (medicine) => medicine.status === "Taken"
  ).length;

  const pendingCount = medicines.filter(
    (medicine) => medicine.status === "Pending"
  ).length;

  const missedCount = medicines.filter(
    (medicine) => medicine.status === "Missed"
  ).length;

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "Not specified";

    const [hours, minutes] = time.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="history-page">
      <div className="history-header">
        <button
          type="button"
          className="history-back-button"
          onClick={onBack}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="history-title-row">
          <div className="history-title">
            <div className="history-title-icon">
              <HistoryIcon size={24} />
            </div>

            <div>
              <h1>Medicine History</h1>
              <p>
                Review your recorded medicines and their current status.
              </p>
            </div>
          </div>

          <div className="history-date">
            <CalendarDays size={16} />
            {new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </div>
        </div>
      </div>

      <div className="history-stats">
        <div className="history-stat-card">
          <div className="history-stat-icon total">
            <ClipboardList size={21} />
          </div>
          <div>
            <p>Total Medicines</p>
            <h2>{totalCount}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon taken">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <p>Taken</p>
            <h2>{takenCount}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon pending">
            <Clock size={21} />
          </div>
          <div>
            <p>Pending</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon missed">
            <XCircle size={21} />
          </div>
          <div>
            <p>Missed</p>
            <h2>{missedCount}</h2>
          </div>
        </div>
      </div>

      <div className="history-main-card">
        <div className="history-card-heading">
          <div>
            <h2>Medicine Records</h2>
            <p>All medicines added to your account.</p>
          </div>

          <span className="history-record-count">
            {filteredMedicines.length} Records
          </span>
        </div>

        <div className="history-toolbar">
          <div className="history-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search medicine or dosage..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="history-filters">
            {["All", "Taken", "Pending", "Missed"].map((filter) => (
              <button
                type="button"
                key={filter}
                className={`history-filter-button ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {filteredMedicines.length === 0 ? (
          <div className="history-empty-state">
            <div className="history-empty-icon">
              <HistoryIcon size={32} />
            </div>

            <h3>
              {medicines.length === 0
                ? "No medicine records yet"
                : "No matching records found"}
            </h3>

            <p>
              {medicines.length === 0
                ? "Your medicine records will appear here after you add medicines."
                : "Try changing your search term or selecting another filter."}
            </p>
          </div>
        ) : (
          <div className="history-table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Dosage</th>
                  <th>Instructions</th>
                  <th>Period</th>
                  <th>Reminder Time</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredMedicines.map((medicine) => (
                  <tr key={medicine.id}>
                    <td>
                      <div className="history-medicine-cell">
                        <div className="history-medicine-icon">
                          <Pill size={18} />
                        </div>

                        <span>{medicine.name}</span>
                      </div>
                    </td>

                    <td>{medicine.dosage || "—"}</td>

                    <td>{medicine.instructions || "—"}</td>

                    <td>
                      <div className="history-period">
                        <span>{formatDate(medicine.startDate)}</span>
                        <span>to {formatDate(medicine.endDate)}</span>
                      </div>
                    </td>

                    <td>{formatTime(medicine.time)}</td>

                    <td>
                      <span
                        className={`history-status ${(
                          medicine.status || "Pending"
                        ).toLowerCase()}`}
                      >
                        {medicine.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="history-information">
        <div className="history-information-icon">
          <ClipboardList size={20} />
        </div>

        <div>
          <h3>About your medicine history</h3>
          <p>
            These records show the medicines currently stored in this app.
            Detailed daily dose history and historical records will be added
            when database integration is completed.
          </p>
        </div>
      </div>
    </div>
  );
}

export default History;
