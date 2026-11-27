function Sidebar({ currentPage, onNavigate }) {
  const links = [
    { id: "dashboard", label: "Tableau de bord" },
    { id: "students", label: "Étudiants" },
    { id: "profile", label: "Profil Étudiant" },
  ];

  return (
    <aside className="sidebar">
      <h2 className="brand">SMS</h2>
      <p className="brand-sub">Gestion des Étudiants</p>

      <nav>
        {links.map((link) => (
          <button
            key={link.id}
            className={`nav-link ${currentPage === link.id ? "active" : ""}`}
            onClick={() => onNavigate(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;