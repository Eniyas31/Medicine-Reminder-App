
import { useState } from "react";

import {
  Activity,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Pill,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  UserRound,
  XCircle,
  Edit3,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard({
  onAddMedicine,
  onOpenReminders,
  onOpenHistory,
  onOpenProfile,
  onOpenSettings,
  onLogout,
  medicines = [],
  onUpdateMedicine,
  onDeleteMedicine,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const activeMedicines = medicines.filter((medicine) => {
    const starts = !medicine.startDate || medicine.startDate <= todayString;
    const ends = !medicine.endDate || medicine.endDate >= todayString;

    return starts && ends;
  });

  const takenCount = medicines.filter(
    (medicine) => medicine.status === "Taken"
  ).length;

  const missedCount = medicines.filter(
    (medicine) => medicine.status === "Missed"
  ).length;

  const pendingCount = medicines.filter(
    (medicine) => !medicine.status || medicine.status === "Pending"
  ).length;

  const filteredMedicines = activeMedicines.filter((medicine) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      medicine.name?.toLowerCase().includes(search) ||
      medicine.dosage?.toLowerCase().includes(search);

    const status = medicine.status || "Pending";

    const matchesFilter =
      activeFilter === "All" || status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const markAsTaken = (medicine) => {
    onUpdateMedicine?.({
      ...medicine,
      status: "Taken",
      updatedAt: new Date().toISOString(),
    });
  };

  const markAsMissed = (medicine) => {
    onUpdateMedicine?.({
      ...medicine,
      status: "Missed",
      updatedAt: new Date().toISOString(),
    });
  };

  const editMedicine = (medicine) => {
    const updatedName = window.prompt(
      "Enter medicine name:",
      medicine.name
    );

    if (updatedName === null || !updatedName.trim()) return;

    const updatedDosage = window.prompt(
      "Enter dosage:",
      medicine.dosage || ""
    );

    if (updatedDosage === null) return;

    onUpdateMedicine?.({
      ...medicine,
      name: updatedName.trim(),
      dosage: updatedDosage.trim(),
    });
  };

  const deleteMedicine = (id) => {
    onDeleteMedicine?.(id);
  };

  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to log out?");

    if (confirmed) {
      onLogout?.();
    }
  };

  const getStatusClass = (status) => {
    if (status === "Taken") return "status-taken";
    if (status === "Missed") return "status-missed";

    return "status-pending";
  };

  return (
    <div className="med-app">

      {/* LEFT SIDEBAR */}
      <aside className="med-sidebar">

        <div className="med-brand">
          <div className="med-brand-icon">
            <HeartPulse size={25} />
          </div>

          <div>
            <h2>MediCare</h2>
            <span>HEALTH MANAGEMENT</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="med-navigation">

          <button
            className="nav-item nav-item-active"
            type="button"
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className="nav-item"
            type="button"
            onClick={onAddMedicine}
          >
            <Pill size={19} />
            <span>My Medicines</span>
          </button>

          <button
            className="nav-item"
            type="button"
            onClick={onOpenReminders}
          >
            <Bell size={19} />
            <span>Reminders</span>
          </button>

          <button
            className="nav-item"
            type="button"
            onClick={onOpenHistory}
          >
            <ClipboardList size={19} />
            <span>Medicine History</span>
          </button>

        </nav>

        <div className="sidebar-label sidebar-label-bottom">
          PREFERENCES
        </div>

        <nav className="med-navigation">

          <button
            className="nav-item"
            type="button"
            onClick={onOpenProfile}
          >
            <UserRound size={19} />
            <span>My Profile</span>
          </button>

          <button
            className="nav-item"
            type="button"
            onClick={onOpenSettings}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

        </nav>

        <div className="sidebar-help-card">

          <div className="help-icon">
            <ShieldCheck size={21} />
          </div>

          <h3>Your health matters</h3>

          <p>
            Stay consistent with your medicine routine and follow your
            healthcare professional's instructions.
          </p>

        </div>

        {/* USER PROFILE AND LOGOUT */}
        <div className="sidebar-user">

          <button
            className="user-avatar"
            type="button"
            onClick={onOpenProfile}
            title="Open profile"
          >
            <UserRound size={20} />
          </button>

          <button
            className="sidebar-user-info"
            type="button"
            onClick={onOpenProfile}
            style={{
              border: "none",
              background: "transparent",
              textAlign: "left",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <strong>My Account</strong>
            <span>Personal profile</span>
          </button>

          <button
            className="logout-button"
            type="button"
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={18} />
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="med-main">

        {/* TOP HEADER */}
        <header className="med-topbar">

          <div>
            <div className="breadcrumb">
              Workspace / Dashboard
            </div>

            <h1>Dashboard</h1>
          </div>

          <div className="topbar-right">

            <div className="topbar-date">
              <CalendarDays size={17} />
              <span>{formattedDate}</span>
            </div>

            <button
              className="topbar-notification"
              type="button"
              onClick={onOpenReminders}
              title="Open reminders"
            >
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

            <button
              className="topbar-avatar"
              type="button"
              onClick={onOpenProfile}
              title="Open profile"
            >
              <UserRound size={20} />
            </button>

          </div>

        </header>

        {/* WELCOME SECTION */}
        <section className="welcome-section">

          <div>
            <p className="welcome-eyebrow">
              YOUR PERSONAL HEALTH SPACE
            </p>

            <h2>Good day! 👋</h2>

            <p className="welcome-description">
              Here's an overview of your medicine routine and daily health activity.
            </p>
          </div>

          <button
            className="primary-add-button"
            type="button"
            onClick={onAddMedicine}
          >
            <Plus size={19} />
            Add New Medicine
          </button>

        </section>

        {/* SUMMARY CARDS */}
        <section className="med-stats-grid">

          <div className="med-stat-card">
            <div className="stat-top">
              <div className="stat-icon stat-icon-blue">
                <Pill size={21} />
              </div>
              <span className="stat-caption">IN YOUR LIST</span>
            </div>

            <h3>{medicines.length}</h3>
            <p>Total medicines</p>

            <div className="stat-bottom">
              All registered medicines
            </div>
          </div>

          <div className="med-stat-card">
            <div className="stat-top">
              <div className="stat-icon stat-icon-green">
                <CheckCircle2 size={21} />
              </div>
              <span className="stat-caption">COMPLETED</span>
            </div>

            <h3>{takenCount}</h3>
            <p>Marked as taken</p>

            <div className="stat-bottom stat-positive">
              Taken medicines
            </div>
          </div>

          <div className="med-stat-card">
            <div className="stat-top">
              <div className="stat-icon stat-icon-orange">
                <Clock3 size={21} />
              </div>
              <span className="stat-caption">TO REVIEW</span>
            </div>

            <h3>{pendingCount}</h3>
            <p>Pending medicines</p>

            <div className="stat-bottom">
              Awaiting your action
            </div>
          </div>

          <div className="med-stat-card">
            <div className="stat-top">
              <div className="stat-icon stat-icon-red">
                <XCircle size={21} />
              </div>
              <span className="stat-caption">NOT COMPLETED</span>
            </div>

            <h3>{missedCount}</h3>
            <p>Marked as missed</p>

            <div className="stat-bottom">
              Review your medicine history
            </div>
          </div>

        </section>

        {/* DASHBOARD CONTENT */}
        <section className="med-content-grid">

          {/* MEDICINE LIST */}
          <div className="med-panel medicine-panel">

            <div className="panel-heading">

              <div>
                <h2>Today's Medicines</h2>
                <p>Manage and track your medicine list</p>
              </div>

              <button
                className="text-action"
                type="button"
                onClick={onOpenHistory}
              >
                View history
                <ChevronRight size={16} />
              </button>

            </div>

            {/* SEARCH AND FILTER */}
            <div className="medicine-toolbar">

              <div className="med-search-box">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search medicine or dosage..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select
                className="med-filter-select"
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
              >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Taken">Taken</option>
                <option value="Missed">Missed</option>
              </select>

            </div>

            {/* MEDICINE TABLE */}
            {filteredMedicines.length > 0 ? (

              <div className="medicine-table-wrapper">

                <table className="medicine-table">

                  <thead>
                    <tr>
                      <th>MEDICINE</th>
                      <th>DOSAGE</th>
                      <th>TIME</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredMedicines.map((medicine) => {

                      const status = medicine.status || "Pending";

                      return (

                        <tr key={medicine.id}>

                          <td>
                            <div className="table-medicine-name">

                              <div className="table-pill-icon">
                                <Pill size={18} />
                              </div>

                              <div>
                                <strong>{medicine.name}</strong>
                                <span>
                                  {medicine.instructions || "No instructions added"}
                                </span>
                              </div>

                            </div>
                          </td>

                          <td>{medicine.dosage || "—"}</td>

                          <td>
                            <span className="table-time">
                              <Clock3 size={14} />
                              {medicine.time || "Not set"}
                            </span>
                          </td>

                          <td>
                            <span
                              className={`medicine-status ${getStatusClass(status)}`}
                            >
                              <span className="status-dot"></span>
                              {status}
                            </span>
                          </td>

                          <td>

                            <div className="table-actions">

                              {status !== "Taken" && (
                                <button
                                  className="action-taken"
                                  type="button"
                                  title="Mark as taken"
                                  onClick={() => markAsTaken(medicine)}
                                >
                                  <CheckCircle2 size={17} />
                                </button>
                              )}

                              {status !== "Missed" && (
                                <button
                                  className="action-missed"
                                  type="button"
                                  title="Mark as missed"
                                  onClick={() => markAsMissed(medicine)}
                                >
                                  <XCircle size={17} />
                                </button>
                              )}

                              <button
                                className="action-edit"
                                type="button"
                                title="Edit medicine"
                                onClick={() => editMedicine(medicine)}
                              >
                                <Edit3 size={17} />
                              </button>

                              <button
                                className="action-delete"
                                type="button"
                                title="Delete medicine"
                                onClick={() => deleteMedicine(medicine.id)}
                              >
                                <Trash2 size={17} />
                              </button>

                            </div>

                          </td>

                        </tr>

                      );

                    })}

                  </tbody>

                </table>

              </div>

            ) : (

              <div className="med-empty-state">

                <div className="empty-pill-icon">
                  <Pill size={30} />
                </div>

                <h3>
                  {searchTerm
                    ? "No matching medicines"
                    : "Your medicine list is empty"}
                </h3>

                <p>
                  {searchTerm
                    ? "Try another medicine name or dosage."
                    : "Add your medicines to start managing your daily routine."}
                </p>

                {!searchTerm && (
                  <button
                    className="primary-add-button empty-add-button"
                    type="button"
                    onClick={onAddMedicine}
                  >
                    <Plus size={18} />
                    Add Your First Medicine
                  </button>
                )}

              </div>

            )}

            <div className="panel-footer">
              Showing {filteredMedicines.length} of {activeMedicines.length} active medicines
            </div>

          </div>

          {/* RIGHT SIDE PANELS */}
          <aside className="med-side-panels">

            <div className="med-panel quick-panel">

              <div className="panel-heading">
                <div>
                  <h2>Quick Actions</h2>
                  <p>Manage your health routine</p>
                </div>
              </div>

              <button
                className="quick-action-item"
                type="button"
                onClick={onAddMedicine}
              >
                <div className="quick-action-icon quick-blue">
                  <Plus size={19} />
                </div>

                <div>
                  <strong>Add medicine</strong>
                  <span>Register a new medicine</span>
                </div>

                <ChevronRight size={17} />
              </button>

              <button
                className="quick-action-item"
                type="button"
                onClick={onOpenReminders}
              >
                <div className="quick-action-icon quick-orange">
                  <Bell size={19} />
                </div>

                <div>
                  <strong>Manage reminders</strong>
                  <span>View your medicine reminders</span>
                </div>

                <ChevronRight size={17} />
              </button>

              <button
                className="quick-action-item"
                type="button"
                onClick={onOpenHistory}
              >
                <div className="quick-action-icon quick-green">
                  <Activity size={19} />
                </div>

                <div>
                  <strong>View history</strong>
                  <span>Check your medicine activity</span>
                </div>

                <ChevronRight size={17} />
              </button>

            </div>

            {/* HEALTH MESSAGE */}
            <div className="health-message-card">

              <div className="health-message-icon">
                <HeartPulse size={25} />
              </div>

              <h3>Stay on track with your health</h3>

              <p>
                Follow the dosage and schedule prescribed by your
                healthcare professional.
              </p>

              <div className="health-message-footer">
                <ShieldCheck size={16} />
                Your health, your priority
              </div>

            </div>

            {/* DAILY OVERVIEW */}
            <div className="daily-overview-card">

              <div className="daily-overview-title">
                <CalendarDays size={18} />
                <strong>Daily overview</strong>
              </div>

              <div className="overview-row">
                <span>Active medicines</span>
                <strong>{activeMedicines.length}</strong>
              </div>

              <div className="overview-row">
                <span>Completed</span>
                <strong>{takenCount}</strong>
              </div>

              <div className="overview-row">
                <span>Needs attention</span>
                <strong>{pendingCount + missedCount}</strong>
              </div>

            </div>

          </aside>

        </section>

        {/* FOOTER */}
        <footer className="med-footer">
          <span>
            © {today.getFullYear()} MediCare. Personal Medicine Management.
          </span>

          <span>
            Designed to support your daily health routine.
          </span>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
