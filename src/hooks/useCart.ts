// =========================================================
// [LAB 4] CUSTOM HOOK LẤY DỮ LIỆU GIỎ HÀNG (src/hooks/useCart.ts)
// =========================================================
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

// Hook tiện dụng giúp component bất kỳ chỉ cần gọi const { items, add, ... } = useCart()
export function useCart() {
  // Đọc giá trị từ CartContext
  const ctx = useContext(CartContext);
  // Kiểm tra an toàn: nếu gọi hook này ở ngoài <CartProvider> thì báo lỗi rõ ràng ngay
  if (!ctx) {
    throw new Error("useCart phải được dùng bên trong <CartProvider>");
  }
  return ctx;
}
