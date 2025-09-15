import { useEffect, useState } from "react";
import {
  getAllStudents,
  getStudentById,

  deleteStudentById
} from "../api/student";

export interface Student {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
}

const StudentTable = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const fetchStudents = () => {
    getAllStudents().then(setStudents);
  };

  useEffect(() => {
    fetchStudents();
    getStudentById(2); 
  }, []);

  const handleDeleteClick = (id: number) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedId !== null) {
      await deleteStudentById(selectedId);
      setShowModal(false);
      setSelectedId(null);
      fetchStudents();
    }
  };

  return (
    <div>
      <h3 style={{ marginBottom: "16px" }}>Danh sách sinh viên</h3>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#f2f2f2" }}>
          <tr>
            <th style={thStyle}><input type="checkbox" /></th>
            <th style={thStyle}>Tên sinh viên</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Địa chỉ</th>
            <th style={thStyle}>Số điện thoại</th>
            <th style={thStyle}>Lựa chọn</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td style={tdStyle}><input type="checkbox" /></td>
              <td style={tdStyle}>{s.student_name}</td>
              <td style={tdStyle}>{s.email}</td>
              <td style={tdStyle}>{s.address}</td>
              <td style={tdStyle}>{s.phone}</td>
              <td style={tdStyle}>
                <button style={iconBtn} onClick={() => getStudentById(s.id)}>✏️</button>
                <button style={iconBtn} onClick={() => handleDeleteClick(s.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ marginTop: "10px" }}>Hiển thị {students.length}/10 bản ghi</p>

      {showModal && selectedId !== null && (
        <div style={overlay}>
          <div style={modal}>
            <h3>Xóa sinh viên</h3>
            <p>Bạn chắc chắn muốn xóa sinh viên &lt;ID {selectedId}&gt;?</p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <button onClick={() => setShowModal(false)} style={cancelBtn}>Hủy</button>
              <button onClick={handleConfirmDelete} style={deleteBtn}>Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const thStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  textAlign: "center" as const,
};

const tdStyle = {
  padding: "10px",
  border: "1px solid #ddd",
  textAlign: "center" as const,
};

const iconBtn = {
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: "16px",
  margin: "0 4px",
};

const overlay = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modal = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "8px",
  width: "300px",
};

const cancelBtn = {
  backgroundColor: "#ccc",
  border: "none",
  padding: "8px 12px",
  cursor: "pointer",
};

const deleteBtn = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  padding: "8px 12px",
  cursor: "pointer",
};

export default StudentTable;
