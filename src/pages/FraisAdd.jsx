import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import FraisForm from "../components/FraisForm";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://gsb.julliand.etu.lmdsio.com/api/";

function FraisAdd() {
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const handleAddFrais = async (fraisData) => {
    try {
      await axios.post(
        `${API_URL}frais/ajout`,
        { ...fraisData, id_visiteur: user.id_visiteur },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/dashboard");
    } catch (error) {
      console.error("Erreur lors de l'ajout du frais :", error);
      throw error;
    }
  };

  return (
    <div>
      <h1>Ajouter un frais</h1>
      <FraisForm onSubmit={handleAddFrais} />
    </div>
  );
}

export default FraisAdd;
