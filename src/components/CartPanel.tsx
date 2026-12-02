import type { CartItem } from "../utils/cart";
import { calcTotal } from "../utils/cart";
import { formatPrice } from "../utils/format";

// Props nhận danh sách giỏ hàng và các hàm callback điều khiển từ App
type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClose: () => void;
  // Bài tập về nhà 1: callback xóa toàn bộ sản phẩm trong giỏ
  onClear: () => void;
};

export default function CartPanel({
  items,
  onChangeQuantity,
  onRemove,
  onClose,
  onClear,
}: Props) {
  return (
    <aside className="cart-panel">
      {/* Đầu khung giỏ hàng gồm tiêu đề và nút đóng (✕) */}
      <div className="cart-head">
        <h2>Giỏ hàng</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Đóng giỏ hàng">
          ✕
        </button>
      </div>

      {/* Nếu giỏ hàng trống: hiện thông báo + nút "Tiếp tục mua sắm" (Bài tập về nhà 3) */}
      {items.length === 0 ? (
        <div className="cart-empty-box">
          <p className="empty">Giỏ hàng đang trống.</p>
          <button className="btn btn-continue" onClick={onClose}>
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        <ul className="cart-list">
          {/* Destructuring trực tiếp ({ product, quantity }) trong hàm map */}
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="cart-item">
              <div className="cart-item-info">
                <strong>{product.name}</strong>
                <p>{formatPrice(product.price)}</p>
              </div>

              {/* Cụm nút tăng / giảm số lượng */}
              <div className="qty">
                {/* Khi giảm về 0, hàm updateQuantity (Lab 2) tự động xóa sản phẩm khỏi giỏ */}
                <button onClick={() => onChangeQuantity(product.id, quantity - 1)}>−</button>
                <span>{quantity}</span>
                {/* Khóa nút "+" khi số lượng đã chạm mức tồn kho (product.stock) */}
                <button
                  onClick={() => onChangeQuantity(product.id, quantity + 1)}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>

              {/* Nút xóa riêng từng món khỏi giỏ hàng */}
              <button className="link-btn" onClick={() => onRemove(product.id)}>
                Xóa
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Phần chân khung giỏ hàng: tổng cộng tính trực tiếp bằng calcTotal(items) mỗi lần render */}
      <div className="cart-footer">
        <div className="cart-total">
          <span>Tổng cộng</span>
          <strong>{formatPrice(calcTotal(items))}</strong>
        </div>

        {/* Bài tập về nhà 1: Nút "Xóa hết" chỉ hiển thị khi trong giỏ đang có ít nhất 1 món */}
        {items.length > 0 && (
          <button className="btn-clear" onClick={onClear}>
            Xóa hết giỏ hàng
          </button>
        )}
      </div>
    </aside>
  );
}
