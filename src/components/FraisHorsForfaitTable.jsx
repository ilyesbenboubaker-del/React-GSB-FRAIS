import React from "react";
import { useNavigate } from "react-router-dom";

function FraisHorsForfaitTable({ fraisHF, idFrais }) {
  const navigate = useNavigate();

  if (!fraisHF || fraisHF.length === 0) {
    return <p>Aucun frais hors forfait enregistré.</p>;
  }

  return (
    <table className="frais-hf-table">
      <thead>
        <tr>
          <th>ID HF</th>
          <th>Date</th>
          <th>Libellé</th>
          <th>Montant</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {fraisHF.map((f) => (
          <tr key={f.id_fraishorsforfait}>
            <td>{f.id_fraishorsforfait}</td>
            <td>{f.date_fraishorsforfait}</td>
            <td>{f.lib_fraishorsforfait}</td>
            <td>{parseFloat(f.montant_fraishorsforfait).toFixed(2)} €</td>
            <td>
              <button
                onClick={() =>
                  navigate(`/frais/${idFrais}/hors-forfait/modifier/${f.id_fraishorsforfait}`)
                }
              >
                Modifier
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default FraisHorsForfaitTable;