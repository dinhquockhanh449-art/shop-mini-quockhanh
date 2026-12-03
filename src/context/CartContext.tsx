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

// Kiểu dữ liệu dùng chung cho mọi trang truy cập giỏ hàng qua Context
export type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  add: (product: Product, quantity?: number) => void;
  changeQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "shopmini-cart";

// Đọc dữ liệu giỏ hàng đã lưu từ localStorage khi khởi động ứng dụng
function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  // Truyền hàm loadCart (không gọi loadCart()) để React chỉ đọc localStorage đúng 1 lần đầu
  const [items, setItems] = useState<CartItem[]>(loadCart);

  // Mỗi khi giỏ hàng thay đổi, lưu vào localStorage để nhấn F5 không bị mất dữ liệu
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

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

  // React 19: dùng thẳng <CartContext> làm Provider
  return <CartContext value={value}>{children}</CartContext>;
}
