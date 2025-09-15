import { useEffect, useState } from "react";
import { getAllProduct } from "../api/product";

interface Product {
  id: number;
  productName: string;
  image: string;
  price: number;
  quantity: number;
  created_at: string;
}

const ProductTable = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getAllProduct().then(setProducts);
  }, []);

  return (
    <div>
      <h2 style={{textAlign: "center"}}>Danh sách sản phẩm</h2>
      <table border={1} cellPadding={8} style={{ width: "100%", textAlign: "center" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên sản phẩm</th>
            <th>Ảnh</th>
            <th>Giá</th>
            <th>Số lượng</th>
            <th>Ngày tạo</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.productName}</td>
              <td>
                <img src={p.image} alt={p.productName} width={80} />
              </td>
              <td>{p.price.toLocaleString()}₫</td>
              <td>{p.quantity}</td>
              <td>{new Date(p.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
