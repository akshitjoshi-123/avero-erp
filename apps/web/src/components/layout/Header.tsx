import {
  Search,
  Bell,
  ChevronDown,
  Command,
} from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle: string;
}

function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="dashboard-header">
      <div className="header-title">
        <span className="header-breadcrumb">AVERO / WORKSPACE</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="header-actions">
        <div className="header-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search anything..."
            aria-label="Search anything"
          />
          <kbd>
            <Command size={11} /> K
          </kbd>
        </div>

        <button
          className="header-icon-button"
          type="button"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="header-profile">
          <div className="profile-avatar">AJ</div>
          <div className="profile-info">
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Header;
