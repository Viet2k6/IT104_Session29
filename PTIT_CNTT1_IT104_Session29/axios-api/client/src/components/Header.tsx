import { createStudent } from "../api/student";

const Header = () => {
  const handleAddStudent = () => {
    createStudent();
  };

  return (
    <div style={headerStyle}>
      <h2 style={{ color: "white", margin: 0 }}>Quản lý sinh viên</h2>
      <button style={buttonStyle} onClick={handleAddStudent}>
        Thêm mới sinh viên
      </button>
    </div>
  );
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
  backgroundColor: "#007bff",
  padding: "16px",
  borderRadius: "6px",
};

const buttonStyle = {
  backgroundColor: "#28a745",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "4px",
  cursor: "pointer",
};

export default Header;
