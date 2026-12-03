// =========================================================
// [LAB 1 -> LAB 4] LƯỚI HIỂN THỊ DANH SÁCH SẢN PHẨM (src/components/ProductList.tsx)
// - Lab 1: Nhận title, items và duyệt mảng bằng .map() có key={p.id}
// - Lab 3: Hiện số lượng ({items.length}) và thông báo khi không tìm thấy sản phẩm
// - Lab 4: Bỏ prop onAdd vì ProductCard đã gọi trực tiếp CartContext
// =========================================================
import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
};

export default function ProductList({ title, items }: Props) {
  return (
    <section className="container">
      {/* Tiêu đề khu vực kèm tổng số sản phẩm đang hiển thị */}
      <h2 className="section-title">
        {title} <small>({items.length})</small>
      </h2>

      {/* Toán tử 3 ngôi: nếu danh sách rỗng thì báo không tìm thấy, ngược lại vẽ lưới thẻ sản phẩm */}
      {items.length === 0 ? (
        <p className="empty">Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="product-grid">
          {/* Duyệt từng phần tử trong mảng items thành 1 <ProductCard>; key={p.id} là bắt buộc */}
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
