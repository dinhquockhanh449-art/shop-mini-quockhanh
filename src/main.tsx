// =========================================================
// [LAB 1 -> LAB 4] ĐIỂM KHỞI ĐỘNG ỨNG DỤNG REACT (src/main.tsx)
// =========================================================
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { CartProvider } from "./context/CartContext";
import "./index.css";
import App from "./App";

// Tìm thẻ <div id="root"> trong index.html và gắn toàn bộ ứng dụng React vào đó:
// - <StrictMode>: bật chế độ kiểm tra nghiêm ngặt khi lập trình để sớm phát hiện lỗi
// - <BrowserRouter>: [Lab 4] kích hoạt điều hướng nhiều trang bằng React Router
// - <CartProvider>: [Lab 4] cung cấp Context giỏ hàng cho toàn bộ các trang con bên trong
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>
);
