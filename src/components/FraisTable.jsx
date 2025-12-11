import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/FraisTable.css";
import { useAuth } from "../context/AuthContext";
import { getAuthToken } from "../services/authService";
import { useNavigate } from "react-router-dom";

const API_URL = "http://gsb.julliand.etu.lmdsio.com/api/";

const FraisTable = () => {
  const [frais, setFrais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterNonNull, setFilterNonNull] = useState(true);
  const [minMontant, setMinMontant] = useState("");

  const { user, token } = useAuth();
  const navigate = useNavigate();

  // Récupération des frais
  const fetchFrais = async () => {
    try {
      const response = await axios.get(
        `${API_URL}frais/liste/${user.id_visiteur}`,
        {
          headers: {
            Authorization: `Bearer ${token || getAuthToken()}`,
          },
        }
      );
      setFrais(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des frais:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && token) {
      fetchFrais();
    }
  }, [user, token]);

  // Suppression d’un frais
  const handleDelete = async (id_frais) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce frais ?")) return;
    try {
      await axios.delete(`${API_URL}frais/suppr`, {
        headers: { Authorization: `Bearer ${token || getAuthToken()}` },
        data: { id_frais: id_frais }, // l’API attend l’ID dans le body
      });
      // Mise à jour de la liste après suppression
      setFrais(frais.filter((f) => f.id_frais !== id_frais));
    } catch (error) {
      console.error("Erreur lors de la suppression du frais :", error.response?.data || error);
      alert("La suppression a échoué.");
    }
  };

  // Filtrage
  const filteredFrais = frais
    .filter((f) => !filterNonNull || f.montantvalide !== null)
    .filter(
      (f) =>
        f.anneemois.includes(searchTerm) ||
        f.id_visiteur.toString().includes(searchTerm)
    )
    .filter((f) => {
      if (minMontant === "") return true;
      return f.montantvalide !== null && f.montantvalide >= parseFloat(minMontant);
    });

  if (loading) return <div><b>Chargement des frais...</b></div>;

  return (
    <div className="frais-table-container">
      <h2>Liste des Frais</h2>

      <div className="filter-container">
        <label>
          <input
            type="checkbox"
            checked={filterNonNull}
            onChange={(e) => setFilterNonNull(e.target.checked)}
          />
          Afficher seulement les frais avec un montant validé
        </label>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Rechercher par date ou ID visiteur..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="search-container">
        <input
          type="number"
          placeholder="Montant minimum validé (€)"
          value={minMontant}
          onChange={(e) => setMinMontant(e.target.value)}
        />
      </div>

      <table className="frais-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>ID État</th>
            <th>Année-Mois</th>
            <th>ID Visiteur</th>
            <th>Nombre de justificatifs</th>
            <th>Date de modification</th>
            <th>Montant saisi</th>
            <th>Montant validé</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredFrais.map((f) => (
            <tr key={f.id_frais}>
              <td>{f.id_frais}</td>
              <td>{f.id_etat}</td>
              <td>{f.anneemois}</td>
              <td>{f.id_visiteur}</td>
              <td>{f.nbjustificatifs}</td>
              <td>{f.datemodification}</td>
              <td></td>
              <td>{f.montantvalide !== null ? `${f.montantvalide} €` : "€"}</td>
              <td>
                <button onClick={() => navigate(`/frais/modifier/${f.id_frais}`)}
                 className="edit-button">
                  Modifier
                </button>
                <button onClick={() => handleDelete(f.id_frais)}
                  className="delete-button">
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Bouton pour ajouter un frais */}
      <div style={{ marginTop: "15px" }}>
        <button onClick={() => navigate("/frais/ajouter")}>
          Ajouter un frais
        </button>
      </div>
    </div>
  );
};

export default FraisTable;
