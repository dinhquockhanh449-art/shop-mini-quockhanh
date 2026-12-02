import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";

// Kiểu dữ liệu Props nhận từ component cha (ProductList)
type Props = {
  product: Product;
  // Callback: hàm do cha truyền xuống, con chỉ gọi khi người dùng bấm nút chứ không tự sửa state
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  // Kiểm tra trạng thái hết hàng dựa vào tồn kho (stock === 0)
  const outOfStock = product.stock === 0;

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        {/* Dùng hàm formatPrice từ Lab 2 để định dạng giá tiền Việt Nam */}
        <p className="product-price">{formatPrice(product.price)}</p>

        {/* Hiển thị có điều kiện: chỉ hiện nhãn đỏ khi hết hàng */}
        {outOfStock && <span className="badge-out">Hết hàng</span>}

        {/* Khóa nút khi hết hàng; bọc trong arrow function () => onAdd(product) để chỉ chạy khi click */}
        <button className="btn" disabled={outOfStock} onClick={() => onAdd(product)}>
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}
