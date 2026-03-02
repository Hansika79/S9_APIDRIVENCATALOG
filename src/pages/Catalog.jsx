import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";

const Catalog = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search);
  const category = query.get("category");

  useEffect(() => {
    setLoading(true);

    const url = category
      ? `https://fakestoreapi.com/products/category/${category}`
      : `https://fakestoreapi.com/products`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, [category]);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return (
      <h3 style={{ padding: 40, textAlign: "center", color: "gold" }}>
        🔄 Loading products...
      </h3>
    );

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "gold", textAlign: "center" }}>
        {category ? `Category: ${category}` : "All Products"}
      </h2>

      <SearchBar searchTerm={search} setSearchTerm={setSearch} />

      <ProductList products={filtered} />

      {category && (
        <div style={{ textAlign: "center" }}>
          <button
            onClick={() => navigate("/catalog")}
            style={{
              marginTop: "20px",
              padding: "10px 18px",
              background: "gold",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "all 0.3s ease",   // ⭐ added transition
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-3px)";
              e.target.style.boxShadow = "0 6px 18px rgba(255,215,0,0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "none";
              e.target.style.boxShadow = "none";
            }}
          >
            Show All Products
          </button>
        </div>
      )}
    </div>
  );
};

export default Catalog;