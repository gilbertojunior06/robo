import React from "react";
import "../styles/Botao.css";

interface BotaoProps {
  label: string;
  onClick?: () => void;
  className?: string;
}

export const Botao: React.FC<BotaoProps> = ({ label, onClick }) => {
  return (
    <button onClick={onClick} className="botao">
      {label}
    </button>
  );
};
