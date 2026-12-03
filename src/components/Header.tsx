// =========================================================
// [LAB 1 -> LAB 4] THANH ĐIỀU HƯỚNG ĐẦU TRANG (src/components/Header.tsx)
// =========================================================
import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

// Header dùng Link/NavLink của React Router (chuyển trang mượt không tải lại toàn trang)
// và lấy trực tiếp tổng số lượng giỏ hàng từ CartContext qua hook useCart()
export default function Header() {
  // Lấy thuộc tính count (tổng số món trong giỏ) từ Context toàn cục
  const { count } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        {/* Logo dẫn về trang chủ "/" bằng <Link> thay cho thẻ <a> */}
        <Link to="/" className="logo">
          Shopmini<span>_QuocKhanh</span>
        </Link>

        {/* Thanh menu chính: NavLink tự động gắn class "active" cho mục trùng URL đang mở */}
        <nav className="nav">
          {/* Prop end đảm bảo "Trang chủ" chỉ sáng (active) khi URL đúng bằng "/" */}
          <NavLink to="/" end>
            Trang chủ
          </NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
        </nav>

        {/* Nút chuyển sang trang giỏ hàng "/cart", hiển thị số lượng count tự động cập nhật */}
        <Link to="/cart" className="cart-link">
          🛒 Giỏ hàng ({count})
        </Link>
      </div>
    </header>
  );
}
