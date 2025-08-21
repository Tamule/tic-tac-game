export default function Tile({ value, onClick }) {
  return (
    <button 
      onClick={onClick} 
      style={{
        width: "100px",
        height: "100px",
        fontSize: "2rem",
        cursor: "pointer"
      }}
    >
      {value}
    </button>
  );
}
