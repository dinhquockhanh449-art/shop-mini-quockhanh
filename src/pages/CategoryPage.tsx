import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";

// Bài tập về nhà 1: Trang hiển thị danh sách sản phẩm theo danh mục (/category/:name)
export default function CategoryPage() {
  const { name } = useParams();
  const categoryName = name ? decodeURIComponent(name) : "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadByCategory() {
      setLoading(true);
      setError("");
      try {
        const data = await getProducts();
        if (!cancelled) {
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

  if (loading) return <p className="container status">Đang tải sản phẩm...</p>;
  if (error) return <p className="container status error">{error}</p>;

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
