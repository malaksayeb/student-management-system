import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Students from "./pages/Students.jsx";
import StudentProfile from "./pages/StudentProfile.jsx";
import StudentForm from "./pages/StudentForm.jsx";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedId, setSelectedId] = useState(null);

  const navigate = (nextPage, id = null) => {
    setPage(nextPage);
    setSelectedId(id);
  };

  return (
    <div className="layout">
      <Sidebar currentPage={page} onNavigate={navigate} />

      <main className="content">
        {page === "dashboard" && <Dashboard onNavigate={navigate} />}
        {page === "students" && <Students />}
        {page === "profile" && <StudentProfile />}
        {page === "add" && <StudentForm onNavigate={navigate} />}
        {page === "edit" && (
          <StudentForm key={selectedId} studentId={selectedId} onNavigate={navigate} />
        )}
      </main>
    </div>
  );
}

export default App;
