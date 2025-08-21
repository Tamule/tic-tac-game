import Tile from "./Tile";

export default function Board({ tiles, onTileClick }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 100px)",
      gap: "5px",
      margin: "20px auto",
      width: "max-content"
    }}>
      {tiles.map((tile, index) => (
        <Tile key={index} value={tile} onClick={() => onTileClick(index)} />
      ))}
    </div>
  );
}
