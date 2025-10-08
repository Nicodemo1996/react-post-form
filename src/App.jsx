import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    author: "",
    title: "",
    body: "",
    public: false,
  });

  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSuccess(null);

    try {
      const response = await fetch(
        "https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();
      console.log("✅ Dati inviati con successo:", data);
      setSuccess(true);
      setFormData({ author: "", title: "", body: "", public: false });
    } catch (error) {
      console.error("❌ Errore durante l'invio:", error);
      setSuccess(false);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">✨ Crea un Nuovo Post ✨</h1>
        <p className="subtitle">
          Compila i campi e invia i tuoi contenuti al blog!
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>👤 Autore</label>
            <input
              type="text"
              name="author"
              placeholder="Inserisci il tuo nome"
              value={formData.author}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>📝 Titolo</label>
            <input
              type="text"
              name="title"
              placeholder="Titolo del post"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>💬 Testo del post</label>
            <textarea
              name="body"
              placeholder="Scrivi qui il tuo contenuto..."
              value={formData.body}
              onChange={handleChange}
              required
            />
          </div>

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                name="public"
                checked={formData.public}
                onChange={handleChange}
              />
              Pubblico
            </label>
          </div>

          <button type="submit" disabled={sending}>
            {sending ? "⏳ Invio in corso..." : "🚀 Pubblica Post"}
          </button>

          {success === true && (
            <p className="success">✅ Post inviato con successo!</p>
          )}
          {success === false && (
            <p className="error">❌ Errore durante l'invio del post.</p>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;
