import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

// Header dùng Link/NavLink (chuyển trang không tải lại toàn trang)
// và lấy trực tiếp số lượng giỏ hàng từ CartContext qua hook useCart()
export default function Header() {
  const { count } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          Shopmini<span>_QuocKhanh</span>
        </Link>

        {/* NavLink tự thêm class "active" cho trang đang mở; prop end giúp "/" chỉ active đúng ở trang chủ */}
        <nav className="nav">
          <NavLink to="/" end>
            Trang chủ
          </NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
        </nav>

        <Link to="/cart" className="cart-link">
          🛒 Giỏ hàng ({count})
        </Link>
      </div>
    </header>
  );
}
