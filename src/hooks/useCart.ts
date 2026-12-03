import { useContext } from "react";
import { CartContext } from "../context/CartContext";

// Custom hook giúp các component lấy giỏ hàng gọn hơn và báo lỗi rõ nếu quên bọc <CartProvider>
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart phải được dùng bên trong <CartProvider>");
  }
  return ctx;
}
