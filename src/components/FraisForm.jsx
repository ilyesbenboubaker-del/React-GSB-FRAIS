import React, { useState, useEffect } from "react";
import "../styles/FraisForm.css";

function FraisForm({ frais = null, onSubmit }) {
  const [idFrais, setIdFrais] = useState(null);
  const [anneeMois, setAnneeMois] = useState("");
  const [nbJustificatifs, setNbJustificatifs] = useState("");
  const [montant, setMontant] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (frais) {
      setIdFrais(frais.id_frais);
      setAnneeMois(frais.anneemois || "");
      setNbJustificatifs(frais.nbjustificatifs || "");
      setMontant(frais.montantvalide || "");
    }
  }, [frais]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await onSubmit({
        id_frais: idFrais,
        anneemois: anneeMois,
        nbjustificatifs: parseInt(nbJustificatifs, 10),
        montantvalide: parseFloat(montant),
      });
    } catch (err) {
      setError("Erreur lors de l'enregistrement");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="frais-form" onSubmit={handleSubmit}>
      <h2>{frais ? "Modifier le frais" : "Saisir un frais"}</h2>
      {error && <p className="error-message">{error}</p>}

      <div className="form-group">
        <label>Année-Mois</label>
        <input
          type="text"
          value={anneeMois}
          onChange={(e) => setAnneeMois(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Nombre de justificatifs</label>
        <input
          type="number"
          value={nbJustificatifs}
          onChange={(e) => setNbJustificatifs(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Montant</label>
        <input
          type="number"
          step="0.01"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
        />
      </div>

      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? "Enregistrement..." : frais ? "Mettre à jour" : "Ajouter"}
      </button>
    </form>
  );
}

export default FraisForm;