import { useEffect, useState } from "react";

export default function App() {
  const [playerX, setPlayerX] = useState(150);
  const [opponents, setOpponents] = useState([
    { x: 50, y: 0 },
    { x: 250, y: -200 },
    { x: 150, y: -400 },
  ]);
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);
  const [speed, setSpeed] = useState(5); // velocidad inicial
  const [score, setScore] = useState(0); // puntaje

  // Movimiento del jugador con flechas (PC)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver || win) return;
      if (e.key === "ArrowLeft" && playerX > 0) setPlayerX((prev) => prev - 20);
      if (e.key === "ArrowRight" && playerX < 300) setPlayerX((prev) => prev + 20);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [playerX, gameOver, win]);

  // Movimiento de los oponentes + puntaje
  useEffect(() => {
    if (gameOver || win) return;

    const interval = setInterval(() => {
      setOpponents((prev) =>
        prev.map((car) => {
          let newY = car.y + speed;
          if (newY > 500) {
            newY = -200; // reiniciar desde arriba
          }
          return { ...car, y: newY };
        })
      );
      setScore((prev) => prev + 1);
    }, 100);

    return () => clearInterval(interval);
  }, [speed, gameOver, win]);

  // Incrementar velocidad con el tiempo
  useEffect(() => {
    if (gameOver || win) return;

    const interval = setInterval(() => {
      setSpeed((prev) => Math.min(prev + 1, 25));
    }, 3000);
    return () => clearInterval(interval);
  }, [gameOver, win]);

  // Colisiones
  useEffect(() => {
    for (let car of opponents) {
      if (
        car.y + 50 > 430 &&
        car.y < 480 &&
        Math.abs(car.x - playerX) < 50
      ) {
        setGameOver(true);
      }
    }
  }, [opponents, playerX]);

  return (
    <div
      style={{
        width: "400px",
        height: "500px",
        margin: "20px auto",
        position: "relative",
        background: "linear-gradient(#444 50%, #333 50%)",
        backgroundSize: "40px 40px",
        border: "4px solid black",
        overflow: "hidden",
      }}
    >
      {/* Puntaje */}
      <div
        style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          fontSize: "20px",
          color: "white",
          fontWeight: "bold",
        }}
      >
        🏁 Puntos: {score}
      </div>

      {/* Carro del jugador */}
      <div
        style={{
          width: "50px",
          height: "50px",
          background: "red",
          position: "absolute",
          bottom: "20px",
          left: playerX,
          borderRadius: "10px",
        }}
      ></div>

      {/* Carros rivales */}
      {opponents.map((car, i) => (
        <div
          key={i}
          style={{
            width: "50px",
            height: "50px",
            background: "blue",
            position: "absolute",
            top: car.y,
            left: car.x,
            borderRadius: "10px",
          }}
        ></div>
      ))}

      {/* Mensaje fin */}
      {gameOver && (
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "20%",
            fontSize: "30px",
            fontWeight: "bold",
            color: "white",
            textAlign: "center",
          }}
        >
          🚨 GAME OVER <br /> Puntos: {score}
        </div>
      )}

      {/* Botones de control táctil (para celular) */}
      {!gameOver && (
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            width: "100%",
            display: "flex",
            justifyContent: "space-around",
          }}
        >
          <button
            onClick={() => setPlayerX((prev) => Math.max(prev - 20, 0))}
            style={{
              width: "80px",
              height: "60px",
              fontSize: "30px",
              borderRadius: "10px",
              border: "2px solid black",
              background: "#eee",
            }}
          >
            ⬅️
          </button>
          <button
            onClick={() => setPlayerX((prev) => Math.min(prev + 20, 300))}
            style={{
              width: "80px",
              height: "60px",
              fontSize: "30px",
              borderRadius: "10px",
              border: "2px solid black",
              background: "#eee",
            }}
          >
            ➡️
          </button>
        </div>
      )}
    </div>
  );
}
