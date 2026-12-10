import {
  Warehouse,
  MapPin,
  Package,
  Users,
  Plus,
  MoreHorizontal,
  ArrowUpRight,
  Building2,
} from "lucide-react";

const warehouses = [
  {
    id: "WH-001",
    name: "Central Distribution Center",
    location: "Delhi, India",
    manager: "Rahul Sharma",
    products: 1240,
    capacity: 82,
    status: "Operational",
  },
  {
    id: "WH-002",
    name: "North Regional Warehouse",
    location: "Chandigarh, India",
    manager: "Amit Verma",
    products: 860,
    capacity: 64,
    status: "Operational",
  },
  {
    id: "WH-003",
    name: "West Storage Facility",
    location: "Mumbai, India",
    manager: "Priya Mehta",
    products: 520,
    capacity: 94,
    status: "Near Capacity",
  },
  {
    id: "WH-004",
    name: "South Distribution Hub",
    location: "Bengaluru, India",
    manager: "Karan Singh",
    products: 0,
    capacity: 0,
    status: "Inactive",
  },
];

function Warehouses() {
  return (
    <div className="module-content">
      <section className="module-heading">
        <div>
          <span className="section-eyebrow">WAREHOUSE MANAGEMENT</span>
          <h2>Warehouses</h2>
          <p>Monitor storage facilities, inventory distribution and capacity.</p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Add Warehouse
        </button>
      </section>

      <section className="warehouse-stats">
        <div className="warehouse-stat-card">
          <div className="inventory-stat-icon blue">
            <Warehouse size={20} />
          </div>
          <span>Total Warehouses</span>
          <strong>4</strong>
          <small>Across 4 locations</small>
        </div>

        <div className="warehouse-stat-card">
          <div className="inventory-stat-icon green">
            <Building2 size={20} />
          </div>
          <span>Operational</span>
          <strong>3</strong>
          <small>Currently active</small>
        </div>

        <div className="warehouse-stat-card">
          <div className="inventory-stat-icon orange">
            <Package size={20} />
          </div>
          <span>Total Products</span>
          <strong>2,620</strong>
          <small>Across all warehouses</small>
        </div>

        <div className="warehouse-stat-card">
          <div className="inventory-stat-icon blue">
            <Users size={20} />
          </div>
          <span>Warehouse Managers</span>
          <strong>4</strong>
          <small>Assigned managers</small>
        </div>
      </section>

      <section className="warehouse-overview-panel">
        <div className="product-toolbar">
          <div>
            <h3>Warehouse Locations</h3>
            <p>Overview of all registered storage facilities.</p>
          </div>
          <button className="secondary-button">
            View Reports <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="warehouse-grid">
          {warehouses.map((warehouse) => (
            <article className="warehouse-card" key={warehouse.id}>
              <div className="warehouse-card-top">
                <div className="warehouse-card-icon">
                  <Warehouse size={22} />
                </div>
                <button
                  className="table-action-button"
                  aria-label={`More options for ${warehouse.name}`}
                >
                  <MoreHorizontal size={19} />
                </button>
              </div>

              <span className="warehouse-id">{warehouse.id}</span>
              <h3>{warehouse.name}</h3>

              <div className="warehouse-location">
                <MapPin size={14} />
                {warehouse.location}
              </div>

              <div className="warehouse-card-divider" />

              <div className="warehouse-metrics">
                <div>
                  <span>Products stored</span>
                  <strong>{warehouse.products.toLocaleString("en-IN")}</strong>
                </div>
                <div>
                  <span>Capacity used</span>
                  <strong>{warehouse.capacity}%</strong>
                </div>
              </div>

              <div className="warehouse-capacity-track">
                <div
                  className={`warehouse-capacity-fill ${
                    warehouse.capacity >= 90 ? "capacity-warning" : ""
                  }`}
                  style={{ width: `${warehouse.capacity}%` }}
                />
              </div>

              <div className="warehouse-card-bottom">
                <div className="warehouse-manager">
                  <div className="manager-avatar">
                    {warehouse.manager
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                  <div>
                    <span>Warehouse manager</span>
                    <strong>{warehouse.manager}</strong>
                  </div>
                </div>

                <span
                  className={`warehouse-status ${warehouse.status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {warehouse.status}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <p className="demo-notice">
        Warehouse preview · Sample data for demonstration purposes
      </p>
    </div>
  );
}

export default Warehouses;
