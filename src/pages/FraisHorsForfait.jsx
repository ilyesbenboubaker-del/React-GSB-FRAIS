import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useParams, useNavigate } from "react-router-dom";
import FraisHorsForfaitTable from "../components/FraisHorsForfaitTable";
import "../styles/FraisHorsForfait.css";

const API_URL = "http://gsb.julliand.etu.lmdsio.com/api/";

function FraisHorsForfait() {
  const { token } = useAuth();
  const { id } = useParams();
  const [fraisHF, setFraisHF] = useState([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFraisHF = async () => {
      const response = await axios.get(`${API_URL}fraisHF/liste/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = response.data;
      setFraisHF(data);

      let somme = 0;
      data.forEach((f) => {
        somme += parseFloat(f.montant_fraishorsforfait || 0);
      });

      setTotal(somme);
    };

    if (token) fetchFraisHF();
  }, [id, token]);

  return (
    <div className="frais-hf-container">
      <h1>Frais hors forfait</h1>

      <FraisHorsForfaitTable fraisHF={fraisHF} idFrais={id} />

      <p>
        <b>Total :</b> {total.toFixed(2)} €
      </p>

      <button onClick={() => navigate(`/frais/${id}/hors-forfait/ajouter`)}>
        Ajouter un frais hors forfait
      </button>
    </div>
  );
}

export default FraisHorsForfait;