
import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Users, Target, CalendarDays, CheckSquare, GitBranch,
  BarChart3, Settings, Bell, Moon, Sun, Menu, X, Plus, Pencil,
  Trash2, Check, LogOut, ChevronDown, ArrowUpRight, Clock, Filter,
  Download, CircleUserRound, TrendingUp, Building2, ListTodo, UserRound
} from "lucide-react";
import "./App.css";

const ACCOUNTS = {
  Admin: {
    name: "Srivani Racha",
    email: "srivani@example.com",
    role: "Admin"
  },
  "Sales Executive": {
    name: "Rahul Verma",
    email: "rahul@example.com",
    role: "Sales Executive"
  }
};

const initialCustomers = [
  { id: 1, name: "Aarav Technologies", contact: "Rahul Sharma", email: "rahul@aarav.com", phone: "+91 98765 43210", location: "Hyderabad", status: "Active", value: 85000, assigned: "Srivani Racha" },
  { id: 2, name: "Bright Solutions", contact: "Priya Reddy", email: "priya@bright.com", phone: "+91 98765 12345", location: "Warangal", status: "Active", value: 62000, assigned: "Rahul Verma" },
  { id: 3, name: "NextGen Systems", contact: "Kiran Kumar", email: "kiran@nextgen.com", phone: "+91 99887 66554", location: "Bengaluru", status: "Inactive", value: 45000, assigned: "Srivani Racha" },
  { id: 4, name: "Vertex Digital", contact: "Sneha Rao", email: "sneha@vertex.com", phone: "+91 91234 56780", location: "Chennai", status: "Active", value: 120000, assigned: "Rahul Verma" }
];

const initialLeads = [
  { id: 101, name: "Global Tech Solutions", contact: "Arjun Mehta", email: "arjun@globaltech.com", phone: "+91 98765 11111", source: "Website", status: "New", priority: "High", assigned: "Srivani Racha", value: 75000, date: "2026-11-24" },
  { id: 102, name: "CloudNine Pvt Ltd", contact: "Divya Sharma", email: "divya@cloudnine.com", phone: "+91 98765 22222", source: "Referral", status: "Contacted", priority: "Medium", assigned: "Rahul Verma", value: 120000, date: "2026-11-23" },
  { id: 103, name: "Apex Innovations", contact: "Vikram Rao", email: "vikram@apex.com", phone: "+91 98765 33333", source: "Social Media", status: "Qualified", priority: "High", assigned: "Srivani Racha", value: 95000, date: "2026-11-22" },
  { id: 104, name: "Bluewave Enterprises", contact: "Neha Patel", email: "neha@bluewave.com", phone: "+91 98765 44444", source: "Campaign", status: "Proposal", priority: "Low", assigned: "Rahul Verma", value: 55000, date: "2026-11-21" },
  { id: 105, name: "Skyline Industries", contact: "Manoj Reddy", email: "manoj@skyline.com", phone: "+91 98765 55555", source: "Website", status: "Won", priority: "High", assigned: "Srivani Racha", value: 150000, date: "2026-11-20" }
];

const initialTasks = [
  { id: 1, title: "Call Global Tech Solutions", related: "Global Tech Solutions", assigned: "Srivani Racha", due: "2026-11-26", priority: "High", status: "Pending" },
  { id: 2, title: "Prepare project proposal", related: "CloudNine Pvt Ltd", assigned: "Rahul Verma", due: "2026-11-27", priority: "Medium", status: "In Progress" },
  { id: 3, title: "Send product details", related: "Apex Innovations", assigned: "Srivani Racha", due: "2026-11-25", priority: "High", status: "Completed" }
];

const initialFollowups = [
  { id: 1, lead: "Global Tech Solutions", type: "Phone Call", date: "2026-11-26", time: "10:30", assigned: "Srivani Racha", notes: "Discuss project requirements", status: "Upcoming" },
  { id: 2, lead: "CloudNine Pvt Ltd", type: "Email", date: "2026-11-27", time: "14:00", assigned: "Rahul Verma", notes: "Follow up on proposal", status: "Upcoming" },
  { id: 3, lead: "Apex Innovations", type: "Meeting", date: "2026-11-25", time: "11:00", assigned: "Srivani Racha", notes: "Product demonstration", status: "Completed" }
];

const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");

const readStore = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};

const initials = name =>
  (name || "User").split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase();

function App() {
  const [role, setRole] = useState(() => readStore("crm-role-v2", "Admin"));
  const [accounts, setAccounts] = useState(() => readStore("crm-accounts-v2", ACCOUNTS));

  const user = accounts[role] || ACCOUNTS[role];

  const [page, setPage] = useState("dashboard");
  const [customers, setCustomers] = useState(() => readStore("crm-customers-v2", initialCustomers));
  const [leads, setLeads] = useState(() => readStore("crm-leads-v2", initialLeads));
  const [tasks, setTasks] = useState(() => readStore("crm-tasks-v2", initialTasks));
  const [followups, setFollowups] = useState(() => readStore("crm-followups-v2", initialFollowups));
  const [dark, setDark] = useState(() => readStore("crm-dark-v2", false));
  const [rtl, setRtl] = useState(() => readStore("crm-rtl-v2", false));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);

  // Header dropdown states only
  const [profileOpen, setProfileOpen] = useState(false);
  const [switchOpen, setSwitchOpen] = useState(false);

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(() => readStore("crm-signed-in-v2", true));
  const [notice, setNotice] = useState("");

  const isAdmin = role === "Admin";
  const isSales = role === "Sales Executive";

  const visibleCustomers = useMemo(
    () => isAdmin ? customers : customers.filter(x => x.assigned === user.name),
    [isAdmin, customers, user.name]
  );

  const visibleLeads = useMemo(
    () => isAdmin ? leads : leads.filter(x => x.assigned === user.name),
    [isAdmin, leads, user.name]
  );

  const visibleTasks = useMemo(
    () => isAdmin ? tasks : tasks.filter(x => x.assigned === user.name),
    [isAdmin, tasks, user.name]
  );

  const visibleFollowups = useMemo(
    () => isAdmin ? followups : followups.filter(x => x.assigned === user.name),
    [isAdmin, followups, user.name]
  );

  // Admin gets Settings in the sidebar.
  // Sales Executive accesses Settings from the header profile menu.
  const navGroups = [
    {
      title: "OVERVIEW",
      items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }]
    },
    {
      title: "CRM MANAGEMENT",
      items: [
        { id: "customers", label: "Customers", icon: Users },
        { id: "leads", label: isSales ? "My Leads" : "Leads", icon: Target },
        { id: "followups", label: isSales ? "My Follow-ups" : "Follow-ups", icon: CalendarDays },
        { id: "tasks", label: isSales ? "My Tasks" : "Tasks", icon: CheckSquare },
        { id: "pipeline", label: isSales ? "My Pipeline" : "Sales Pipeline", icon: GitBranch }
      ]
    },
    ...(isAdmin ? [
      {
        title: "INSIGHTS",
        items: [{ id: "reports", label: "Reports", icon: BarChart3 }]
      },
      {
        title: "PREFERENCES",
        items: [{ id: "settings", label: "Settings", icon: Settings }]
      }
    ] : [])
  ];

  const totalValue = visibleLeads.reduce((s, x) => s + Number(x.value || 0), 0);
  const wonValue = visibleLeads
    .filter(x => x.status === "Won")
    .reduce((s, x) => s + Number(x.value || 0), 0);

  useEffect(() => { localStorage.setItem("crm-role-v2", JSON.stringify(role)); }, [role]);
  useEffect(() => { localStorage.setItem("crm-accounts-v2", JSON.stringify(accounts)); }, [accounts]);
  useEffect(() => { localStorage.setItem("crm-customers-v2", JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem("crm-leads-v2", JSON.stringify(leads)); }, [leads]);
  useEffect(() => { localStorage.setItem("crm-tasks-v2", JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem("crm-followups-v2", JSON.stringify(followups)); }, [followups]);
  useEffect(() => { localStorage.setItem("crm-dark-v2", JSON.stringify(dark)); }, [dark]);
  useEffect(() => { localStorage.setItem("crm-rtl-v2", JSON.stringify(rtl)); }, [rtl]);
  useEffect(() => { localStorage.setItem("crm-signed-in-v2", JSON.stringify(signedIn)); }, [signedIn]);

  

  function toast(msg) {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2500);
  }

  function switchAccount(nextRole) {
    const nextUser = accounts[nextRole] || ACCOUNTS[nextRole];

    setRole(nextRole);
    setPage("dashboard");
    setProfileOpen(false);
    setSwitchOpen(false);
    setMobileOpen(false);
    setNotificationsOpen(false);

    toast(`Switched to ${nextRole}: ${nextUser.name}`);
  }

  function openAdd(type) {
    setEditing(null);
    setModal(type);
  }

  function openEdit(type, item) {
    setEditing(item);
    setModal(type);
  }

  function saveRecord(e) {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    data.id = editing?.id || Date.now();

    if ("value" in data) data.value = Number(data.value || 0);
    if (isSales) data.assigned = user.name;

    if (modal === "customer") {
      setCustomers(old => editing
        ? old.map(x => x.id === editing.id ? data : x)
        : [data, ...old]);
    }

    if (modal === "lead") {
      setLeads(old => editing
        ? old.map(x => x.id === editing.id ? data : x)
        : [data, ...old]);
    }

    if (modal === "task") {
      setTasks(old => editing
        ? old.map(x => x.id === editing.id ? data : x)
        : [data, ...old]);
    }

    if (modal === "followup") {
      setFollowups(old => editing
        ? old.map(x => x.id === editing.id ? data : x)
        : [data, ...old]);
    }

    setModal(null);
    setEditing(null);
    toast(editing ? "Record updated" : "Record added");
  }

  function removeRecord(type, id) {
    if (!window.confirm("Delete this record?")) return;

    if (type === "customer") setCustomers(old => old.filter(x => x.id !== id));
    if (type === "lead") setLeads(old => old.filter(x => x.id !== id));
    if (type === "task") setTasks(old => old.filter(x => x.id !== id));
    if (type === "followup") setFollowups(old => old.filter(x => x.id !== id));

    toast("Record deleted");
  }

  function saveAccount(e) {
    e.preventDefault();

    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();

    if (!name || !email) return;

    setAccounts(old => ({
      ...old,
      [role]: { ...old[role], name, email, role }
    }));

    setAccountOpen(false);
    setProfileOpen(false);
    toast("Account details saved");
  }

  function updateTask(task) {
    setTasks(old => old.map(x =>
      x.id === task.id
        ? { ...x, status: x.status === "Completed" ? "Pending" : "Completed" }
        : x
    ));
  }

  function changeStage(id, status) {
    setLeads(old => old.map(x => x.id === id ? { ...x, status } : x));
    toast("Lead stage updated");
  }

  const titles = {
    dashboard: "Dashboard",
    customers: "Customers",
    leads: isSales ? "My Leads" : "Leads",
    followups: isSales ? "My Follow-ups" : "Follow-ups",
    tasks: isSales ? "My Tasks" : "Tasks",
    pipeline: isSales ? "My Pipeline" : "Sales Pipeline",
    reports: "Reports",
    settings: "Settings"
  };

  const pageTitle = titles[page];

  if (!signedIn) {
    return (
      <div className={`login-page ${dark ? "dark" : ""}`}>
        <form
          className="login-card"
          onSubmit={e => {
            e.preventDefault();
            setSignedIn(true);
            toast("Welcome");
          }}
        >
          <div className="brand-mark"><Building2 /></div>
          <h1>Welcome to <span>GreenCRM</span></h1>
          <p>Sign in to manage your customer relationships.</p>
          <label>Email address</label>
          <input type="email" defaultValue={user.email} required />
          <label>Password</label>
          <input type="password" defaultValue="password" required />
          <button className="primary-btn full">Sign in to dashboard</button>
          <small>Demo login · Enter any email and password</small>
        </form>
      </div>
    );
  }

  return (
    <div className={`app-shell ${dark ? "dark" : ""}`} dir={rtl ? "rtl" : "ltr"}>
      {mobileOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "mobile-visible" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Building2 size={22} /></div>
          <div className="brand-copy">
            <strong>Green<span>CRM</span></strong>
            <small>Customer relationship</small>
          </div>
          <button
            className="icon-btn mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navGroups.map(group => (
            <div className="nav-group" key={group.title}>
              <p className="nav-heading">{group.title}</p>

              {group.items.map(item => (
                <button
                  key={item.id}
                  className={`nav-link ${page === item.id ? "active" : ""}`}
                  onClick={() => {
                    setPage(item.id);
                    setMobileOpen(false);
                  }}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                  {item.id === "tasks" && (
                    <small className="nav-count">
                      {visibleTasks.filter(t => t.status !== "Completed").length}
                    </small>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* Static sidebar profile - no dropdown */}
        <div className="sidebar-bottom">
          <div className="profile-mini">
            <div className="avatar">{initials(user.name)}</div>
            <div className="profile-info">
              <strong>{user.name}</strong>
              <small>{role}</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-btn menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu />
            </button>

            <div className="page-heading">
              <h1>{pageTitle}</h1>
              <p>Welcome back, {user.name.split(" ")[0]}.</p>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="notification-wrap">
              <button
                className="icon-btn notification-btn"
                onClick={() => setNotificationsOpen(v => !v)}
                aria-label="Notifications"
              >
                <Bell size={19} />
                <i />
              </button>

              {notificationsOpen && (
                <div className="notification-panel">
                  <strong>Notifications</strong>
                  <p><span className="notification-dot" /> New activity in your CRM</p>
                  <p><span className="notification-dot" /> Follow-up reminder scheduled</p>
                  {isAdmin && (
                    <p><span className="notification-dot" /> Team sales report is ready</p>
                  )}
                  <button onClick={() => setNotificationsOpen(false)}>Close</button>
                </div>
              )}
            </div>

            <button
              className="icon-btn theme-toggle"
              title="Toggle dark mode"
              onClick={() => setDark(v => !v)}
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

           <button
  type="button"
  className="direction-toggle"
  onClick={() => setRtl(previous => !previous)}
  title={rtl ? "Switch to left-to-right layout" : "Switch to right-to-left layout"}
  aria-label={rtl ? "Switch to left-to-right layout" : "Switch to right-to-left layout"}
  aria-pressed={rtl}
>
  {rtl ? "LTR" : "RTL"}
</button>

            {/* Header profile dropdown */}
            <div className="header-account">
              <button
                className="top-profile"
                onClick={() => {
                  setProfileOpen(v => !v);
                  setSwitchOpen(false);
                }}
              >
                <div className="avatar">{initials(user.name)}</div>
                <span className="top-profile-info">
                  <strong>{user.name}</strong>
                  <small>{role}</small>
                </span>
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className="profile-dropdown">
                  <div className="dropdown-user">
                    <div className="avatar">{initials(user.name)}</div>
                    <div>
                      <strong>{user.name}</strong>
                      <small>{role} · {user.email}</small>
                    </div>
                  </div>

                  <div className="dropdown-divider" />

                  <button onClick={() => {
                    setAccountOpen(true);
                    setProfileOpen(false);
                    setSwitchOpen(false);
                  }}>
                    <UserRound size={16} />
                    <span>Account Details</span>
                  </button>

                  <button onClick={() => setSwitchOpen(v => !v)}>
                    <Users size={16} />
                    <span>Switch Account</span>
                    <ChevronDown size={14} />
                  </button>

                  {switchOpen && (
                    <div className="switch-account-options">
                      {Object.keys(ACCOUNTS).map(r => (
                        <button
                          key={r}
                          className={role === r ? "current-role" : ""}
                          onClick={() => switchAccount(r)}
                        >
                          {r}
                          {role === r && <Check size={14} />}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Settings appears in the header dropdown for Sales Executive only */}
                  {isSales && (
                    <button onClick={() => {
                      setPage("settings");
                      setProfileOpen(false);
                      setSwitchOpen(false);
                      setMobileOpen(false);
                    }}>
                      <Settings size={16} />
                      <span>Settings</span>
                    </button>
                  )}

                  <div className="dropdown-divider" />

                  <button
                    className="dropdown-signout"
                    onClick={() => {
                      setSignedIn(false);
                      setProfileOpen(false);
                      setSwitchOpen(false);
                    }}
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <section className="content-area">
          {page === "dashboard" && (
            <Dashboard
              role={role}
              user={user}
              customers={visibleCustomers}
              leads={visibleLeads}
              tasks={visibleTasks}
              followups={visibleFollowups}
              totalValue={totalValue}
              wonValue={wonValue}
              setPage={setPage}
            />
          )}

          {page === "customers" && (
            <Customers
              customers={visibleCustomers}
              isSales={isSales}
              onAdd={() => openAdd("customer")}
              onEdit={x => openEdit("customer", x)}
              onDelete={id => removeRecord("customer", id)}
            />
          )}

          {page === "leads" && (
            <Leads
              leads={visibleLeads}
              isSales={isSales}
              onAdd={() => openAdd("lead")}
              onEdit={x => openEdit("lead", x)}
              onDelete={id => removeRecord("lead", id)}
            />
          )}

          {page === "followups" && (
            <Followups
              items={visibleFollowups}
              isSales={isSales}
              onAdd={() => openAdd("followup")}
              onEdit={x => openEdit("followup", x)}
              onDelete={id => removeRecord("followup", id)}
            />
          )}

          {page === "tasks" && (
            <Tasks
              items={visibleTasks}
              isSales={isSales}
              onAdd={() => openAdd("task")}
              onEdit={x => openEdit("task", x)}
              onDelete={id => removeRecord("task", id)}
              onToggle={updateTask}
            />
          )}

          {page === "pipeline" && (
            <Pipeline leads={visibleLeads} onChange={changeStage} />
          )}

          {page === "reports" && isAdmin && (
            <Reports leads={leads} customers={customers} tasks={tasks} />
          )}

          {/* Both Admin and Sales Executive can access Settings */}
          {page === "settings" && (
            <SettingsPage
              user={user}
              role={role}
              dark={dark}
              setDark={setDark}
              rtl={rtl}
              setRtl={setRtl}
              onSave={saveAccount}
            />
          )}
        </section>

        <footer className="footer">
          <span>© 2026 GreenCRM. All rights reserved.</span>
          <span>Built for better customer relationships</span>
        </footer>
      </main>

      {modal && (
        <RecordModal
          type={modal}
          editing={editing}
          isAdmin={isAdmin}
          user={user}
          onClose={() => {
            setModal(null);
            setEditing(null);
          }}
          onSave={saveRecord}
        />
      )}

      {accountOpen && (
        <AccountModal
          user={user}
          role={role}
          onClose={() => setAccountOpen(false)}
          onSave={saveAccount}
        />
      )}

      {notice && (
        <div className="toast">
          <Check size={17} />
          {notice}
        </div>
      )}
    </div>
  );
}

function Dashboard({
  role, user, customers, leads, tasks, followups,
  totalValue, wonValue, setPage
}) {
  const admin = role === "Admin";
  const stages = ["New", "Contacted", "Qualified", "Proposal", "Won"];

  return (
    <>
      <div className="welcome-banner">
        <div>
          <span className="eyebrow">
            {admin ? "COMPANY OVERVIEW" : "YOUR SALES OVERVIEW"}
          </span>
          <h2>
            {admin
              ? "Build stronger customer relationships."
              : `Welcome, ${user.name.split(" ")[0]}. Let's grow your sales.`}
          </h2>
          <p>
            {admin
              ? "Monitor your customer relationships, team activity and sales performance in one place."
              : "Focus on your assigned customers, leads and upcoming activities."}
          </p>
          <button onClick={() => setPage("leads")}>
            {admin ? "Explore leads" : "Explore my leads"} <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="banner-art"><TrendingUp size={72} /></div>
      </div>

      <div className="stats-grid">
        {admin ? (
          <>
            <Stat title="Total Customers" value={customers.length} icon={Users} tone="green" />
            <Stat title="Total Leads" value={leads.length} icon={Target} tone="purple" />
            <Stat title="Pipeline Value" value={money(totalValue)} icon={TrendingUp} tone="orange" />
            <Stat title="Won Revenue" value={money(wonValue)} icon={BarChart3} tone="blue" />
          </>
        ) : (
          <>
            <Stat title="My Customers" value={customers.length} icon={Users} tone="green" />
            <Stat title="My Leads" value={leads.length} icon={Target} tone="purple" />
            <Stat title="My Pipeline" value={money(totalValue)} icon={TrendingUp} tone="orange" />
            <Stat title="My Won Revenue" value={money(wonValue)} icon={BarChart3} tone="blue" />
          </>
        )}
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <PanelHead
            title="Sales pipeline"
            sub="Lead distribution by stage"
            action="View pipeline"
            onClick={() => setPage("pipeline")}
          />
          <div className="pipeline-bars">
            {stages.map(s => {
              const n = leads.filter(x => x.status === s).length;
              return (
                <div className="pipeline-row" key={s}>
                  <div><span>{s}</span><strong>{n}</strong></div>
                  <div className="progress-track">
                    <i style={{ width: `${leads.length ? n / leads.length * 100 : 0}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="panel">
          <PanelHead
            title={admin ? "Team follow-ups" : "My follow-ups"}
            sub="Upcoming conversations"
            action="View all"
            onClick={() => setPage("followups")}
          />
          <div className="mini-list">
            {followups.filter(x => x.status !== "Completed").slice(0, 4).map(x => (
              <Mini
                key={x.id}
                icon={<CalendarDays size={17} />}
                title={x.lead}
                detail={`${x.date} · ${x.time}`}
                tag={x.type}
              />
            ))}
            {!followups.some(x => x.status !== "Completed") && (
              <p className="empty-cell">No upcoming follow-ups.</p>
            )}
          </div>
        </section>

        <section className="panel">
          <PanelHead
            title={admin ? "Recent leads" : "My recent leads"}
            sub="Latest opportunities"
            action="View all"
            onClick={() => setPage("leads")}
          />
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>COMPANY</th>
                  <th>ASSIGNED TO</th>
                  <th>VALUE</th>
                  <th>STAGE</th>
                </tr>
              </thead>
              <tbody>
                {leads.slice(0, 5).map(x => (
                  <tr key={x.id}>
                    <td><strong>{x.name}</strong><small>{x.contact}</small></td>
                    <td>{x.assigned}</td>
                    <td>{money(x.value)}</td>
                    <td><span className={`status-pill ${x.status.toLowerCase()}`}>{x.status}</span></td>
                  </tr>
                ))}
                {!leads.length && (
                  <tr><td colSpan="4" className="empty-cell">No leads assigned.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <PanelHead
            title={admin ? "Team tasks" : "My tasks"}
            sub="Work to complete"
            action="View tasks"
            onClick={() => setPage("tasks")}
          />
          <div className="mini-list">
            {tasks.slice(0, 4).map(x => (
              <Mini
                key={x.id}
                icon={<CheckSquare size={16} />}
                title={x.title}
                detail={`Due ${x.due}`}
                tag={x.status}
              />
            ))}
            {!tasks.length && <p className="empty-cell">No tasks assigned.</p>}
          </div>
        </section>
      </div>
    </>
  );
}

function Stat({ title, value, icon: Icon, tone }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
      </div>
      <h2>{value}</h2>
      <div className="stat-bottom">Current account data</div>
    </div>
  );
}

function PanelHead({ title, sub, action, onClick }) {
  return (
    <div className="panel-heading">
      <div><h3>{title}</h3><p>{sub}</p></div>
      {action && (
        <button className="text-btn" onClick={onClick}>
          {action} <ArrowUpRight size={14} />
        </button>
      )}
    </div>
  );
}

function Mini({ icon, title, detail, tag }) {
  return (
    <div className="mini-item">
      <div className="mini-icon">{icon}</div>
      <div className="mini-copy"><strong>{title}</strong><small>{detail}</small></div>
      <span className="status-pill">{tag}</span>
    </div>
  );
}

function SectionTitle({ title, subtitle, action, onAction }) {
  return (
    <div className="section-title">
      <div><h2>{title}</h2><p>{subtitle}</p></div>
      {action && (
        <button className="primary-btn" onClick={onAction}>
          <Plus size={16} />{action}
        </button>
      )}
    </div>
  );
}

function DataTable({ columns, children, empty }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{columns.map(c => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {children || (
            <tr><td colSpan={columns.length} className="empty-cell">{empty}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function RowActions({ onEdit, onDelete }) {
  return (
    <div className="row-actions">
      <button title="Edit" onClick={onEdit}><Pencil size={14} /></button>
      <button title="Delete" onClick={onDelete}><Trash2 size={14} /></button>
    </div>
  );
}

function Customers({ customers, isSales, onAdd, onEdit, onDelete }) {
  return (
    <>
      <SectionTitle
        title={isSales ? "My Customers" : "Customers"}
        subtitle={isSales ? "Customers assigned to your account." : "Manage your customer database and relationships."}
        action="Add customer"
        onAction={onAdd}
      />
      <div className="panel table-panel">
        <div className="table-toolbar">
          <strong>{isSales ? "My customer list" : "All customers"} <span className="count-badge">{customers.length}</span></strong>
          <span className="muted"><Filter size={14} /> Customer directory</span>
        </div>
        <DataTable
          columns={["CUSTOMER", "CONTACT", "EMAIL", "PHONE", "LOCATION", "VALUE", "ASSIGNED TO", "STATUS", "ACTIONS"]}
          empty="No customers assigned to this account."
        >
          {customers.map(c => (
            <tr key={c.id}>
              <td><strong>{c.name}</strong></td>
              <td>{c.contact}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.location}</td>
              <td>{money(c.value)}</td>
              <td>{c.assigned}</td>
              <td><span className={`status-pill ${c.status.toLowerCase()}`}>{c.status}</span></td>
              <td><RowActions onEdit={() => onEdit(c)} onDelete={() => onDelete(c.id)} /></td>
            </tr>
          ))}
        </DataTable>
      </div>
    </>
  );
}

function Leads({ leads, isSales, onAdd, onEdit, onDelete }) {
  return (
    <>
      <SectionTitle
        title={isSales ? "My Leads" : "Leads"}
        subtitle={isSales ? "Track and update opportunities assigned to you." : "Capture, qualify and convert potential customers."}
        action="Add lead"
        onAction={onAdd}
      />
      <div className="quick-stats">
        <Quick label="Total leads" value={leads.length} />
        <Quick label="New leads" value={leads.filter(x => x.status === "New").length} />
        <Quick label="Qualified" value={leads.filter(x => x.status === "Qualified").length} />
        <Quick label="Won" value={leads.filter(x => x.status === "Won").length} />
      </div>
      <div className="panel table-panel">
        <div className="table-toolbar">
          <strong>{isSales ? "Your opportunities" : "All leads"} <span className="count-badge">{leads.length}</span></strong>
          <span className="muted">Lead management</span>
        </div>
        <DataTable
          columns={["COMPANY", "CONTACT", "SOURCE", "VALUE", "ASSIGNED TO", "PRIORITY", "STAGE", "ACTIONS"]}
          empty="No leads assigned to this account."
        >
          {leads.map(x => (
            <tr key={x.id}>
              <td><strong>{x.name}</strong><small>{x.email}</small></td>
              <td>{x.contact}</td>
              <td>{x.source}</td>
              <td>{money(x.value)}</td>
              <td>{x.assigned}</td>
              <td><span className={`priority ${x.priority.toLowerCase()}`}>{x.priority}</span></td>
              <td><span className={`status-pill ${x.status.toLowerCase()}`}>{x.status}</span></td>
              <td><RowActions onEdit={() => onEdit(x)} onDelete={() => onDelete(x.id)} /></td>
            </tr>
          ))}
        </DataTable>
      </div>
    </>
  );
}

function Quick({ label, value }) {
  return <div><span>{label}</span><strong>{value}</strong></div>;
}

function Followups({ items, isSales, onAdd, onEdit, onDelete }) {
  return (
    <>
      <SectionTitle
        title={isSales ? "My Follow-ups" : "Follow-ups"}
        subtitle="Schedule calls, emails and meetings with your leads."
        action="Schedule follow-up"
        onAction={onAdd}
      />
      <div className="quick-stats">
        <Quick label="Total" value={items.length} />
        <Quick label="Upcoming" value={items.filter(x => x.status === "Upcoming").length} />
        <Quick label="Completed" value={items.filter(x => x.status === "Completed").length} />
        <Quick label="Assigned to me" value={items.filter(x => x.assigned === "Rahul Verma" || x.assigned === "Srivani Racha").length} />
      </div>
      <div className="panel table-panel">
        <div className="table-toolbar">
          <strong>{isSales ? "My follow-up schedule" : "Team follow-up schedule"}</strong>
          <span className="muted"><Clock size={14} /> Reminders and activities</span>
        </div>
        <DataTable
          columns={["LEAD / CUSTOMER", "TYPE", "DATE", "TIME", "ASSIGNED TO", "NOTES", "STATUS", "ACTIONS"]}
          empty="No follow-ups for this account."
        >
          {items.map(x => (
            <tr key={x.id}>
              <td><strong>{x.lead}</strong></td>
              <td>{x.type}</td>
              <td>{x.date}</td>
              <td>{x.time}</td>
              <td>{x.assigned}</td>
              <td>{x.notes}</td>
              <td><span className={`status-pill ${x.status.toLowerCase()}`}>{x.status}</span></td>
              <td><RowActions onEdit={() => onEdit(x)} onDelete={() => onDelete(x.id)} /></td>
            </tr>
          ))}
        </DataTable>
      </div>
    </>
  );
}

function Tasks({ items, isSales, onAdd, onEdit, onDelete, onToggle }) {
  return (
    <>
      <SectionTitle
        title={isSales ? "My Tasks" : "Tasks"}
        subtitle="Organize work, set priorities and track completion."
        action="Create task"
        onAction={onAdd}
      />
      <div className="quick-stats">
        <Quick label="All tasks" value={items.length} />
        <Quick label="Pending" value={items.filter(x => x.status === "Pending").length} />
        <Quick label="In progress" value={items.filter(x => x.status === "In Progress").length} />
        <Quick label="Completed" value={items.filter(x => x.status === "Completed").length} />
      </div>
      <div className="panel table-panel">
        <div className="table-toolbar">
          <strong>{isSales ? "My task list" : "Team task list"}</strong>
          <span className="muted"><ListTodo size={14} /> Activities</span>
        </div>
        <DataTable
          columns={["TASK", "RELATED TO", "ASSIGNED TO", "DUE DATE", "PRIORITY", "STATUS", "ACTIONS"]}
          empty="No tasks assigned to this account."
        >
          {items.map(x => (
            <tr key={x.id}>
              <td><strong>{x.title}</strong></td>
              <td>{x.related}</td>
              <td>{x.assigned}</td>
              <td>{x.due}</td>
              <td><span className={`priority ${x.priority.toLowerCase()}`}>{x.priority}</span></td>
              <td>
                <button
                  className={`status-pill task-status ${x.status.toLowerCase().replace(" ", "-")}`}
                  onClick={() => onToggle(x)}
                >
                  {x.status} <Check size={12} />
                </button>
              </td>
              <td><RowActions onEdit={() => onEdit(x)} onDelete={() => onDelete(x.id)} /></td>
            </tr>
          ))}
        </DataTable>
      </div>
    </>
  );
}

function Pipeline({ leads, onChange }) {
  const stages = ["New", "Contacted", "Qualified", "Proposal", "Won"];

  return (
    <>
      <SectionTitle
        title="Sales Pipeline"
        subtitle="Move opportunities through your sales process."
      />
      <div className="pipeline-board">
        {stages.map(stage => {
          const group = leads.filter(x => x.status === stage);

          return (
            <div className="pipeline-column" key={stage}>
              <div className="column-heading"><span>{stage}</span><b>{group.length}</b></div>
              <div className="column-value">
                {money(group.reduce((s, x) => s + Number(x.value || 0), 0))}
              </div>

              {group.map(x => (
                <div className="lead-card" key={x.id}>
                  <div className="lead-card-top">
                    <strong>{x.name}</strong>
                    <span className={`priority ${x.priority.toLowerCase()}`}>{x.priority}</span>
                  </div>
                  <p>{x.contact}</p>
                  <div className="lead-card-value">{money(x.value)}</div>
                  <small>Assigned: {x.assigned}</small>
                  <select value={x.status} onChange={e => onChange(x.id, e.target.value)}>
                    {stages.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              ))}

              {!group.length && <div className="column-empty">No opportunities</div>}
            </div>
          );
        })}
      </div>
    </>
  );
}

function Reports({ leads, customers, tasks }) {
  const stages = ["New", "Contacted", "Qualified", "Proposal", "Won"];
  const total = leads.reduce((s, x) => s + Number(x.value || 0), 0);
  const won = leads
    .filter(x => x.status === "Won")
    .reduce((s, x) => s + Number(x.value || 0), 0);

  function exportCSV() {
    const rows = [
      ["Company", "Contact", "Stage", "Value", "Assigned"],
      ...leads.map(x => [x.name, x.contact, x.status, x.value, x.assigned])
    ];

    const csv = rows
      .map(row => row.map(v => `"${String(v ?? "").replaceAll('"', '""')}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "greencrm-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <SectionTitle
        title="Reports & Analytics"
        subtitle="Company-wide sales performance and team activity."
      />

      <div className="stats-grid">
        <Stat title="Pipeline value" value={money(total)} icon={TrendingUp} tone="green" />
        <Stat title="Won revenue" value={money(won)} icon={BarChart3} tone="blue" />
        <Stat title="Customers" value={customers.length} icon={Users} tone="purple" />
        <Stat title="Completed tasks" value={tasks.filter(x => x.status === "Completed").length} icon={CheckSquare} tone="orange" />
      </div>

      <div className="panel report-panel">
        <PanelHead title="Lead conversion overview" sub="Current lead distribution" />

        <div className="report-bars">
          {stages.map(s => {
            const n = leads.filter(x => x.status === s).length;

            return (
              <div className="report-bar-row" key={s}>
                <span>{s}</span>
                <div className="report-track">
                  <i style={{ width: `${leads.length ? n / leads.length * 100 : 0}%` }} />
                </div>
                <strong>{n}</strong>
              </div>
            );
          })}
        </div>

        <div className="summary-lines">
          <div><span>Open pipeline</span><strong>{money(total - won)}</strong></div>
          <div><span>Won revenue</span><strong>{money(won)}</strong></div>
          <div><span>Total leads</span><strong>{leads.length}</strong></div>
        </div>
      </div>

      <button className="secondary-btn export-btn" onClick={exportCSV}>
        <Download size={16} /> Export leads report
      </button>
    </>
  );
}

function SettingsPage({ user, role, dark, setDark, rtl, setRtl, onSave }) {
  return (
    <>
      <SectionTitle
        title="Settings"
        subtitle="Manage your account and display preferences."
      />

      <div className="settings-grid">
        <section className="panel settings-panel">
          <div className="settings-heading">
            <CircleUserRound />
            <div>
              <h3>{role} account</h3>
              <p>Update your account details</p>
            </div>
          </div>

          <form onSubmit={onSave}>
            <label>Full name</label>
            <input name="name" defaultValue={user.name} required />
            <label>Email address</label>
            <input name="email" type="email" defaultValue={user.email} required />
            <button className="primary-btn">Save account details</button>
          </form>
        </section>

        <section className="panel settings-panel">
          <div className="settings-heading">
            <Settings />
            <div><h3>Preferences</h3><p>Customize the dashboard</p></div>
          </div>

          <Preference
            label="Dark mode"
            detail="Use a darker interface"
            active={dark}
            onClick={() => setDark(!dark)}
          />

         <div className="preference-row">
  <div>
    <strong>Text direction</strong>
    <small>Switch page direction</small>
  </div>

  <button
  type="button"
  className="direction-toggle"
  onClick={() => setRtl(previous => !previous)}
  title={rtl ? "Switch to left-to-right layout" : "Switch to right-to-left layout"}
  aria-label={rtl ? "Switch to left-to-right layout" : "Switch to right-to-left layout"}
  aria-pressed={rtl}
>
  {rtl ? "LTR" : "RTL"}
</button>
</div>

          <div className="preference-row">
            <div><strong>Workspace status</strong><small>GreenCRM company account</small></div>
            <span className="status-pill active">Active</span>
          </div>
        </section>
      </div>
    </>
  );
}

function Preference({ label, detail, active, onClick }) {
  return (
    <div className="preference-row">
      <div><strong>{label}</strong><small>{detail}</small></div>
      <button className={`switch ${active ? "on" : ""}`} onClick={onClick}>
        <i />
      </button>
    </div>
  );
}

function AccountModal({ user, role, onClose, onSave }) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form className="record-modal account-modal" onSubmit={onSave}>
        <div className="modal-heading">
          <div>
            <h2>Account details</h2>
            <p>Update this account's profile information.</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose}><X /></button>
        </div>

        <div className="modal-fields one-column">
          <label>Full name<input name="name" defaultValue={user.name} required /></label>
          <label>Email address<input name="email" type="email" defaultValue={user.email} required /></label>
          <label>Account role<input value={role} readOnly /></label>
        </div>

        <div className="modal-actions">
          <button type="button" className="secondary-btn" onClick={onClose}>Cancel</button>
          <button className="primary-btn"><Check size={15} /> Save changes</button>
        </div>
      </form>
    </div>
  );
}

function RecordModal({ type, editing, isAdmin, user, onClose, onSave }) {
  const definitions = {
    customer: {
      title: "Customer",
      fields: [
        ["name", "Company name", "text"],
        ["contact", "Contact person", "text"],
        ["email", "Email address", "email"],
        ["phone", "Phone number", "text"],
        ["location", "Location", "text"],
        ["value", "Customer value (₹)", "number"],
        ["assigned", "Assigned to", "select", ["Srivani Racha", "Rahul Verma"]],
        ["status", "Status", "select", ["Active", "Inactive"]]
      ]
    },
    lead: {
      title: "Lead",
      fields: [
        ["name", "Company name", "text"],
        ["contact", "Contact person", "text"],
        ["email", "Email address", "email"],
        ["phone", "Phone number", "text"],
        ["source", "Lead source", "select", ["Website", "Referral", "Social Media", "Campaign", "Other"]],
        ["value", "Estimated value (₹)", "number"],
        ["assigned", "Assigned to", "select", ["Srivani Racha", "Rahul Verma"]],
        ["priority", "Priority", "select", ["Low", "Medium", "High"]],
        ["status", "Lead stage", "select", ["New", "Contacted", "Qualified", "Proposal", "Won"]]
      ]
    },
    task: {
      title: "Task",
      fields: [
        ["title", "Task title", "text"],
        ["related", "Related customer / lead", "text"],
        ["assigned", "Assigned to", "select", ["Srivani Racha", "Rahul Verma"]],
        ["due", "Due date", "date"],
        ["priority", "Priority", "select", ["Low", "Medium", "High"]],
        ["status", "Status", "select", ["Pending", "In Progress", "Completed"]]
      ]
    },
    followup: {
      title: "Follow-up",
      fields: [
        ["lead", "Lead / customer", "text"],
        ["type", "Follow-up type", "select", ["Phone Call", "Email", "Meeting"]],
        ["date", "Date", "date"],
        ["time", "Time", "time"],
        ["assigned", "Assigned to", "select", ["Srivani Racha", "Rahul Verma"]],
        ["notes", "Notes", "text"],
        ["status", "Status", "select", ["Upcoming", "Completed"]]
      ]
    }
  };

  const config = definitions[type];

  return (
    <div
      className="modal-backdrop"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form className="record-modal" onSubmit={onSave}>
        <div className="modal-heading">
          <div>
            <h2>{editing ? "Edit" : "Add"} {config.title}</h2>
            <p>Enter the details for this record.</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose}><X /></button>
        </div>

        <div className="modal-fields">
          {config.fields.map(([key, label, kind, options]) => (
            <label key={key}>
              {label}

              {kind === "select" ? (
                <select
                  name={key}
                  defaultValue={
                    key === "assigned"
                      ? (editing?.[key] || user.name)
                      : (editing?.[key] || options[0])
                  }
                  disabled={!isAdmin && key === "assigned"}
                >
                  {(key === "assigned" && !isAdmin ? [user.name] : options).map(v => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              ) : (
                <input
                  name={key}
                  type={kind}
                  defaultValue={
                    editing?.[key] ??
                    (key === "date" || key === "due" ? "2026-11-26" : "")
                  }
                  required={["name", "title", "lead", "email"].includes(key)}
                />
              )}
            </label>
          ))}
        </div>

        <div className="modal-actions">
          <button type="button" className="secondary-btn" onClick={onClose}>Cancel</button>
          <button className="primary-btn">
            <Check size={15} />
            {editing ? "Save changes" : "Create record"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;
