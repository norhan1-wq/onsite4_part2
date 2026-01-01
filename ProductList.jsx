import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import  ClipLoader  from "react-spinners/ClipLoader"; 
import  Helmet  from "react-helmet";

function ProductList() {
  const { products, categories, selectedCategory, handleCategory } = useContext(ProductContext);
if (!products.length ===0) {
  return (
     <div className="loading-container ">
      <ClipLoader color="#38bdf8" size={100} />
    </div>
  );}
  return (
    <> 
      <Helmet>
        <title> products -my store</title>
</Helmet>

 
    
    <div style={styles.container}>
      <h1 style={styles.title}>Fake Store</h1>

     
      <div style={styles.filters}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            style={{
              ...styles.filterBtn,
              ...(selectedCategory === cat ? styles.activeFilter : {}),
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      
      <div style={styles.grid}>
        {products.map((product) => (
          <div
            key={product.id}
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 10px 25px rgba(0,0,0,0.1)";
            }}
          >
            <img src={product.image} alt={product.title} style={styles.image} />
            <h3 style={styles.productTitle}>{product.title}</h3>
            <p style={styles.price}>${product.price}</p>

          
            <Link to={`/details/${product.id}`} style={styles.detailsBtn}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}

const styles = {
  container: {
    padding: "40px",
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #1a1a2e, #0f0c29)",
    color: "#e5e7eb",
    fontFamily: "Segoe UI, sans-serif",
  },
  title: {
    textAlign: "center",
    fontSize: "36px",
    marginBottom: "25px",
    background: "linear-gradient(90deg,#facc15,#e879f9,#38bdf8)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  filters: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: "30px",
  },
  filterBtn: {
    padding: "8px 18px",
    borderRadius: "20px",
    border: "none",
    background: "#374151",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  activeFilter: {
    background: "#6366f1",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))",
    gap: "25px",
  },
  card: {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    borderRadius: "16px",
    padding: "20px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    transition: "all 0.35s ease",
  },
  image: {
    width: "120px",
    height: "120px",
    objectFit: "contain",
    marginBottom: "15px",
  },
  productTitle: {
    fontSize: "14px",
    color: "#f0f0f0",
    marginBottom: "10px",
  },
  price: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#22c55e",
    marginBottom: "15px",
  },
  detailsBtn: {
    display: "inline-block",
    padding: "8px 16px",
    borderRadius: "8px",
    background: "#6366f1",
    color: "#fff",
    textDecoration: "none",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};

export default ProductList;
