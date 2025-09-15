export const getAllProduct = async () => {
  try {
    const res = await fetch("http://localhost:3001/product");
    if (!res.ok) throw new Error("Lỗi khi gọi API");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Lỗi:", error);
    return [];
  }
};
