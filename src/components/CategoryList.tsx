// =========================================================
// [BTVN LAB 1 - BÀI 2] DANH SÁCH DANH MỤC TỰ ĐỘNG (src/components/CategoryList.tsx)
// =========================================================
import type { Product } from "../data/products";

// Kiểu Props nhận vào danh sách sản phẩm
type Props = {
  items: Product[];
};

export default function CategoryList({ items }: Props) {
  // Dùng new Set(...) lọc bỏ các tên danh mục bị trùng rồi chuyển lại thành mảng bằng Array.from(...)
  const categories = Array.from(new Set(items.map((p) => p.category)));

  return (
    <div className="container category-container">
      <div className="category-list">
        <span className="category-label">Danh mục:</span>
        <button className="category-pill active">Tất cả</button>
        {/* Duyệt qua từng danh mục bằng map; key={cat} giúp React phân biệt từng nút */}
        {categories.map((cat) => (
          <button key={cat} className="category-pill">
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
