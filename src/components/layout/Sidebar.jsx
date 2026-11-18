import "./Sidebar.css";
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  UserRound,
  BriefcaseBusiness,
  FileText,
  Bookmark,
  Coins,
  MessageCircle,
  Bot,
  Settings,
  LogOut,
  Zap
} from 'lucide-react';

const menuItems = [
  { title: 'Client Dashboard', path: '/client-dashboard', icon: LayoutDashboard },
  { title: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { title: 'My Profile', path: '/profile', icon: UserRound },
  { title: 'Browse Jobs', path: '/jobs', icon: BriefcaseBusiness },
  { title: 'My Applications', path: '/applications', icon: FileText },
  { title: 'Saved Jobs', path: '/saved-jobs', icon: Bookmark },
  { title: 'Token Store', path: '/tokens', icon: Coins },
  { title: 'Messages', path: '/messages', icon: MessageCircle },
  { title: 'AI Assistant', path: '/ai-assistant', icon: Bot },
];

export default function Sidebar({ isOpen = false, onClose = () => {} }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmed = window.confirm('Are you sure you want to log out?');

    if (confirmed) {
      navigate('/login', { replace: true });
    }
  };

  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Zap size={23} fill="white" />
        </div>
        <span>SkillLink</span>
      </div>

      <div className="sidebar-section-title">WORKSPACE</div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={19} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="sidebar-link" onClick={onClose}>
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <button type="button" className="sidebar-link logout-link" onClick={() => { onClose(); handleLogout(); }}>
          <LogOut size={19} />
          <span>Log Out</span>
        </button>

        <div className="sidebar-user">
          <div className="user-avatar">MA</div>
          <div className="user-info">
            <strong>Mohamed Ahmed</strong>
            <span>Freelancer</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
