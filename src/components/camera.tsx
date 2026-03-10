import React from "react";
import "../styles/Camera.css";

interface CameraProps {
  url: string; // pode ser um link de stream ou imagem
}

export const Camera: React.FC<CameraProps> = ({ url }) => {
  return (
    <div className="camera">
      <h3>Visualização da Câmera</h3>
      <img src={url} alt="Câmera do Robô" />
    </div>
  );
};
