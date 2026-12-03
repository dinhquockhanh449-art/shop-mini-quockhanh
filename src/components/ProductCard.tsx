import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

// ProductCard lấy trực tiếp hàm add từ CartContext (không cần nhận prop onAdd qua nhiều tầng nữa)
export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const outOfStock = product.stock === 0;

  return (
    <div className="product-card">
      {/* Bấm vào ảnh hoặc tên sản phẩm sẽ chuyển sang trang chi tiết /products/:id */}
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p className="product-price">{formatPrice(product.price)}</p>
        {outOfStock && <span className="badge-out">Hết hàng</span>}
        <button className="btn" disabled={outOfStock} onClick={() => add(product)}>
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}
