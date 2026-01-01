import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { CircleLoader } from "react-spinners";
import Swal from "sweetalert2";

function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  // Fetch product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError("Something went wrong. Please try again later.");
      }
    };

    fetchProduct();
  }, [id]);

  // Show loading
  if (!product && !error) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <CircleLoader color="#38bdf8" size={50} />
      </div>
    );
  }

  // Show error
  if (error) {
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  }

  // Add to cart popup
  const addCard = () => {
    Swal.fire({
      icon: "success",
      title: "Added to Cart!",
      text: "The product has been added to your cart.",
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.title} style={styles.image} />
      <h2 style={styles.title}>{product.title}</h2>
      <p style={styles.description}>{product.description}</p>
      <h3 style={styles.price}>${product.price}</h3>

      <Link to="/products" style={styles.backLink}>
        ⬅ Back to Products
      </Link>

      <button onClick={addCard} style={styles.addBtn}>
        Add to Cart
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
    color: "#fff",
    borderRadius: "10px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
    maxWidth: "800px",
    margin: "0 auto",
  },
  image: {
    width: "200px",
    height: "200px",
    objectFit: "contain",
    marginBottom: "20px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#facc15",
  },
  description: {
    fontSize: "16px",
    color: "#e5e7eb",
    marginBottom: "20px",
    lineHeight: "1.6",
  },
  price: {
    fontSize: "24px",
    color: "#38bdf8",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  backLink: {
    fontSize: "18px",
    color: "#6366f1",
    textDecoration: "none",
    fontWeight: "600",
    padding: "10px 20px",
    borderRadius: "8px",
    background: "#f3f4f6",
    transition: "0.3s ease",
    display: "inline-block",
    marginBottom: "15px",
  },
  addBtn: {
    fontSize: "16px",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#22c55e",
    color: "#fff",
    fontWeight: "600",
    transition: "0.3s ease",
  },
};

export default Details;
