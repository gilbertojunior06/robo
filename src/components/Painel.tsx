import React, { useState } from "react";
import { Botao } from "./Botao";
import { Indicador } from "./Indicador";
import { Robo } from "./Robo";
import { Camera } from "./camera";
import "../styles/Painel.css";

// Importando programas
import { executarHome } from "../programas/home";
import { executarSleep } from "../programas/sleep";
import { executarRunning } from "../programas/running";
import { executarPGM1 } from "../programas/pgm1";
import { executarPGM2 } from "../programas/pgm2";
import { executarPGM3 } from "../programas/pgm3";

// Importando idiomas
import { pt } from "../indiomas/pt";
import { en } from "../indiomas/en";
import { es } from "../indiomas/es";
import { fr } from "../indiomas/fr";
import { de } from "../indiomas/de";
import { it } from "../indiomas/it";
import { jp } from "../indiomas/jp";

const idiomas = { pt, en, es, fr, de, it, jp };

export const Painel: React.FC = () => {
  const [status, setStatus] = useState({
    running: false,
    sleep: false,
    home: false,
    pgm1: false,
    pgm2: false,
    pgm3: false,
  });

  const [idioma, setIdioma] = useState<keyof typeof idiomas>("pt");
  const t = idiomas[idioma];

  const [log, setLog] = useState<string[]>([]);

  const addLog = (mensagem: string) => {
    const msgTraduzida =
      idioma === "en"
        ? `${mensagem} is running`
        : idioma === "es"
        ? `${mensagem} está funcionando`
        : `${mensagem} está em funcionamento`;

    setLog((prev) => [...prev, `${new Date().toLocaleTimeString()} - ${msgTraduzida}`]);
  };

  const handleHome = () => {
    setStatus({ ...status, home: true, sleep: false, running: false });
    executarHome().forEach(p => addLog(p));
  };

  const handleSleep = () => {
    setStatus({ ...status, sleep: true, home: false, running: false });
    executarSleep().forEach(p => addLog(p));
  };

  const handleRunning = () => {
    setStatus({ ...status, running: true, sleep: false, home: false });
    executarRunning().forEach(p => addLog(p));
  };

  const handlePGM1 = () => {
    setStatus({ ...status, pgm1: true });
    executarPGM1().forEach(p => addLog(p));
  };

  const handlePGM2 = () => {
    setStatus({ ...status, pgm2: true });
    executarPGM2().forEach(p => addLog(p));
  };

  const handlePGM3 = () => {
    setStatus({ ...status, pgm3: true });
    executarPGM3().forEach(p => addLog(p));
  };

  return (
    <div className="painel">
      {/* Cabeçalho com seletor de idioma no lado esquerdo */}
      <div className="cabecalho">
        <div className="idioma">
          <label>Idioma: </label>
          <select value={idioma} onChange={(e) => setIdioma(e.target.value as keyof typeof idiomas)}>
            <option value="pt">Português</option>
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="it">Italiano</option>
            <option value="jp">日本語</option>
          </select>
        </div>
      </div>

      {/* Coluna de botões */}
      <div className="coluna">
      <Botao label={t.home} onClick={handleHome} className="botao botao-laranja" />
      <Botao label={t.sleep} onClick={handleSleep} className="botao botao-preto" />
      <Botao label={t.running} onClick={handleRunning} className="botao botao-verde" />

      <h3>{t.enablePrograms}</h3>

      <Botao label={t.callPGM1} onClick={handlePGM1} className="botao botao-roxo" />
      <Botao label={t.callPGM2} onClick={handlePGM2} className="botao botao-azul" />
      <Botao label={t.callPGM3} onClick={handlePGM3} className="botao botao-vermelho" />

      </div>

      {/* Coluna de indicadores */}
      <div className="coluna">
        <h3>{t.status}</h3>
        <Indicador texto={t.running} cor={status.running ? "vermelho" : "marrom"} />
        <Indicador texto={t.sleep} cor={status.sleep ? "vermelho" : "marrom"} />
        <Indicador texto={t.home} cor={status.home ? "vermelho" : "marrom"} />
        <Indicador texto="PGM Rampa 1" cor={status.pgm1 ? "verde" : "marrom"} />
        <Indicador texto="PGM Rampa 2" cor={status.pgm2 ? "verde" : "marrom"} />
        <Indicador texto="PGM Rampa 3" cor={status.pgm3 ? "verde" : "marrom"} />
      </div>

      {/* Coluna do robô */}
      <Robo />

      {/* Coluna da câmera */}
      <Camera url="/camera.jpg" />

      {/* Log de comandos */}
      <div className="log">
        <h3>{t.log}</h3>
        <ul>
          {log.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
