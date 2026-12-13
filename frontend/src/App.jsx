import React, { lazy, Suspense, useEffect, useState } from "react";
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams
} from "react-router-dom";
import api from "./api";

const DashboardCharts = lazy(() => import("./DashboardCharts"));

const iconContent = {
  dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  people: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  building: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 21V9h6v12M7 7h.01M17 7h.01M7 11h.01M17 11h.01M7 15h.01M17 15h.01" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  chevron: <path d="m7 10 5 5 5-5" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  chart: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-5 5" /></>,
  check: <path d="m5 12 4 4L19 6" />
};

function Icon({ name, size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconContent[name]}
    </svg>
  );
}

function getInitials(name = "Admin") {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "A";
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [register, setRegister] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (register) await api.post("/auth/register", { name, email, password });
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("employeehub_token", data.token);
      localStorage.setItem("employeehub_user", JSON.stringify(data.user));
      onLogin(data.user);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not connect to the server");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <div className="brand-lockup">
          <span className="brand-mark">EH</span>
          <span className="brand-name">EmployeeHub</span>
        </div>
        <div>
          <p className="eyebrow">PEOPLE OPERATIONS</p>
          <h1>{register ? "Create admin account" : "Welcome back"}</h1>
          <p className="muted">Manage your people, all in one place.</p>
        </div>
        {register && <label>Full name<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /></label>}
        <label>Email address<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@example.com" /></label>
        <label>Password<input required minLength="8" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" /></label>
        {error && <p className="error">{error}</p>}
        <button className="primary full" disabled={busy}>{busy ? "Please wait..." : register ? "Create account & sign in" : "Sign in"}</button>
        <p className="muted center">
          {register ? "Already have an account?" : "New here?"}{" "}
          <button type="button" className="link-button" onClick={() => { setRegister(!register); setError(""); }}>
            {register ? "Sign in" : "Create admin account"}
          </button>
        </p>
      </form>
    </div>
  );
}

function Shell({ user, onLogout, children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(true);
  const [peopleOpen, setPeopleOpen] = useState(true);
  const [globalSearch, setGlobalSearch] = useState("");
  const pageTitle = location.pathname.startsWith("/employees")
    ? "Employees"
    : location.pathname.startsWith("/departments") ? "Departments" : "Dashboard";

  useEffect(() => {
    setGlobalSearch(new URLSearchParams(location.search).get("search") || "");
  }, [location.search]);

  function searchEmployees(event) {
    event.preventDefault();
    const query = globalSearch.trim();
    navigate(query ? `/employees?search=${encodeURIComponent(query)}` : "/employees");
    setSidebarOpen(false);
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div className="app-shell">
      <button
        type="button"
        className={`sidebar-backdrop ${sidebarOpen ? "visible" : ""}`}
        aria-label="Close navigation"
        onClick={closeSidebar}
      />
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <NavLink to="/" className="logo" onClick={closeSidebar}>
          <span className="brand-mark small">EH</span>
          <span>Employee<span className="logo-accent">Hub</span></span>
        </NavLink>

        <nav className="side-navigation" aria-label="Main navigation">
          <section className="nav-section">
            <button type="button" className="nav-section-title" aria-expanded={overviewOpen} onClick={() => setOverviewOpen(!overviewOpen)}>
              <span>Overview</span><Icon name="chevron" size={15} />
            </button>
            {overviewOpen && (
              <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} onClick={closeSidebar}>
                <Icon name="dashboard" /><span>Dashboard</span>
              </NavLink>
            )}
          </section>

          <section className="nav-section">
            <button type="button" className="nav-section-title" aria-expanded={peopleOpen} onClick={() => setPeopleOpen(!peopleOpen)}>
              <span>Employee Management</span><Icon name="chevron" size={15} />
            </button>
            {peopleOpen && (
              <>
                <NavLink to="/employees" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} onClick={closeSidebar}>
                  <Icon name="people" /><span>All employees</span>
                </NavLink>
                <NavLink to="/departments" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} onClick={closeSidebar}>
                  <Icon name="building" /><span>Departments</span>
                </NavLink>
              </>
            )}
          </section>
        </nav>

        <div className="sidebar-footer">
          <div className="profile-avatar">{getInitials(user?.name)}</div>
          <div className="profile-copy"><strong>{user?.name || "Administrator"}</strong><span>Administrator</span></div>
          <button type="button" className="icon-button logout-button" title="Sign out" aria-label="Sign out" onClick={onLogout}>
            <Icon name="logout" size={17} />
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button type="button" className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}>
            <Icon name="menu" />
          </button>
          <div className="topbar-title">
            <span className="breadcrumb">Workspace <span>/</span> {pageTitle}</span>
            <h1>{pageTitle}</h1>
          </div>
          <form className="header-search" role="search" onSubmit={searchEmployees}>
            <Icon name="search" size={17} />
            <input aria-label="Search employees" value={globalSearch} onChange={(event) => setGlobalSearch(event.target.value)} placeholder="Search employees..." />
            <button type="submit" aria-label="Submit employee search"><Icon name="arrow" size={15} /></button>
          </form>
          <div className="topbar-actions">
            <span className="notification-mark" title="Notifications are not configured" aria-label="Notifications are not configured">
              <Icon name="bell" size={19} /><i />
            </span>
            <span className="topbar-divider" />
            <div className="header-profile">
              <div className="profile-avatar small-avatar">{getInitials(user?.name)}</div>
              <div className="profile-copy"><strong>{user?.name || "Administrator"}</strong><span>Admin</span></div>
            </div>
          </div>
        </header>
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}

const leaveTypes = [
  { name: "Casual leave", percent: 37, days: "34 days", change: "+3.4%" },
  { name: "Sick leave", percent: 23, days: "21 days", change: "+2.2%" },
  { name: "Annual leave", percent: 29, days: "29 days", change: "-3.4%" },
  { name: "Emergency", percent: 11, days: "9 days", change: "+1.2%" }
];

const sampleApplications = [
  { name: "Alex Morgan", department: "People Operations", reason: "Personal leave", status: "Pending" },
  { name: "Jamie Taylor", department: "Engineering", reason: "Annual leave", status: "Pending" },
  { name: "Sam Rivera", department: "Finance", reason: "Sick leave", status: "Approved" },
  { name: "Casey Jordan", department: "Customer Success", reason: "Family leave", status: "Approved" }
];

function SampleBadge() {
  return <span className="sample-badge">Illustrative sample</span>;
}

function MetricCard({ title, value, note, icon, tone, sample }) {
  return (
    <article className={`metric-card tone-${tone}`}>
      <div className="metric-card-top">
        <span className="metric-icon"><Icon name={icon} size={19} /></span>
        {sample ? <span className="metric-demo">Demo</span> : <Icon name="arrow" size={15} />}
      </div>
      <p className="metric-title">{title}</p>
      <strong className="metric-value">{value}</strong>
      <span className="metric-note">{note}</span>
    </article>
  );
}

function PanelHeading({ title, subtitle, sample }) {
  return (
    <div className="panel-heading">
      <div><h2>{title}</h2><p>{subtitle}</p></div>
      {sample && <SampleBadge />}
    </div>
  );
}

function Dashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [departments, setDepartments] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([api.get("/employees/stats"), api.get("/departments"), api.get("/employees")])
      .then(([statsResponse, departmentResponse, employeeResponse]) => {
        if (!active) return;
        setStats(statsResponse.data);
        setDepartments(departmentResponse.data);
        setEmployees(employeeResponse.data.slice(0, 5));
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Unable to load dashboard data");
      });
    return () => { active = false; };
  }, []);

  const metrics = [
    { title: "Total employees", value: stats?.total ?? "—", note: "Employee records", icon: "people", tone: "violet" },
    { title: "Departments", value: departments?.length ?? "—", note: "Registered teams", icon: "building", tone: "mint" },
    { title: "Today's attendance", value: "92%", note: "Sample rate · not connected", icon: "clock", tone: "lime", sample: true },
    { title: "Leave requests", value: "08", note: "Sample requests · not connected", icon: "calendar", tone: "peach", sample: true }
  ];

  return (
    <>
      <section className="welcome-row">
        <div><p className="eyebrow">OVERVIEW</p><h2>Welcome, {user?.name?.split(/\s+/)[0] || "there"}</h2><p className="muted">A clear view of your workforce and teams.</p></div>
        <NavLink className="primary button-link" to="/employees"><Icon name="plus" size={16} /> Add employee</NavLink>
      </section>
      {error && <p className="error">{error}</p>}
      <div className="metrics-grid">
        {metrics.map((metric) => <MetricCard key={metric.title} {...metric} />)}
      </div>

      <div className="sample-notice">
        <span className="notice-dot" />
        Attendance and leave tracking are not connected. Those figures and charts are illustrative sample data.
      </div>

      <div className="dashboard-grid">
        <Suspense fallback={<div className="dashboard-column"><section className="panel analytics-loading">Loading charts...</section></div>}>
          <DashboardCharts />
        </Suspense>

        <div className="dashboard-column">
          <section className="panel">
            <PanelHeading title="Leave trends" subtitle="Requests by leave category" sample />
            <div className="leave-type-grid">
              {leaveTypes.map((leave) => (
                <article className="leave-type" key={leave.name}>
                  <span className="leave-percent">{leave.percent}%</span>
                  <div className="leave-type-copy"><strong>{leave.name}</strong><span>{leave.days}</span></div>
                  <span className={`leave-change ${leave.change.startsWith("-") ? "negative" : ""}`}>{leave.change}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="panel applications-panel">
            <PanelHeading title="Leave applications" subtitle="Example requests · not real employee data" sample />
            <div className="application-list">
              {sampleApplications.map((application) => (
                <article className="application-row" key={application.name}>
                  <span className="application-avatar">{getInitials(application.name)}</span>
                  <div className="application-copy">
                    <strong>{application.name}</strong>
                    <span>{application.department}</span>
                    <small>{application.reason}</small>
                  </div>
                  <span className={`application-status ${application.status.toLowerCase()}`}>{application.status}</span>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="panel recent-panel">
        <PanelHeading title="Recently added employees" subtitle="Real employee records from your workspace" />
        <EmployeeTable employees={employees} />
      </section>
    </>
  );
}

function EmployeeTable({ employees, onEdit, onDelete }) {
  if (!employees.length) return <div className="empty">No employees found. Add your first employee to get started.</div>;
  return (
    <div className="table-scroll">
      <table>
        <thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>DESIGNATION</th><th>JOINING DATE</th><th>STATUS</th>{onEdit && <th>ACTIONS</th>}</tr></thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td><div className="person"><span className="avatar">{getInitials(employee.name)}</span><span><b>{employee.name}</b><small>{employee.employeeId} · {employee.email}</small></span></div></td>
              <td>{employee.department}</td>
              <td>{employee.designation}</td>
              <td>{employee.joiningDate ? new Date(employee.joiningDate).toLocaleDateString() : "—"}</td>
              <td><span className={`status ${String(employee.status || "").toLowerCase()}`}>{employee.status}</span></td>
              {onEdit && <td><button className="table-action" onClick={() => onEdit(employee)}>Edit</button><button className="table-action danger-text" onClick={() => onDelete(employee._id)}>Delete</button></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const emptyForm = { employeeId: "", name: "", email: "", phone: "", department: "", designation: "", salary: "", joiningDate: "", status: "Active" };

function Employees() {
  const [searchParams] = useSearchParams();
  const querySearch = searchParams.get("search") || "";
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState(querySearch);
  const [filter, setFilter] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    try {
      const [employeeResponse, departmentResponse] = await Promise.all([
        api.get("/employees", { params: { search, department: filter } }),
        api.get("/departments")
      ]);
      setEmployees(employeeResponse.data);
      setDepartments(departmentResponse.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load employees");
    }
  }

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [search, filter]);

  useEffect(() => { setSearch(querySearch); }, [querySearch]);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setError("");
    setModal(true);
  }

  function openEdit(employee) {
    setEditing(employee._id);
    setForm({ ...employee, joiningDate: employee.joiningDate?.slice(0, 10), salary: String(employee.salary) });
    setError("");
    setModal(true);
  }

  async function save(event) {
    event.preventDefault();
    setError("");
    try {
      if (editing) await api.put(`/employees/${editing}`, form);
      else await api.post("/employees", form);
      setModal(false);
      load();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to save employee");
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this employee record?")) return;
    try {
      await api.delete(`/employees/${id}`);
      load();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete employee");
    }
  }

  return (
    <>
      <section className="page-heading">
        <div><p className="eyebrow">PEOPLE</p><h2>All employees</h2><p className="muted">Add, update and organize employee records.</p></div>
        <button className="primary" onClick={openAdd}><Icon name="plus" size={16} /> Add employee</button>
      </section>
      {error && !modal && <p className="error">{error}</p>}
      <section className="panel">
        <div className="toolbar">
          <label className="toolbar-search"><Icon name="search" size={17} /><input type="search" placeholder="Search name, ID or email..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
          <select aria-label="Filter by department" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="">All departments</option>{departments.map((department) => <option key={department._id} value={department.name}>{department.name}</option>)}</select>
          <span className="muted count">{employees.length} employees</span>
        </div>
        <EmployeeTable employees={employees} onEdit={openEdit} onDelete={remove} />
      </section>
      {modal && (
        <div className="modal-backdrop">
          <form className="modal" onSubmit={save}>
            <div className="modal-head"><div><h2>{editing ? "Edit employee" : "Add employee"}</h2><p className="muted">Enter the employee's information below.</p></div><button type="button" className="icon-button" aria-label="Close form" onClick={() => setModal(false)}><Icon name="close" /></button></div>
            <div className="form-grid">
              {[["Employee ID", "employeeId"], ["Full name", "name"], ["Email", "email"], ["Phone", "phone"], ["Designation", "designation"], ["Salary (₹)", "salary"], ["Joining date", "joiningDate"]].map(([label, key]) => (
                <label key={key}>{label}<input required={key !== "phone"} type={key === "email" ? "email" : key === "salary" ? "number" : key === "joiningDate" ? "date" : "text"} min={key === "salary" ? "0" : undefined} value={form[key] || ""} onChange={(event) => setForm({ ...form, [key]: event.target.value })} /></label>
              ))}
              <label>Department<select required value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })}><option value="">Select department</option>{departments.map((department) => <option key={department._id} value={department.name}>{department.name}</option>)}</select></label>
              <label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option>Active</option><option>Inactive</option></select></label>
            </div>
            {error && <p className="error">{error}</p>}
            <div className="modal-actions"><button type="button" className="secondary" onClick={() => setModal(false)}>Cancel</button><button className="primary">{editing ? "Save changes" : "Create employee"}</button></div>
          </form>
        </div>
      )}
    </>
  );
}

function Departments() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  async function load() {
    try {
      const { data } = await api.get("/departments");
      setItems(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load departments");
    }
  }

  useEffect(() => { load(); }, []);

  async function add(event) {
    event.preventDefault();
    setError("");
    try {
      await api.post("/departments", { name, description });
      setName("");
      setDescription("");
      load();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to add department");
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this department? Employees already assigned to it will keep their saved department name.")) return;
    try {
      await api.delete(`/departments/${id}`);
      load();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete department");
    }
  }

  return (
    <>
      <section className="page-heading">
        <div><p className="eyebrow">ORGANIZATION</p><h2>Departments</h2><p className="muted">Organize employees into teams.</p></div>
      </section>
      {error && <p className="error">{error}</p>}
      <div className="two-col">
        <form className="panel form-panel" onSubmit={add}>
          <div><p className="eyebrow">NEW TEAM</p><h2>Add department</h2></div>
          <label>Department name<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Engineering" /></label>
          <label>Description<textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What does this department do?" /></label>
          <button className="primary"><Icon name="plus" size={16} /> Add department</button>
        </form>
        <section className="panel">
          <PanelHeading title="All departments" subtitle={`${items.length} registered teams`} />
          {items.length === 0 ? <div className="empty">No departments yet.</div> : items.map((department) => (
            <div className="department-row" key={department._id}>
              <span className="department-icon"><Icon name="building" size={18} /></span>
              <div className="department-copy"><strong>{department.name}</strong><p>{department.description || "No description"}</p></div>
              <button className="table-action danger-text" onClick={() => remove(department._id)}>Delete</button>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("employeehub_user"));
    } catch {
      return null;
    }
  });
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("employeehub_token");
    localStorage.removeItem("employeehub_user");
    setUser(null);
    navigate("/");
  }

  if (!user) return <Routes><Route path="*" element={<Login onLogin={setUser} />} /></Routes>;
  return (
    <Shell user={user} onLogout={logout}>
      <Routes>
        <Route path="/" element={<Dashboard user={user} />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
