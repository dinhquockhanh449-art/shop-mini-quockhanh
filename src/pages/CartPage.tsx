import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  // Lấy toàn bộ dữ liệu và thao tác giỏ hàng từ CartContext
  const { items, total, changeQuantity, remove, clear } = useCart();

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
            {items.map(({ product, quantity }) => (
              <tr key={product.id}>
                <td>
                  <Link to={`/products/${product.id}`} className="cart-product-link">
                    {product.name}
                  </Link>
                </td>
                <td>{formatPrice(product.price)}</td>
                <td>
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
                <td className="cart-subtotal">{formatPrice(product.price * quantity)}</td>
                <td>
                  <button className="link-btn" onClick={() => remove(product.id)}>
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="cart-summary">
        <span className="cart-summary-total">
          Tổng cộng: <strong>{formatPrice(total)}</strong>
        </span>
        <div className="cart-summary-actions">
          {/* Bài tập về nhà 3: nút "Xóa hết" gọi clear() từ CartContext */}
          <button className="btn-clear" onClick={clear}>
            Xóa hết
          </button>
          <button className="btn" disabled>
            Đặt hàng (buổi 7)
          </button>
        </div>
      </div>
    </div>
  );
}
