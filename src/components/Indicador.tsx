import React from "react";
import "../styles/Indicador.css";

interface IndicadorProps {
  texto: string;
  cor: "vermelho" | "marrom" | "verde";
}

export const Indicador: React.FC<IndicadorProps> = ({ texto, cor }) => {
  return <div className={`indicador ${cor}`}>{texto}</div>;
};
