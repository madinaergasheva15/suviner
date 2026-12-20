import { useState, useEffect, useMemo, useCallback } from "react";
import { useCart } from "../../App";
import "./Catalog.css";

const initialData = [
  {
    id: 1,
    name: "Binafsha naqshli likopcha",
    category: "Kulolchilik",
    price: 180000,
    image: "/images/purple%20plate.jpg",
  },
  {
    id: 2,
    name: "Lavandali yog'och quticha",
    category: "Yog'och",
    price: 250000,
    image: "/images/purple%20corvedBox.jpg",
  },
  {
    id: 3,
    name: "Elegant choynak va piyola to'plami",
    category: "Kulolchilik",
    price: 320000,
    image: "/images/purple%20teapot.jpg",
  },
  {
    id: 4,
    name: "Maxsus sovg'a to'plami",
    category: "To'plamlar",
    price: 410000,
    image: "/images/purple%20giftbox.jpg",
  },
  {
    id: 5,
    name: "Binafsha stol-stullar",
    category: "O'rindiq",
    price: 220000,
    image: "/images/purple%20Table-chairs.jpg",
  },
  {
    id: 6,
    name: " qoshiqlar  to'plami",
    category: "Qoshiqlar",
    price: 555000,
    image: "/images/purple%20spoons.jpg",
  },
  {
    id: 7,
    name: "Salfetka-Sochiqlar",
    category: "Salfetka",
    price: 100000,
    image: "/images/purple%20napkins.jpg",
  },
  {
    id: 8,
    name: "2 tadan ko'p xaridingiz uchun +1 sovg'a to'plami",
    category: "Sovg'a",
    price: 100000,
    image: "/images/purple%20gift.jpg",
  },
];

function Catalog() {
  const [products, setProducts] = useState(initialData);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Barchasi");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [newCategory, setNewCategory] = useState("Kulolchilik");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    const loadFromApi = async () => {
      try {
        setLoading(true);
        setError(null);
      } catch (err) {
        setError("Ma'lumotlarni yuklashda xatolik yuz berdi.");
      } finally {
        setLoading(false);
      }
    };
    loadFromApi();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchCategory =
        category === "Barchasi" || item.category === category;
      return matchSearch && matchCategory;
    });
  }, [products, search, category]);

  const handleAddProduct = useCallback(
    (e) => {
      e.preventDefault();
      if (!name.trim() || !price) {
        setError("Iltimos, suvenir nomi va narxini kiriting!");
        return;
      }
      setError(null);
      const newProduct = {
        id: Date.now(),
        name: name.trim(),
        category: newCategory,
        price: Number(price),
        image: "/images/purple%20ribbon.jpg",
      };
      setProducts((prev) => [newProduct, ...prev]);
      setName("");
      setPrice("");
    },
    [name, price, newCategory],
  );

  const handleDeleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <div className="catalog-page">
      <h1>Suvenirlar katalogi</h1>

      {error && <div className="catalog-error">{error}</div>}
      {loading && <p>Yuklanmoqda...</p>}

      <div className="catalog-filters">
        <input
          type="text"
          placeholder="Suviner qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Barchasi">Barchasi</option>
          <option value="Kulolchilik">Kulolchilik</option>
          <option value="Yog'och">Yog'och</option>
          <option value="To'plamlar">To'plamlar</option>
        </select>
      </div>

      <form className="catalog-form" onSubmit={handleAddProduct}>
        <input
          type="text"
          placeholder="Yangi suvenir nomi"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Narxi (so'm)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <select
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        >
          <option value="Kulolchilik">Kulolchilik</option>
          <option value="Yog'och">Yog'och</option>
          <option value="To'plamlar">To'plamlar</option>
        </select>
        <button type="submit" className="btn-primary">
          Qo'shish
        </button>
      </form>

      <div className="catalog-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="catalog-card">
            <div className="catalog-card-img-wrapper">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <div className="catalog-card-info">
              <span className="badge">{product.category}</span>
              <h3>{product.name}</h3>
              <p className="price">{product.price.toLocaleString()} so'm</p>
              <div className="card-actions">
                <button
                  className="btn-primary"
                  onClick={() => addToCart(product)}
                >
                  Savatchaga
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDeleteProduct(product.id)}
                >
                  O'chirish
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalog;
