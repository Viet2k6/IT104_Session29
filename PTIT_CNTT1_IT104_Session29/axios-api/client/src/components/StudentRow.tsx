import type { Student } from "./StudentTable";

const StudentRow = ({ student }: { student: Student }) => {
  return (
    <tr>
      <td>{student.student_name}</td>
      <td>{student.email}</td>
      <td>{student.address}</td>
      <td>{student.phone}</td>
      <td>
        <button>✏️</button>
        <button>🗑️</button>
      </td>
    </tr>
  );
};

export default StudentRow;
