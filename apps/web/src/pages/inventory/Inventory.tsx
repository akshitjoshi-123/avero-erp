import {
  Search,
  Plus,
  Package,
  AlertTriangle,
  CircleCheck,
  XCircle,
  SlidersHorizontal,
  Download,
  MoreHorizontal,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Wireless Keyboard",
    sku: "SKU-2048",
    category: "Electronics",
    price: "₹1,499",
    quantity: 145,
    status: "In Stock",
  },
  {
    id: 2,
    name: "USB-C Hub",
    sku: "SKU-2049",
    category: "Accessories",
    price: "₹2,299",
    quantity: 18,
    status: "Low Stock",
  },
  {
    id: 3,
    name: "Office Chair",
    sku: "SKU-2050",
    category: "Furniture",
    price: "₹8,999",
    quantity: 0,
    status: "Out of Stock",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    sku: "SKU-2051",
    category: "Electronics",
    price: "₹4,499",
    quantity: 82,
    status: "In Stock",
  },
  {
    id: 5,
    name: "Wireless Mouse",
    sku: "SKU-2052",
    category: "Accessories",
    price: "₹899",
    quantity: 12,
    status: "Low Stock",
  },
  {
    id: 6,
    name: "Monitor Stand",
    sku: "SKU-2053",
    category: "Furniture",
    price: "₹1,799",
    quantity: 64,
    status: "In Stock",
  },
];

function Inventory() {
  return (
    <div className="module-content">
      <section className="module-heading">
        <div>
          <span className="section-eyebrow">INVENTORY MANAGEMENT</span>
          <h2>Product Inventory</h2>
          <p>Manage products, monitor stock and keep your inventory organized.</p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Add Product
        </button>
      </section>

      <section className="inventory-stats">
        <div className="inventory-stat-card">
          <div className="inventory-stat-icon blue">
            <Package size={20} />
          </div>
          <span>Total Products</span>
          <strong>2,450</strong>
          <small>Across all categories</small>
        </div>

        <div className="inventory-stat-card">
          <div className="inventory-stat-icon green">
            <CircleCheck size={20} />
          </div>
          <span>In Stock</span>
          <strong>1,980</strong>
          <small>Healthy stock levels</small>
        </div>

        <div className="inventory-stat-card">
          <div className="inventory-stat-icon orange">
            <AlertTriangle size={20} />
          </div>
          <span>Low Stock</span>
          <strong>340</strong>
          <small>Require replenishment</small>
        </div>

        <div className="inventory-stat-card">
          <div className="inventory-stat-icon red">
            <XCircle size={20} />
          </div>
          <span>Out of Stock</span>
          <strong>130</strong>
          <small>Need restocking</small>
        </div>
      </section>

      <section className="product-table-panel">
        <div className="product-toolbar">
          <div>
            <h3>All Products</h3>
            <p>Manage and track your product catalog.</p>
          </div>

          <div className="product-toolbar-actions">
            <div className="product-search">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search products..."
                aria-label="Search products"
              />
            </div>

            <button className="secondary-button">
              <SlidersHorizontal size={16} />
              Filters
            </button>

            <button className="secondary-button">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>

        <div className="product-table-scroll">
          <table className="product-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>SKU</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>QUANTITY</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-name">
                      <div className="product-image-placeholder">
                        <Package size={19} />
                      </div>
                      <strong>{product.name}</strong>
                    </div>
                  </td>
                  <td className="product-sku">{product.sku}</td>
                  <td>{product.category}</td>
                  <td className="product-price">{product.price}</td>
                  <td>{product.quantity} units</td>
                  <td>
                    <span
                      className={`stock-status ${product.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="table-action-button"
                      aria-label={`More options for ${product.name}`}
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
          <span>Showing 6 of 2,450 products</span>
          <div className="table-pagination">
            <button disabled>Previous</button>
            <button className="current-page">1</button>
            <button>2</button>
            <button>3</button>
            <button>Next</button>
          </div>
        </div>
      </section>

      <p className="demo-notice">
        Inventory preview · Sample data for demonstration purposes
      </p>
    </div>
  );
}

export default Inventory;
