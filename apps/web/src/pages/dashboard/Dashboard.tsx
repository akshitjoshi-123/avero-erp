import {
  Package,
  Wallet,
  ShoppingCart,
  TrendingUp,
  Plus,
  ArrowRight,
  Clock,
  CircleCheck,
  AlertTriangle,
} from "lucide-react";

import StatCard from "../../components/ui/StatCard";

function Dashboard() {
  return (
    <div className="dashboard-content">
      <section className="welcome-section">
        <div>
          <span className="section-eyebrow">BUSINESS OVERVIEW</span>
          <h2>Good morning, Admin.</h2>
          <p>Here is what's happening with your business today.</p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Create new
        </button>
      </section>

      <section className="stats-grid">
        <StatCard
          title="Total Products"
          value="2,450"
          change="+12.8%"
          positive={true}
          icon={Package}
          description="vs. last month"
        />

        <StatCard
          title="Inventory Value"
          value="?48.2L"
          change="+8.2%"
          positive={true}
          icon={Wallet}
          description="vs. last month"
        />

        <StatCard
          title="Pending Orders"
          value="128"
          change="-4.5%"
          positive={true}
          icon={ShoppingCart}
          description="vs. last month"
        />

        <StatCard
          title="Total Revenue"
          value="?12.8L"
          change="+18.6%"
          positive={true}
          icon={TrendingUp}
          description="vs. last month"
        />
      </section>

      <section className="dashboard-panels">
        <div className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h3>Recent Activity</h3>
              <p>Latest updates across your workspace</p>
            </div>
            <button className="text-button">
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon success">
                <CircleCheck size={18} />
              </div>
              <div className="activity-details">
                <strong>Purchase order received</strong>
                <span>PO-2026-0048 · ABC Suppliers</span>
              </div>
              <span className="activity-time">
                <Clock size={13} /> 10 min ago
              </span>
            </div>

            <div className="activity-item">
              <div className="activity-icon info">
                <ShoppingCart size={18} />
              </div>
              <div className="activity-details">
                <strong>New sales order created</strong>
                <span>SO-2026-0124 · Global Traders</span>
              </div>
              <span className="activity-time">
                <Clock size={13} /> 35 min ago
              </span>
            </div>

            <div className="activity-item">
              <div className="activity-icon warning">
                <AlertTriangle size={18} />
              </div>
              <div className="activity-details">
                <strong>Low stock alert</strong>
                <span>Wireless Keyboard · SKU-2048</span>
              </div>
              <span className="activity-time">
                <Clock size={13} /> 1 hour ago
              </span>
            </div>
          </div>
        </div>

        <div className="dashboard-panel inventory-panel">
          <div className="panel-header">
            <div>
              <h3>Inventory Overview</h3>
              <p>Stock distribution by status</p>
            </div>
            <button className="more-button" aria-label="More options">
              ...
            </button>
          </div>

          <div className="inventory-total">
            <strong>2,450</strong>
            <span>Total products</span>
          </div>

          <div className="inventory-progress">
            <div className="progress-track">
              <div className="progress-segment in-stock" />
              <div className="progress-segment low-stock" />
              <div className="progress-segment out-stock" />
            </div>
          </div>

          <div className="inventory-legend">
            <div>
              <span className="legend-dot in-stock-dot" />
              <span>In stock</span>
              <strong>1,980</strong>
            </div>
            <div>
              <span className="legend-dot low-stock-dot" />
              <span>Low stock</span>
              <strong>340</strong>
            </div>
            <div>
              <span className="legend-dot out-stock-dot" />
              <span>Out of stock</span>
              <strong>130</strong>
            </div>
          </div>
        </div>
      </section>

      <p className="demo-notice">
        Dashboard preview · Sample data for demonstration purposes
      </p>
    </div>
  );
}

export default Dashboard;
