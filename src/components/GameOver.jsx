export default function GameOver({ winner }) {
  if (!winner) return null;
  return (
    <h2 style={{ color: "red" }}>
      {winner === "Draw" ? "It's a Draw!" : `${winner} Wins!`}
    </h2>
  );
}
