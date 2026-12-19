import "./About.css";

function About() {
  return (
    <div className="about-page">
      <div className="about-card">
        <h1>Biz haqimizda</h1>
        <p>
          <strong>Suviner</strong> — O'zbekistonning mohir hunarmandlari
          tomonidan yaratilgan milliy va zamonaviy qo'l mehnati sovg'alari
          do'koni. Bizning maqsadimiz — har bir sovg'a orqali iliqlik va
          unutilmas xotira ulashishdir.
        </p>

        <div className="about-features">
          <div className="feature-box">
            <h3>Qo'l mehnati</h3>
            <p>Har bir mahsulot ustalar tomonidan mehr bilan tayyorlanadi.</p>
          </div>
          <div className="feature-box">
            <h3>Chiroyli qadoqlash</h3>
            <p>Barcha suvenirlar maxsus sovg'a qutisida yetkazib beriladi.</p>
          </div>
          <div className="feature-box">
            <h3>Tez yetkazib berish</h3>
            <p>O'zbekiston bo'ylab qisqa muddatda manzilingizga yetkazamiz.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
