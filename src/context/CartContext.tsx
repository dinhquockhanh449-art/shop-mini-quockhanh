// =========================================================
// [LAB 4] CONTEXT GIỎ HÀNG TOÀN CỤC & LƯU LOCALSTORAGE (src/context/CartContext.tsx)
// Giúp Header, Trang chủ, Trang chi tiết và Trang giỏ hàng dùng chung 1 giỏ hàng
// mà không cần truyền props qua nhiều tầng component.
// =========================================================
import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../data/products";
import type { CartItem } from "../utils/cart";
import {
  addToCart,
  calcTotal,
  countItems,
  removeFromCart,
  updateQuantity,
} from "../utils/cart";

// Kiểu dữ liệu mà CartContext cung cấp ra toàn bộ ứng dụng
export type CartContextValue = {
  items: CartItem[];                                       // Danh sách món đang có trong giỏ
  count: number;                                           // Tổng số lượng sản phẩm (hiển thị trên Header)
  total: number;                                           // Tổng tiền thanh toán
  add: (product: Product, quantity?: number) => void;      // Thêm sản phẩm vào giỏ
  changeQuantity: (productId: number, quantity: number) => void; // Đổi số lượng (+/-)
  remove: (productId: number) => void;                     // Xóa 1 món theo id
  clear: () => void;                                       // Xóa sạch toàn bộ giỏ hàng
};

// Khởi tạo đối tượng Context (giá trị mặc định null khi chưa nằm trong Provider)
export const CartContext = createContext<CartContextValue | null>(null);

// Tên khóa dùng để lưu giỏ hàng trong localStorage của trình duyệt
const STORAGE_KEY = "shopmini-cart";

// Hàm đọc giỏ hàng đã lưu từ localStorage khi mở lại web hoặc nhấn F5
function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    // Nếu có dữ liệu cũ thì parse từ chuỗi JSON về mảng, chưa có thì trả về mảng rỗng []
    return saved ? JSON.parse(saved) : [];
  } catch {
    // Nếu dữ liệu trong localStorage bị lỗi định dạng thì fallback về mảng rỗng để tránh crash
    return [];
  }
}

// Component bao bọc (Provider) chia sẻ dữ liệu giỏ hàng cho toàn bộ component con bên trong
export function CartProvider({ children }: { children: ReactNode }) {
  // Truyền trực tiếp tên hàm loadCart (không viết loadCart()) để React chỉ chạy 1 lần lúc khởi tạo
  const [items, setItems] = useState<CartItem[]>(loadCart);

  // Theo dõi state [items]: mỗi khi giỏ hàng thay đổi sẽ tự lưu lại vào localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Đóng gói dữ liệu và các hàm thao tác (tái sử dụng trọn vẹn thư viện hàm bất biến từ Lab 2)
  const value: CartContextValue = {
    items,
    count: countItems(items),
    total: calcTotal(items),
    add: (product, quantity = 1) =>
      setItems((prev) => addToCart(prev, product, quantity)),
    changeQuantity: (id, quantity) =>
      setItems((prev) => updateQuantity(prev, id, quantity)),
    remove: (id) => setItems((prev) => removeFromCart(prev, id)),
    clear: () => setItems([]),
  };

  // React 19 cho phép dùng trực tiếp <CartContext value={...}> làm Provider
  return <CartContext value={value}>{children}</CartContext>;
}
