const Pagination = () => {
  return (
    <div style={{ marginTop: "20px", display: "flex", justifyContent: "right", gap: "6px" }}>
      <button style={btn}>Trước</button>
      {[1, 2, 3, 4, 5].map((p) => (
        <button key={p} style={btn}>{p}</button>
      ))}
      <button style={btn}>Sau</button>
    </div>
  );
};

const btn = {
  padding: "6px 12px",
  border: "1px solid #ccc",
  backgroundColor: "#fff",
  cursor: "pointer",
};

export default Pagination;
