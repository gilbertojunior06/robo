import React from "react";
import "../styles/Robo.css";

export const Robo: React.FC = () => {
  return (
    <div className="robo">
      <img src="robot.png" alt="Robô FANUC" />
      <p>FANUC Robot LR Mate 200iD</p>
    </div>
  );
};
