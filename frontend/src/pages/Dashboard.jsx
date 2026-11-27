import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../api";

function Dashboard({ onNavigate }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => setStudents(response.data))
      .catch(() =>
        setError("Impossible de charger les données. Le backend est-il démarré ?")
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement du tableau de bord...</p>;
  if (error) return <p className="error">{error}</p>;

  const totalStudents = students.length;
  const totalDepartments = new Set(
    students.map((s) => s.department?.trim().toLowerCase()).filter(Boolean)
  ).size;

  // Étudiants les plus récents = IDs les plus élevés
  const recent = [...students].sort((a, b) => b.id - a.id).slice(0, 5);
  const latestStudent = recent.length > 0 ? recent[0].name : "Aucun";

  const stats = [
    { label: "Total Étudiants", value: totalStudents },
    { label: "Départements", value: totalDepartments },
    { label: "Dernier inscrit", value: latestStudent },
  ];

  return (
    <div>
      <h1 className="page-title">Tableau de bord</h1>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="card stat-card" key={stat.label}>
            <p className="stat-label">{stat.label}</p>
            <h3 className="stat-value">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Étudiants récents</h2>
          <button className="btn-secondary" onClick={() => onNavigate("students")}>
            Voir tout
          </button>
        </div>

        {recent.length === 0 ? (
          <p className="empty">Aucun étudiant enregistré pour le moment.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Département</th>
                  <th>E-mail</th>
                  <th>Téléphone</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.department}</td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;