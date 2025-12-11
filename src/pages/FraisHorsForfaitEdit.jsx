import React from "react";
import { useParams } from "react-router-dom";
import FraisHorsForfaitForm from "../components/FraisHorsForfaitForm";

function FraisHorsForfaitEdit() {
  const { id, idHF } = useParams();
  return <FraisHorsForfaitForm idFrais={id} idHF={idHF} />;
}

export default FraisHorsForfaitEdit;

