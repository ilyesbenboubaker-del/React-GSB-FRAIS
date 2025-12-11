import React from "react";
import { useParams } from "react-router-dom";
import FraisHorsForfaitForm from "../components/FraisHorsForfaitForm";

function FraisHorsForfaitAdd() {
  const { id } = useParams();
  return <FraisHorsForfaitForm idFrais={id} />;
}

export default FraisHorsForfaitAdd;

