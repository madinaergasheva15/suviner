import { Link } from "react-router-dom";
import { useCart } from "../../App";
import "./Home.css";

const imgPath = (fileName) => encodeURI(`/images/${fileName}`);

const popularProducts = [
  {
    id: 1,
    name: "Binafsha naqshli likopcha",
    category: "Kulolchilik",
    price: 180000,
    image: imgPath("purple plate.jpg"),
  },
  {
    id: 2,
    name: "Lavandali yog'och quticha",
    category: "Yog'och o'ymakorligi",
    price: 250000,
    image: imgPath("purple corvedBox.jpg"),
  },
  {
    id: 3,
    name: "Maxsus sovg'a to'plami",
    category: "Sovg'a to'plamlari",
    price: 410000,
    image: imgPath("purple ribbon.jpg"),
  },
];

function Home() {
  const { addToCart } = useCart();

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Yaqinlaringiz uchun unutilmas sovg'alar</h1>
          <p>
            O'zbekiston milliy hunarmandchiligi va zamonaviy qo'l mehnati
            suvenirlari bitta joyda.
          </p>
          <div className="hero-buttons">
            <Link to="/catalog" className="btn-primary">
              Katalogni ko'rish
            </Link>
            <Link to="/contact" className="btn-outline">
              Maxsus buyurtma
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img
            src={imgPath("purple giftbox.jpg")}
            alt="Suvenirlar va sovg'alar to'plami"
          />
        </div>
      </section>

      <section className="popular-section">
        <h2>Ommabop suvenirlar</h2>
        <div className="home-grid">
          {popularProducts.map((item) => (
            <div key={item.id} className="home-card">
              <div className="home-card-img-wrapper">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="home-card-body">
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.price.toLocaleString()} so'm</p>
                <button className="btn-primary" onClick={() => addToCart(item)}>
                  Savatchaga
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
