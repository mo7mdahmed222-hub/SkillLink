import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search, Bell, Coins, ChevronDown, UserRound, Settings, LogOut } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import "./Header.css";

const pageInfo = {
  "/dashboard": ["Dashboard", "Welcome back! Here's what's happening today."],
  "/client-dashboard": ["Client Dashboard", "Welcome back! Here's your project overview."],
  "/profile": ["My Profile", "Manage your personal information and skills."],
  "/jobs": ["Browse Jobs", "Discover opportunities that match your skills."],
  "/applications": ["My Applications", "Track the status of your job applications."],
  "/saved-jobs": ["Saved Jobs", "Your bookmarked opportunities in one place."],
  "/tokens": ["Token Wallet", "Manage your tokens and transactions."],
  "/messages": ["Messages", "Stay connected with your clients and freelancers."],
  "/ai-assistant": ["AI Assistant", "Get help with your freelance journey."],
  "/settings": ["Settings", "Manage your account preferences."]
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useStore();

  const [title, description] = pageInfo[location.pathname] || [
    "SkillLink",
    "Welcome to SkillLink."
  ];

  const fullName = user?.fullName || "Mohamed Ahmed";
  const initials = fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    function handleOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  function handleLogout() {
    if (window.confirm("Are you sure you want to log out?")) {
      setMenuOpen(false);
      navigate("/login", { replace: true });
    }
  }

  return (
    <header className="top-header">
      <div className="header-title">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="header-actions">
        <div className="header-search">
          <Search size={18} />
          <input type="text" placeholder="Search anything..." />
        </div>

        <button className="notification-btn" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="token-balance">
          <Coins size={19} />
          <span>{user?.tokens ?? 250} Tokens</span>
        </div>

        <div className="header-profile-wrapper" ref={menuRef}>
          <button
            className="header-profile"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Open profile menu"
          >
            <div className="header-avatar">{initials}</div>
            <ChevronDown size={16} />
          </button>

          {menuOpen && (
            <div className="profile-dropdown">
              <div className="profile-dropdown-user">
                <div className="header-avatar">{initials}</div>
                <div>
                  <strong>{fullName}</strong>
                  <span>{user?.role || "Freelancer"}</span>
                </div>
              </div>

              <div className="profile-dropdown-divider"></div>

              <button onClick={() => { setMenuOpen(false); navigate("/profile"); }}>
                <UserRound size={17} />
                <span>My Profile</span>
              </button>

              <button onClick={() => { setMenuOpen(false); navigate("/settings"); }}>
                <Settings size={17} />
                <span>Settings</span>
              </button>

              <div className="profile-dropdown-divider"></div>

              <button className="dropdown-logout" onClick={handleLogout}>
                <LogOut size={17} />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
