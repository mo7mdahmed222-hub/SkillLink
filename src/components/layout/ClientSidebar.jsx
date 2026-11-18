import "./ClientSidebar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, MessageCircle, Settings, LogOut, Zap } from "lucide-react";

export default function ClientSidebar() {
  const navigate = useNavigate();

  function handleLogout() {
    if (window.confirm("Are you sure you want to log out?")) {
      navigate("/login", { replace: true });
    }
  }

  return (
    <aside className="client-sidebar">
      <div className="client-sidebar-logo">
        <div className="client-logo-icon"><Zap size={23} fill="white" /></div>
        <span>SkillLink</span>
      </div>

      <div className="client-sidebar-section">CLIENT WORKSPACE</div>

      <nav className="client-sidebar-nav">
        <NavLink to="/client-dashboard" className={({ isActive }) => `client-sidebar-link ${isActive ? "active" : ""}`}>
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/messages" className="client-sidebar-link">
          <MessageCircle size={19} />
          <span>Messages</span>
        </NavLink>
      </nav>

      <div className="client-sidebar-bottom">
        <NavLink to="/settings" className="client-sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <button className="client-sidebar-link client-logout" onClick={handleLogout}>
          <LogOut size={19} />
          <span>Log Out</span>
        </button>

        <div className="client-sidebar-user">
          <div className="client-user-avatar">MA</div>
          <div className="client-user-info">
            <strong>Mohamed Ahmed</strong>
            <span>Client</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
