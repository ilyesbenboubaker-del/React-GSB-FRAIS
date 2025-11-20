// TODO (question 2) : importer les dépendances nécessaires
import React, { useState, useEffect } from "react";
import fraisData from "../data/frais.json";
import "../styles/FraisTable.css";

// TODO (question 3): déclarer un composant fonctionnel FraisTable
const FraisTable = () => {
  const [frais, setFrais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterNonNull, setFilterNonNull] = useState(true);
  const [minMontant, setMinMontant] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setFrais(fraisData);
      setLoading(false);
    }, 500);
  }, []);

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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FraisTable;