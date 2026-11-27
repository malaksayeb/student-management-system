import { useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "../api.js";

function Students() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    phone: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    setLoading(true);
    axios
      .get(API_URL)
      .then((response) => setStudents(response.data))
      .catch((error) => console.error("Erreur lors du chargement des étudiants :", error))
      .finally(() => setLoading(false));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Le nom est obligatoire";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'e-mail est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Veuillez saisir un e-mail valide";
    }

    if (!formData.department.trim()) {
      newErrors.department = "Le département est obligatoire";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Le numéro de téléphone est obligatoire";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Le téléphone doit contenir exactement 10 chiffres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", department: "", phone: "" });
    setErrors({});
    setEditingId(null);
  };

  const handleAddStudent = () => {
    if (!validateForm()) return;

    axios
      .post(API_URL, formData)
      .then(() => {
        fetchStudents();
        resetForm();
      })
      .catch((error) => console.error("Erreur lors de l'ajout :", error));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet étudiant ?")) return;

    axios
      .delete(`${API_URL}/${id}`)
      .then(() => fetchStudents())
      .catch((error) => console.error("Erreur lors de la suppression :", error));
  };

  const handleEditClick = (student) => {
    setEditingId(student.id);
    setFormData({
      name: student.name,
      email: student.email,
      department: student.department,
      phone: student.phone,
    });
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateStudent = () => {
    if (!validateForm()) return;

    axios
      .put(`${API_URL}/${editingId}`, formData)
      .then(() => {
        fetchStudents();
        resetForm();
      })
      .catch((error) => console.error("Erreur lors de la mise à jour :", error));
  };

  const filteredStudents = students.filter((student) => {
    const search = searchTerm.toLowerCase();
    return (
      student.name?.toLowerCase().includes(search) ||
      student.email?.toLowerCase().includes(search) ||
      student.department?.toLowerCase().includes(search) ||
      student.phone?.toLowerCase().includes(search)
    );
  });

  return (
    <div>
      <h3 className="page-title mb-4">Gestion des Étudiants</h3>

      <div className="card p-4 mb-4 shadow-sm border-0" style={{ borderRadius: "10px" }}>
        <h4 className="mb-3" style={{ color: "#312e81" }}>
          {editingId ? "Modifier un étudiant" : "Ajouter un nouvel étudiant"}
        </h4>

        <div className="row">
          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="name"
              placeholder="Nom complet"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="col-md-6 mb-3">
            <input
              type="email"
              name="email"
              placeholder="E-mail"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="department"
              placeholder="Département"
              className={`form-control ${errors.department ? "is-invalid" : ""}`}
              value={formData.department}
              onChange={handleChange}
            />
            {errors.department && <div className="invalid-feedback">{errors.department}</div>}
          </div>

          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="phone"
              placeholder="Téléphone (10 chiffres)"
              maxLength="10"
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
          </div>
        </div>

        {editingId ? (
          <div className="d-flex gap-2">
            <button
              className="btn flex-grow-1"
              style={{ backgroundColor: "#16a34a", color: "white" }}
              onClick={handleUpdateStudent}
            >
              Enregistrer les modifications
            </button>
            <button className="btn btn-secondary" onClick={resetForm}>
              Annuler
            </button>
          </div>
        ) : (
          <button
            className="btn w-100"
            style={{ backgroundColor: "#312e81", color: "white" }}
            onClick={handleAddStudent}
          >
            + Ajouter l&apos;étudiant
          </button>
        )}
      </div>

      <div className="card shadow-sm border-0 p-3 mb-4" style={{ borderRadius: "10px" }}>
        <input
          type="text"
          className="form-control"
          placeholder="Rechercher par nom, e-mail, département ou téléphone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Chargement des étudiants...</p>
      ) : filteredStudents.length === 0 ? (
        <div className="card shadow-sm border-0 p-4" style={{ borderRadius: "10px" }}>
          {searchTerm
            ? "Aucun étudiant ne correspond à votre recherche."
            : "Aucun étudiant enregistré. Ajoutez-en un via le formulaire ci-dessus !"}
        </div>
      ) : (
        <div className="card shadow-sm border-0 p-3" style={{ borderRadius: "10px" }}>
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr style={{ backgroundColor: "#312e81" }}>
                  <th style={{ color: "white" }}>ID</th>
                  <th style={{ color: "white" }}>Nom</th>
                  <th style={{ color: "white" }}>E-mail</th>
                  <th style={{ color: "white" }}>Département</th>
                  <th style={{ color: "white" }}>Téléphone</th>
                  <th style={{ color: "white" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td>{student.phone}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEditClick(student)}
                      >
                        Modifier
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(student.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;