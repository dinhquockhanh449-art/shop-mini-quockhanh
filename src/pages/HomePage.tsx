// =========================================================
// [LAB 4] TRANG CHỦ - URL: "/" (src/pages/HomePage.tsx)
// Nhiệm vụ: Tải danh sách sản phẩm từ JSON bằng useEffect, xử lý 3 trạng thái
// (đang tải / lỗi / có dữ liệu) và kết hợp bộ lọc SearchBar của Lab 3
// =========================================================
import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  // 1. State quản lý dữ liệu gọi từ API giả (/data/products.json)
  const [products, setProducts] = useState<Product[]>([]); // Mảng sản phẩm tải về
  const [loading, setLoading] = useState(true);            // Trạng thái đang tải
  const [error, setError] = useState("");                  // Chuỗi thông báo lỗi (nếu gọi thất bại)

  // 2. State điều khiển bộ lọc tìm kiếm (chuyển từ App của Lab 3 sang đây)
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);

  // 3. Gọi dữ liệu đúng 1 lần khi trang vừa hiển thị (mảng phụ thuộc rỗng [])
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))          // Thành công: lưu danh sách vào state
      .catch((err: Error) => setError(err.message)) // Thất bại: lưu câu báo lỗi
      .finally(() => setLoading(false));          // Dù thành công hay lỗi đều tắt chữ "Đang tải"
  }, []);

  // 4. Hiển thị sớm nếu đang tải hoặc có lỗi
  if (loading) return <p className="container status">Đang tải sản phẩm...</p>;
  if (error) return <p className="container status error">{error}</p>;

  // 5. Tính toán danh sách hiển thị (Derived State): lọc bằng hàm filterProducts (Lab 2)
  // category || undefined biến chuỗi rỗng "" thành undefined để bỏ qua điều kiện lọc danh mục
  const filtered = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  // Nếu người dùng tích checkbox "Chỉ hiện sản phẩm còn hàng" thì lọc tiếp stock > 0
  const visible = inStockOnly
    ? filtered.filter((p) => p.stock > 0)
    : filtered;

  // 6. Vẽ giao diện gồm thanh SearchBar và lưới ProductList
  return (
    <>
      <SearchBar
        keyword={keyword}
        category={category}
        sort={sort}
        categories={getCategories(products)}
        inStockOnly={inStockOnly}
        onKeywordChange={setKeyword}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        onInStockOnlyChange={setInStockOnly}
      />
      <ProductList title="Sản phẩm" items={visible} />
    </>
  );
}
