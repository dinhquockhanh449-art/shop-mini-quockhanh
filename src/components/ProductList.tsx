import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

// Props nhận danh sách sản phẩm đã lọc và hàm callback onAdd từ App
type Props = {
  title: string;
  items: Product[];
  onAdd: (product: Product) => void;
};

export default function ProductList({ title, items, onAdd }: Props) {
  return (
    <section className="container">
      {/* Hiển thị tiêu đề kèm tổng số lượng sản phẩm đang khớp điều kiện lọc */}
      <h2 className="section-title">
        {title} <small>({items.length})</small>
      </h2>

      {/* Toán tử 3 ngôi: nếu danh sách rỗng thì báo không tìm thấy, ngược lại vẽ lưới sản phẩm */}
      {items.length === 0 ? (
        <p className="empty">Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="product-grid">
          {/* Duyệt mảng bằng map, truyền key duy nhất (p.id) và chuyền tiếp hàm onAdd xuống ProductCard */}
          {items.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}
