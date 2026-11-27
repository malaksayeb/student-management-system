import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../api";

const emptyForm = { name: "", email: "", department: "", phone: "" };

function StudentForm({ studentId, onNavigate }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(studentId));

  useEffect(() => {
    if (!studentId) return;

    axios
      .get(`${API_URL}/${studentId}`)
      .then((response) => {
        const s = response.data;
        setForm({
          name: s.name || "",
          email: s.email || "",
          department: s.department || "",
          phone: s.phone || "",
        });
      })
      .catch(() => setError("Étudiant introuvable."))
      .finally(() => setLoading(false));
  }, [studentId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!/^\d{10}$/.test(form.phone)) {
      setError("Le numéro de téléphone doit contenir exactement 10 chiffres.");
      return;
    }

    try {
      if (studentId) {
        await axios.put(`${API_URL}/${studentId}`, form);
        onNavigate("profile", studentId);
      } else {
        await axios.post(API_URL, form);
        onNavigate("students");
      }
    } catch (err) {
      const messages = err.response?.data?.messages;
      setError(
        messages
          ? Object.values(messages).join(", ")
          : "Impossible d'enregistrer l'étudiant. Vérifiez les champs saisis."
      );
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h1 className="page-title">
        {studentId ? "Modifier un étudiant" : "Ajouter un étudiant"}
      </h1>

      <div className="card">
        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Nom de l'étudiant"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="department"
            placeholder="Département"
            value={form.department}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Téléphone (10 chiffres)"
            maxLength="10"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <div className="form-actions full-width">
            <button type="submit">
              {studentId ? "Mettre à jour" : "Ajouter l'étudiant"}
            </button>
            <button
              type="button"
              className="cancel"
              onClick={() =>
                studentId ? onNavigate("profile", studentId) : onNavigate("students")
              }
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;