
import Link from "next/link";

export default function Home() {
  return (
    <section className="page">
      <p className="eyebrow"></p>
      <h1>- Home -</h1>
      <p className="description">
      </p>
      <div className="card">
        <h2>Welcome to INVENTORY</h2>
        <p>INVENTORY is a product management system where you can add, view, update and delete products through a simple and user-friendly interface.</p>
        <div className="homeCard">
          <Link href={`/productsList`} className="link">
            <h3>View Product List</h3>
          </Link>
          <p>Browse and manage available products</p>
        </div>
        <div className="homeCard">
          <Link href={`/addProduct`} className="link">
            <h3>Add Product</h3>
          </Link>
          <p>Add a new product to your inventory</p>
        </div>
      </div>
      <div style={{ height: "20px" }} />
    </section>
  );
}