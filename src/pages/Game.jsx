import { useState, useEffect } from "react";
import Board from "../components/Board";
import GameOver from "../components/GameOver";
import Reset from "../components/Reset";
import "../css/Game.css"; 

const PLAYER_X = "X";
const PLAYER_O = "O";

export default function Game() {
  const [tiles, setTiles] = useState(Array(9).fill(null));
  const [playerTurn, setPlayerTurn] = useState(PLAYER_X);
  const [winner, setWinner] = useState(null);

  const handleTileClick = (index) => {
    if (tiles[index] !== null || winner) return;
    const newTiles = [...tiles];
    newTiles[index] = playerTurn;
    setTiles(newTiles);
    setPlayerTurn(playerTurn === PLAYER_X ? PLAYER_O : PLAYER_X);
  };

  const checkWinner = (tiles) => {
    const winningCombos = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], 
      [0, 3, 6], [1, 4, 7], [2, 5, 8], 
      [0, 4, 8], [2, 4, 6]            
    ];
    for (let combo of winningCombos) {
      const [a, b, c] = combo;
      if (tiles[a] && tiles[a] === tiles[b] && tiles[a] === tiles[c]) {
        return tiles[a];
      }
    }
    if (tiles.every((tile) => tile !== null)) return "Draw";
    return null;
  };

  useEffect(() => {
    const result = checkWinner(tiles);
    if (result) setWinner(result);
  }, [tiles]);

  const handleReset = () => {
    setTiles(Array(9).fill(null));
    setPlayerTurn(PLAYER_X);
    setWinner(null);
  };

  return (
    <div className="game-container">
      <h1 className="game-title">Tic Tac Toe</h1>
      <p className="game-turn">Turn: {playerTurn}</p>
      <Board tiles={tiles} onTileClick={handleTileClick} />
      <GameOver winner={winner} />
      <Reset onReset={handleReset} />
    </div>
  );
}
