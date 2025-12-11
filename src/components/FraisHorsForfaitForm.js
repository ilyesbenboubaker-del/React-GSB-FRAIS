import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import "../styles/FraisHorsForfait.css";

const API_URL = "http://gsb.julliand.etu.lmdsio.com/api/";

function FraisHorsForfaitForm() {
  const { id } = useParams(); // null = ajout, sinon modification
  const navigate = useNavigate();
  const { token, user } = useAuth();

  const [date, setDate] = useState("");
  const [libelle, setLibelle] = useState("");
  const [montant, setMontant] = useState("");

  useEffect(() => {
    if (id) {
      axios.get(`${API_URL}fraisHF/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const f = res.data;
        setDate(f.date_fraishorsforfait);
        setLibelle(f.libelle_fraishorsforfait);
        setMontant(f.montant_fraishorsforfait);
      })
      .catch((err) => console.error("Erreur chargement frais HF :", err));
    }
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      date_fraishorsforfait: date,
      libelle_fraishorsforfait: libelle,
      montant_fraishorsforfait: parseFloat(montant),
      id_visiteur: user.id_visiteur,
    };

    try {
      if (id) {
        await axios.put(`${API_URL}fraisHF/modifier/${id}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(`${API_URL}fraisHF/ajouter`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      navigate("/frais/hors-forfait");
    } catch (error) {
      console.error("Erreur lors de l'envoi :", error);
    }
  };

  return (
    <form className="frais-hf-form" onSubmit={handleSubmit}>
      <h2>{id ? "Modifier" : "Ajouter"} un frais hors forfait</h2>
      <div>
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </div>
      <div>
        <label>Libellé</label>
        <input type="text" value={libelle} onChange={(e) => setLibelle(e.target.value)} required />
      </div>
      <div>
        <label>Montant</label>
        <input type="number" step="0.01" value={montant} onChange={(e) => setMontant(e.target.value)} required />
      </div>
      <button type="submit">{id ? "Mettre à jour" : "Ajouter"}</button>
    </form>
  );
}

export default FraisHorsForfaitForm;
