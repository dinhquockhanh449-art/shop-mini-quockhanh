// =========================================================
// [LAB 4] COMPONENT GỐC KHAI BÁO CÁC ĐƯỜNG DẪN (src/App.tsx)
// Toàn bộ bản đồ điều hướng (Sitemap) của ShopMini được khai báo tại đây
// =========================================================
import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CategoryPage from "./pages/CategoryPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

function App() {
  return (
    <Routes>
      {/* Route cha bọc bằng Layout để mọi trang đều dùng chung Header ở trên và Footer ở dưới */}
      <Route element={<Layout />}>
        {/* Đường dẫn "/" -> Trang chủ (index đại diện cho đường dẫn gốc) */}
        <Route index element={<HomePage />} />
        {/* Đường dẫn "/products/:id" -> Trang chi tiết sản phẩm (:id là tham số động) */}
        <Route path="products/:id" element={<ProductDetailPage />} />
        {/* [BTVN Lab 4 - Bài 1] Đường dẫn "/category/:name" -> Trang sản phẩm theo danh mục */}
        <Route path="category/:name" element={<CategoryPage />} />
        {/* Đường dẫn "/cart" -> Trang giỏ hàng */}
        <Route path="cart" element={<CartPage />} />
        {/* Đường dẫn "/about" -> Trang giới thiệu */}
        <Route path="about" element={<AboutPage />} />
        {/* Đường dẫn "*" -> Bắt mọi URL sai không khớp các trang trên để hiện trang 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
