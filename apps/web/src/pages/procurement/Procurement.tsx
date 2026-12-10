import {
  ShoppingCart,
  Clock,
  CircleCheck,
  Truck,
  Plus,
  Search,
  Download,
  MoreHorizontal,
  ArrowUpRight,
} from "lucide-react";

const purchaseOrders = [
  {
    id: "PO-2026-0048",
    supplier: "ABC Electronics Pvt. Ltd.",
    date: "10 Dec 2026",
    delivery: "15 Dec 2026",
    items: 24,
    amount: "₹1,85,000",
    status: "Received",
  },
  {
    id: "PO-2026-0047",
    supplier: "Global Office Supplies",
    date: "09 Dec 2026",
    delivery: "14 Dec 2026",
    items: 12,
    amount: "₹72,500",
    status: "In Transit",
  },
  {
    id: "PO-2026-0046",
    supplier: "Tech Components India",
    date: "08 Dec 2026",
    delivery: "16 Dec 2026",
    items: 38,
    amount: "₹2,40,000",
    status: "Pending",
  },
  {
    id: "PO-2026-0045",
    supplier: "Modern Furniture Co.",
    date: "07 Dec 2026",
    delivery: "12 Dec 2026",
    items: 8,
    amount: "₹95,000",
    status: "Approved",
  },
  {
    id: "PO-2026-0044",
    supplier: "National Packaging Ltd.",
    date: "06 Dec 2026",
    delivery: "11 Dec 2026",
    items: 16,
    amount: "₹48,000",
    status: "Received",
  },
];

function Procurement() {
  return (
    <div className="module-content">
      <section className="module-heading">
        <div>
          <span className="section-eyebrow">PROCUREMENT MANAGEMENT</span>
          <h2>Purchase Orders</h2>
          <p>Manage purchasing activities, suppliers and incoming orders.</p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Create Purchase Order
        </button>
      </section>

      <section className="procurement-stats">
        <div className="procurement-stat-card">
          <div className="inventory-stat-icon blue">
            <ShoppingCart size={20} />
          </div>
          <span>Total Purchase Orders</span>
          <strong>248</strong>
          <small>All recorded orders</small>
        </div>

        <div className="procurement-stat-card">
          <div className="inventory-stat-icon orange">
            <Clock size={20} />
          </div>
          <span>Pending Approval</span>
          <strong>18</strong>
          <small>Awaiting authorization</small>
        </div>

        <div className="procurement-stat-card">
          <div className="inventory-stat-icon blue">
            <Truck size={20} />
          </div>
          <span>In Transit</span>
          <strong>32</strong>
          <small>Orders being delivered</small>
        </div>

        <div className="procurement-stat-card">
          <div className="inventory-stat-icon green">
            <CircleCheck size={20} />
          </div>
          <span>Received Orders</span>
          <strong>198</strong>
          <small>Successfully delivered</small>
        </div>
      </section>

      <section className="product-table-panel">
        <div className="product-toolbar">
          <div>
            <h3>All Purchase Orders</h3>
            <p>Track and manage supplier purchase orders.</p>
          </div>

          <div className="product-toolbar-actions">
            <div className="product-search">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search orders..."
                aria-label="Search purchase orders"
              />
            </div>

            <button className="secondary-button">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>

        <div className="product-table-scroll">
          <table className="product-table procurement-table">
            <thead>
              <tr>
                <th>ORDER ID</th>
                <th>SUPPLIER</th>
                <th>ORDER DATE</th>
                <th>EXPECTED DELIVERY</th>
                <th>ITEMS</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {purchaseOrders.map((order) => (
                <tr key={order.id}>
                  <td className="product-sku">{order.id}</td>
                  <td className="supplier-name">{order.supplier}</td>
                  <td>{order.date}</td>
                  <td>{order.delivery}</td>
                  <td>{order.items}</td>
                  <td className="product-price">{order.amount}</td>
                  <td>
                    <span
                      className={`stock-status ${order.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="table-action-button"
                      aria-label={`More options for ${order.id}`}
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Showing 5 of 248 purchase orders</span>
          <div className="table-pagination">
            <button disabled>Previous</button>
            <button className="current-page">1</button>
            <button>2</button>
            <button>3</button>
            <button>Next</button>
          </div>
        </div>
      </section>

      <div className="procurement-insight">
        <div className="inventory-stat-icon green">
          <ArrowUpRight size={20} />
        </div>
        <div>
          <strong>Procurement overview</strong>
          <p>
            Keep track of supplier performance, purchasing costs and delivery
            timelines from one place.
          </p>
        </div>
      </div>

      <p className="demo-notice">
        Procurement preview · Sample data for demonstration purposes
      </p>
    </div>
  );
}

export default Procurement;
