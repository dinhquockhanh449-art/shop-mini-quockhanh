// =========================================================
// [LAB 2] THƯ VIỆN 5 HÀM XỬ LÝ GIỎ HÀNG BẤT BIẾN (src/utils/cart.ts)
// Nguyên tắc React: mọi hàm đều trả về MẢNG MỚI, tuyệt đối không sửa trực tiếp mảng đầu vào
// =========================================================
import type { Product } from "../data/products";

// Kiểu dữ liệu của 1 dòng trong giỏ hàng (gồm thông tin sản phẩm + số lượng đã chọn)
export type CartItem = {
  product: Product;
  quantity: number;
};

// 1. Thêm sản phẩm vào giỏ hàng
export function addToCart(cart: CartItem[], product: Product, quantity = 1): CartItem[] {
  // Kiểm tra xem sản phẩm đã tồn tại trong giỏ hay chưa
  const existing = cart.find((item) => item.product.id === product.id);
  if (existing) {
    // Đã có -> dùng map tạo mảng mới, chỉ cộng thêm số lượng ở đúng sản phẩm trùng id
    return cart.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  }
  // Chưa có -> dùng spread [...cart, ...] để thêm phần tử mới vào cuối mảng mới
  return [...cart, { product, quantity }];
}

// 2. Xóa một sản phẩm khỏi giỏ dựa theo productId (filter giữ lại các món khác id)
export function removeFromCart(cart: CartItem[], productId: number): CartItem[] {
  return cart.filter((item) => item.product.id !== productId);
}

// 3. Cập nhật số lượng của một sản phẩm trong giỏ
export function updateQuantity(cart: CartItem[], productId: number, quantity: number): CartItem[] {
  // Nếu số lượng giảm xuống <= 0 thì tự động xóa luôn sản phẩm đó khỏi giỏ
  if (quantity <= 0) return removeFromCart(cart, productId);
  // Ngược lại cập nhật số lượng mới cho đúng sản phẩm cần đổi
  return cart.map((item) =>
    item.product.id === productId ? { ...item, quantity } : item
  );
}

// 4. Đếm tổng số lượng sản phẩm trong giỏ hàng (dùng reduce cộng dồn item.quantity)
export function countItems(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// 5. Tính tổng tiền toàn bộ giỏ hàng (dùng reduce cộng dồn giá * số lượng từng món)
export function calcTotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}
