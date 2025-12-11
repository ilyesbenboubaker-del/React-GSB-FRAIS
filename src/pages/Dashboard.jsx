import React from "react";
import FraisTable from "../components/FraisTable";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Tableau de bord</h1>
      {user ? (
        <p><strong>Bonjour {user.nom_visiteur}</strong></p>
      ) : (
        <p><strong>Bonjour invité</strong></p>
      )}
      <FraisTable />
    </div>
  );
}

export default Dashboard;

