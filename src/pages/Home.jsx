import { Link } from "react-router-dom";
import "../css/Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to Tic Tac Toe</h1>

      <Link to="/game">
        <button className="start-button">Start Game</button>
      </Link>
    </div>
  );
}
