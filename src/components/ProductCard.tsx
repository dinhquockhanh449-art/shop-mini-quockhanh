// =========================================================
// [LAB 1 -> LAB 4] THẺ HIỂN THỊ 1 SẢN PHẨM (src/components/ProductCard.tsx)
// - Lab 1: Hiển thị ảnh, danh mục, tên, giá, nút mua
// - Lab 2: Dùng formatPrice(), hiện nhãn "Hết hàng" & khóa nút khi stock === 0
// - Lab 4: Gắn <Link> sang trang chi tiết /products/:id và gọi add() từ CartContext
// =========================================================
import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  // Lấy trực tiếp hàm add() từ CartContext (không cần nhận prop onAdd qua nhiều tầng nữa)
  const { add } = useCart();

  // Biến kiểm tra trạng thái hết hàng dựa trên số lượng tồn kho
  const outOfStock = product.stock === 0;

  return (
    <div className="product-card">
      {/* Bấm vào ảnh sẽ điều hướng mượt sang trang chi tiết sản phẩm tương ứng */}
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>

      <div className="product-body">
        <span className="product-category">{product.category}</span>

        {/* Bấm vào tên sản phẩm cũng dẫn sang trang chi tiết /products/:id */}
        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        {/* Định dạng giá tiền theo kiểu Việt Nam bằng hàm formatPrice (Lab 2) */}
        <p className="product-price">{formatPrice(product.price)}</p>

        {/* Hiển thị có điều kiện: chỉ vẽ nhãn "Hết hàng" khi outOfStock === true */}
        {outOfStock && <span className="badge-out">Hết hàng</span>}

        {/* Khóa nút khi hết hàng; bọc trong () => add(product) để chỉ chạy khi người dùng bấm */}
        <button className="btn" disabled={outOfStock} onClick={() => add(product)}>
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}
