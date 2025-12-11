import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/FraisHorsForfait.css";

const API_URL = "http://gsb.julliand.etu.lmdsio.com/api/";

function FraisHorsForfaitForm({ idFrais, idHF }) {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [date, setDate] = useState("");
  const [libelle, setLibelle] = useState("");
  const [montant, setMontant] = useState("");

  useEffect(() => {
    if (idHF) {
      axios
        .get(`${API_URL}fraisHF/${idHF}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const f = res.data;
          setDate(f.date_fraishorsforfait);
          setLibelle(f.lib_fraishorsforfait);
          setMontant(f.montant_fraishorsforfait);
        });
    }
  }, [idHF, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (idHF) {
      await axios.post(
        `${API_URL}fraisHF/modif`,
        {
          id_fraisHF: idHF,
          date: date,
          libelle: libelle,
          montant: parseFloat(montant),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    } else {
      await axios.post(
        `${API_URL}fraisHF/ajout`,
        {
          id_frais: idFrais,
          date: date,
          libelle: libelle,
          montant: parseFloat(montant),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    }

    navigate(`/frais/${idFrais}/hors-forfait`);
  };

  return (
    <form className="frais-hf-form" onSubmit={handleSubmit}>
      <h2>{idHF ? "Modifier" : "Ajouter"} un frais hors forfait</h2>

      <div>
        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Libellé</label>
        <input
          type="text"
          value={libelle}
          onChange={(e) => setLibelle(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Montant</label>
        <input
          type="number"
          step="0.01"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          required
        />
      </div>

      <button type="submit">{idHF ? "Mettre à jour" : "Ajouter"}</button>
    </form>
  );
}

export default FraisHorsForfaitForm;