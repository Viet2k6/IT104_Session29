import axios from "axios";

const BASE_URL = "http://localhost:3002/student";

export const getAllStudents = async () => {
  try {
    const res = await axios.get(BASE_URL);
    return res.data;
  } catch (err) {
    console.error("Lỗi khi gọi API:", err);
    return [];
  }
};

export const getStudentById = async (id: number) => {
  try {
    const res = await axios.get(`${BASE_URL}/${id}`);
    if (res.data) {
      console.log("Thông tin sinh viên:", res.data);
    } else {
      console.log("Không tìm thấy bản ghi");
    }
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        console.log("Không tìm thấy bản ghi");
      } else {
        console.error("Lỗi khi gọi API:", error.message);
      }
    } else {
      console.error("Lỗi không xác định:", error);
    }
  }
};

export const createStudent = async () => {
  const newStudent = {
    student_name: "Trần Văn E",
    email: "them@example.com",
    address: "Quảng Nam",
    phone: "0987654321",
    status: true,
    created_at: new Date().toLocaleDateString("vi-VN")
  };

  try {
    const res = await axios.post(BASE_URL, newStudent);
    console.log("Sinh viên đã được thêm:", res.data);
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error("Lỗi khi thêm sinh viên:", error.message);
    } else {
      console.error("Lỗi không xác định:", error);
    }
  }
};

export const deleteStudentById = async (id: number) => {
  try {
    await axios.delete(`${BASE_URL}/${id}`);
    console.log("Đã xóa sinh viên ID:", id);
  } catch (error) {
    console.error(" Lỗi khi xóa sinh viên:", error);
  }
};

