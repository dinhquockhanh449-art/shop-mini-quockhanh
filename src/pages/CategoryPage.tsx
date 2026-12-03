// =========================================================
// [BTVN LAB 4 - BÀI 1] TRANG DANH MỤC - URL: "/category/:name"
// Nhiệm vụ: Đọc tên danh mục từ URL, tải danh sách sản phẩm và chỉ hiển thị món thuộc danh mục đó
// =========================================================
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";

export default function CategoryPage() {
  // 1. Đọc tham số :name từ URL và giải mã ký tự tiếng Việt (ví dụ "Th%E1%BB%9Di%20trang" -> "Thời trang")
  const { name } = useParams();
  const categoryName = name ? decodeURIComponent(name) : "";

  // 2. State quản lý danh sách đã lọc, trạng thái đang tải và lỗi
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 3. Tải lại danh sách mỗi khi tên danh mục [categoryName] thay đổi
  useEffect(() => {
    let cancelled = false;

    async function loadByCategory() {
      setLoading(true);
      setError("");
      try {
        const data = await getProducts();
        if (!cancelled) {
          // Chỉ giữ lại các sản phẩm có p.category trùng khớp categoryName
          setProducts(data.filter((p) => p.category === categoryName));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Đã xảy ra lỗi khi tải dữ liệu");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadByCategory();
    return () => {
      cancelled = true;
    };
  }, [categoryName]);

  // 4. Hiển thị trạng thái tải / lỗi
  if (loading) return <p className="container status">Đang tải sản phẩm...</p>;
  if (error) return <p className="container status error">{error}</p>;

  // 5. Hiển thị nút quay về trang chủ và lưới sản phẩm thuộc danh mục
  return (
    <>
      <div className="container category-header">
        <Link to="/" className="back-link">
          ← Quay lại tất cả sản phẩm
        </Link>
      </div>
      <ProductList title={`Danh mục: ${categoryName}`} items={products} />
    </>
  );
}
