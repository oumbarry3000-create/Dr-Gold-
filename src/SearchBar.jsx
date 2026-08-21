export default function SearchBar({ value, onChange, placeholder = "Rechercher..." }) {
  return (
    <div style={{ position: "relative", marginBottom: 14 }}>
      <span style={{
        position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)",
        fontSize: 13, color: "#3d5070", pointerEvents: "none",
      }}>
        🔎
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: "#0a0f1e",
          border: "1px solid #141d2e",
          borderRadius: 9,
          padding: "10px 13px 10px 34px",
          color: "#dde3f0",
          fontFamily: "system-ui,sans-serif",
          fontSize: 13,
          outline: "none",
        }}
      />
      {value && (
        <span
          onClick={() => onChange("")}
          style={{
            position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
            fontSize: 13, color: "#3d5070", cursor: "pointer",
          }}
        >
          ✕
        </span>
      )}
    </div>
  );
}
