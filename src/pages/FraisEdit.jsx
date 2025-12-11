import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import FraisForm from "../components/FraisForm";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://gsb.julliand.etu.lmdsio.com/api/";

function FraisEdit() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [frais, setFrais] = useState(null);

  useEffect(() => {
    const fetchFrais = async () => {
      try {
        const response = await axios.get(`${API_URL}frais/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFrais(response.data);
      } catch (error) {
        console.error("Erreur lors de la récupération du frais :", error);
      }
    };
    if (id && token) fetchFrais();
  }, [id, token]);

  const handleUpdateFrais = async (fraisData) => {
    try {
      await axios.post(`${API_URL}frais/modif`, fraisData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate("/dashboard");
    } catch (error) {
      console.error("Erreur lors de la modification du frais :", error);
      throw error;
    }
  };

  if (!frais) return <div>Chargement du frais...</div>;

  return (
    <div>
      <h1>Modifier un frais</h1>
      <FraisForm frais={frais} onSubmit={handleUpdateFrais} />
    </div>
  );
}

export default FraisEdit;