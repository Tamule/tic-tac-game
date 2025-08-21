export default function Reset({ onReset }) {
  return (
    <button 
      onClick={onReset} 
      style={{ marginTop: "20px", padding: "10px 20px", fontSize: "16px" }}
    >
      Reset Game
    </button>
  );
}
