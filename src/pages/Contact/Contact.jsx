import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setStatus({
        type: "error",
        text: "Iltimos, barcha maydonlarni to'ldiring!",
      });
      return;
    }
    setStatus({
      type: "success",
      text: "Xabaringiz yuborildi! Tez orada siz bilan bog'lanamiz.",
    });
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <div className="contact-page">
      <div className="contact-card">
        <h1>Biz bilan bog'lanish</h1>
        <p>Maxsus buyurtmalar yoki savollar bo'yicha xabar qoldiring.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ismingiz"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Telefon raqamingiz (+998 ...)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <textarea
            rows="4"
            placeholder="Xabaringiz..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit" className="btn-primary">
            Yuborish
          </button>
        </form>

        {status && (
          <p className={`contact-status ${status.type}`}>{status.text}</p>
        )}
      </div>
    </div>
  );
}

export default Contact;
