import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";
import { products } from "./data/products";
import type { Product } from "./data/products";
import { filterProducts, getCategories } from "./utils/product";
import type { SortOrder } from "./utils/product";
import { addToCart, countItems, removeFromCart, updateQuantity } from "./utils/cart";
import type { CartItem } from "./utils/cart";
import "./App.css";

function App() {
  // Giữ nguyên tên shop theo yêu cầu của dự án Shopmini_QuocKhanh
  const shopName = "Shopmini_QuocKhanh";

  // 1. State: toàn bộ dữ liệu thay đổi theo thao tác người dùng đều tập trung tại component cha (App)
  const [cart, setCart] = useState<CartItem[]>([]);            // Danh sách các món trong giỏ hàng
  const [keyword, setKeyword] = useState("");                  // Từ khóa tìm kiếm
  const [category, setCategory] = useState("");                // Danh mục đang chọn ("" là tất cả)
  const [sort, setSort] = useState<SortOrder | "">("");        // Thứ tự sắp xếp giá ("asc" | "desc" | "")
  const [showCart, setShowCart] = useState(false);             // Bật/tắt khung giỏ hàng CartPanel
  const [inStockOnly, setInStockOnly] = useState(false);       // Bài tập về nhà 2: chỉ hiện sản phẩm còn hàng

  // 2. Giá trị suy ra từ state (Derived State): tính lại mỗi lần render, không cần lưu state riêng
  // Lưu ý: category || undefined chuyển chuỗi rỗng "" thành undefined để filterProducts bỏ qua lọc danh mục
  const filteredProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  // Nếu bật checkbox "Chỉ hiện sản phẩm còn hàng" thì lọc tiếp những món có stock > 0
  const visibleProducts = inStockOnly
    ? filteredProducts.filter((p) => p.stock > 0)
    : filteredProducts;

  // 3. Các hàm xử lý sự kiện (Event Handlers):
  // Luôn dùng dạng setCart((prev) => ...) và hàm thuần từ Lab 2 để tạo mảng mới (bất biến), không sửa trực tiếp state cũ
  const handleAdd = (product: Product) => {
    setCart((prev) => addToCart(prev, product));
    setShowCart(true); // Tự động mở khung giỏ hàng khi bấm thêm sản phẩm
  };

  const handleChangeQuantity = (productId: number, quantity: number) => {
    setCart((prev) => updateQuantity(prev, productId, quantity));
  };

  const handleRemove = (productId: number) => {
    setCart((prev) => removeFromCart(prev, productId));
  };

  // Bài tập về nhà 1: Xóa sạch toàn bộ sản phẩm trong giỏ hàng
  const handleClear = () => {
    setCart([]);
  };

  return (
    <>
      {/* Header nhận tổng số lượng tính bằng countItems(cart) và hàm bật/tắt khung giỏ */}
      <Header
        shopName={shopName}
        cartCount={countItems(cart)}
        onCartClick={() => setShowCart(!showCart)}
      />

      <main>
        {/* Thanh tìm kiếm & lọc có kiểm soát: truyền thẳng hàm setState vì khớp chữ ký (value) => void */}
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

        {/* Danh sách sản phẩm sau khi lọc, truyền hàm handleAdd xuống để từng ProductCard gọi */}
        <ProductList title="Sản phẩm" items={visibleProducts} onAdd={handleAdd} />
      </main>

      {/* Hiển thị có điều kiện: chỉ vẽ CartPanel khi showCart === true */}
      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClear={handleClear}
          onClose={() => setShowCart(false)}
        />
      )}

      <Footer shopName={shopName} />
    </>
  );
}

export default App;
