

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  studentId: number | null;
}

const ConfirmModal = ({ open, onClose, onConfirm, studentId }: ConfirmModalProps) => {
  if (!open || studentId === null) return null;

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>Xóa sinh viên</h3>
        <p>Bạn chắc chắn muốn xóa sinh viên ID &lt;{studentId}&gt;?</p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={onClose} style={cancelBtn}>Hủy</button>
          <button onClick={onConfirm} style={deleteBtn}>Xóa</button>
        </div>
      </div>
    </div>
  );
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

export default ConfirmModal;
