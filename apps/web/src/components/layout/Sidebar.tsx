import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  Truck,
  Users,
  Building2,
  Wallet,
  BarChart3,
  Settings,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";

interface SidebarProps {
  activeItem: string;
  onNavigate: (item: string) => void;
}

interface NavItem {
  label: string;
  icon: LucideIcon;
}

const mainNavigation: NavItem[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Inventory", icon: Package },
  { label: "Warehouses", icon: Warehouse },
  { label: "Procurement", icon: ShoppingCart },
  { label: "Sales & Orders", icon: Truck },
];

const businessNavigation: NavItem[] = [
  { label: "Customers", icon: Users },
  { label: "Suppliers", icon: Building2 },
  { label: "Finance", icon: Wallet },
  { label: "Reports", icon: BarChart3 },
];

function Sidebar({ activeItem, onNavigate }: SidebarProps) {
  const renderNavigation = (items: NavItem[]) =>
    items.map(({ label, icon: Icon }) => (
      <button
        key={label}
        className={`sidebar-link ${
          activeItem === label ? "active" : ""
        }`}
        onClick={() => onNavigate(label)}
      >
        <Icon size={19} strokeWidth={1.8} />
        <span>{label}</span>
      </button>
    ));

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">A</div>
        <div className="brand-info">
          <h2>AVERO</h2>
          <span>ENTERPRISE</span>
        </div>
      </div>

      <div className="workspace-switcher">
        <div className="workspace-icon">
          <Building2 size={18} />
        </div>
        <div className="workspace-info">
          <span>WORKSPACE</span>
          <strong>My Organization</strong>
        </div>
      </div>

      <nav className="sidebar-navigation">
        <div className="nav-section">
          <span className="nav-heading">WORKSPACE</span>
          {renderNavigation(mainNavigation)}
        </div>

        <div className="nav-section">
          <span className="nav-heading">MANAGEMENT</span>
          {renderNavigation(businessNavigation)}
        </div>
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`sidebar-link ${
            activeItem === "Tasks" ? "active" : ""
          }`}
          onClick={() => onNavigate("Tasks")}
        >
          <ClipboardList size={19} strokeWidth={1.8} />
          <span>Tasks</span>
        </button>

        <button
          className={`sidebar-link ${
            activeItem === "Settings" ? "active" : ""
          }`}
          onClick={() => onNavigate("Settings")}
        >
          <Settings size={19} strokeWidth={1.8} />
          <span>Settings</span>
        </button>

        <div className="sidebar-divider" />

        <div className="sidebar-version">
          <span>AVERO ERP</span>
          <span>Version 1.0.0</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
