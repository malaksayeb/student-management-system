import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../api.js";

function StudentProfile() {
  const [students, setStudents] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => {
        setStudents(response.data);
        if (response.data.length > 0) {
          setSelectedId(String(response.data[0].id));
        }
      })
      .catch((error) => console.error("Erreur lors du chargement des étudiants :", error))
      .finally(() => setLoading(false));
  }, []);

  const student = students.find((item) => String(item.id) === selectedId);

  return (
    <div>
      <h3 className="page-title mb-4">Profil Étudiant</h3>

      {loading ? (
        <p>Chargement du profil...</p>
      ) : students.length === 0 ? (
        <div className="card shadow-sm border-0 p-4" style={{ borderRadius: 12 }}>
          Aucun étudiant trouvé. Ajoutez d&apos;abord un étudiant depuis la page Étudiants.
        </div>
      ) : (
        <>
          <div className="card shadow-sm border-0 p-3 mb-4" style={{ borderRadius: 12 }}>
            <label className="form-label mb-2">Sélectionner un étudiant</label>
            <select
              className="form-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
            >
              {students.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.department})
                </option>
              ))}
            </select>
          </div>

          {student && (
            <div className="card shadow-sm border-0 p-4" style={{ borderRadius: 12 }}>
              <h4 className="page-title mb-3">{student.name}</h4>
              <div className="row">
                <div className="col-md-6 mb-2">
                  <strong>Identifiant :</strong> {student.id}
                </div>
                <div className="col-md-6 mb-2">
                  <strong>E-mail :</strong> {student.email}
                </div>
                <div className="col-md-6 mb-2">
                  <strong>Département :</strong> {student.department}
                </div>
                <div className="col-md-6 mb-2">
                  <strong>Téléphone :</strong> {student.phone}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default StudentProfile;