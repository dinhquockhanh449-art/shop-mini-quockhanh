// =========================================================
// [LAB 4 + BTVN LAB 4] TRANG GIỎ HÀNG - URL: "/cart" (src/pages/CartPage.tsx)
// Thay thế cho CartPanel của Lab 3; lấy dữ liệu từ CartContext (F5 không mất nhờ localStorage)
// =========================================================
import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  // 1. Lấy danh sách món, tổng tiền và các hàm thao tác trực tiếp từ CartContext
  const { items, total, changeQuantity, remove, clear } = useCart();

  // 2. Nếu giỏ hàng đang rỗng -> hiển thị thông báo kèm link quay về trang chủ mua sắm
  if (items.length === 0) {
    return (
      <div className="container status">
        <p>Giỏ hàng đang trống.</p>
        <Link to="/" className="back-link">
          ← Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  // 3. Nếu giỏ có hàng -> vẽ bảng chi tiết từng món + khung tổng cộng bên dưới
  return (
    <div className="container">
      <h2 className="section-title">Giỏ hàng</h2>

      <div className="cart-table-wrap">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {/* Duyệt từng dòng giỏ hàng bằng destructuring ({ product, quantity }) */}
            {items.map(({ product, quantity }) => (
              <tr key={product.id}>
                <td>
                  {/* Bấm tên sản phẩm quay lại xem trang chi tiết /products/:id */}
                  <Link to={`/products/${product.id}`} className="cart-product-link">
                    {product.name}
                  </Link>
                </td>
                <td>{formatPrice(product.price)}</td>
                <td>
                  {/* Cụm nút giảm/tăng số lượng: giảm về 0 tự xóa, tăng chạm stock sẽ bị khóa */}
                  <div className="qty">
                    <button onClick={() => changeQuantity(product.id, quantity - 1)}>
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      onClick={() => changeQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                </td>
                {/* Thành tiền của từng dòng = đơn giá * số lượng */}
                <td className="cart-subtotal">{formatPrice(product.price * quantity)}</td>
                <td>
                  {/* Nút xóa riêng 1 sản phẩm theo id */}
                  <button className="link-btn" onClick={() => remove(product.id)}>
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Khung tổng tiền & các nút hành động cuối bảng */}
      <div className="cart-summary">
        <span className="cart-summary-total">
          Tổng cộng: <strong>{formatPrice(total)}</strong>
        </span>
        <div className="cart-summary-actions">
          {/* [BTVN Lab 4 - Bài 3] Nút "Xóa hết" gọi clear() của CartContext để dọn sạch giỏ */}
          <button className="btn-clear" onClick={clear}>
            Xóa hết
          </button>
          {/* Nút đặt hàng chờ buổi 7 kết nối back-end */}
          <button className="btn" disabled>
            Đặt hàng (buổi 7)
          </button>
        </div>
      </div>
    </div>
  );
}
