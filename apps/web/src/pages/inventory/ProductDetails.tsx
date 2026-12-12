import {
  Package,
  ArrowLeft,
  Barcode,
  Warehouse,
  Tag,
  IndianRupee,
  Boxes,
  CalendarDays,
  Pencil,
  Activity,
} from "lucide-react";

interface ProductDetailsProps {
  product?: {
    name: string;
    sku: string;
    category: string;
    price: string;
    quantity: number;
    status: string;
  };
  onBack?: () => void;
}

function ProductDetails({ product, onBack }: ProductDetailsProps) {
  const currentProduct = product ?? {
    name: "Wireless Keyboard",
    sku: "SKU-2048",
    category: "Electronics",
    price: "₹1,499",
    quantity: 145,
    status: "In Stock",
  };

  return (
    <section className="product-details-page">
      <button className="product-back-button" onClick={onBack}>
        <ArrowLeft size={16} />
        Back to Inventory
      </button>

      <div className="product-details-heading">
        <div className="product-details-title">
          <div className="product-details-image">
            <Package size={30} />
          </div>

          <div>
            <span className="product-details-eyebrow">PRODUCT DETAILS</span>
            <h2>{currentProduct.name}</h2>
            <p>{currentProduct.category} · {currentProduct.sku}</p>
          </div>
        </div>

        <button className="product-edit-button">
          <Pencil size={15} />
          Edit Product
        </button>
      </div>

      <div className="product-details-stats">
        <article className="product-detail-card">
          <span><Boxes size={17} /> Available Stock</span>
          <strong>{currentProduct.quantity}</strong>
          <small>Units currently available</small>
        </article>

        <article className="product-detail-card">
          <span><IndianRupee size={17} /> Selling Price</span>
          <strong>{currentProduct.price}</strong>
          <small>Current selling price</small>
        </article>

        <article className="product-detail-card">
          <span><Activity size={17} /> Stock Status</span>
          <strong>{currentProduct.status}</strong>
          <small>Current inventory status</small>
        </article>
      </div>

      <div className="product-details-grid">
        <article className="product-information-panel">
          <h3>General Information</h3>

          <div className="product-information-row">
            <span><Package size={15} /> Product Name</span>
            <strong>{currentProduct.name}</strong>
          </div>

          <div className="product-information-row">
            <span><Barcode size={15} /> SKU</span>
            <strong>{currentProduct.sku}</strong>
          </div>

          <div className="product-information-row">
            <span><Tag size={15} /> Category</span>
            <strong>{currentProduct.category}</strong>
          </div>

          <div className="product-information-row">
            <span><IndianRupee size={15} /> Selling Price</span>
            <strong>{currentProduct.price}</strong>
          </div>
        </article>

        <article className="product-information-panel">
          <h3>Inventory Information</h3>

          <div className="product-information-row">
            <span><Boxes size={15} /> Available Quantity</span>
            <strong>{currentProduct.quantity} units</strong>
          </div>

          <div className="product-information-row">
            <span><Activity size={15} /> Stock Status</span>
            <strong>{currentProduct.status}</strong>
          </div>

          <div className="product-information-row">
            <span><Warehouse size={15} /> Warehouse</span>
            <strong>Central Distribution Center</strong>
          </div>

          <div className="product-information-row">
            <span><CalendarDays size={15} /> Last Updated</span>
            <strong>Sample Record</strong>
          </div>
        </article>
      </div>
    </section>
  );
}

export default ProductDetails;
