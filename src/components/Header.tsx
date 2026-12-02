// Props nhận từ App: tên shop, tổng số món trong giỏ và hàm mở/đóng bảng giỏ hàng
type Props = {
  shopName?: string;
  cartCount: number;
  onCartClick: () => void;
};

export default function Header({
  shopName = "Shopmini_QuocKhanh",
  cartCount,
  onCartClick,
}: Props) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="logo">
          {shopName.includes("_") ? (
            <>
              {shopName.split("_")[0]}
              <span>_{shopName.split("_")[1]}</span>
            </>
          ) : (
            <>
              Shop<span>Mini</span>
            </>
          )}
        </a>

        <nav className="nav">
          <a href="/">Trang chủ</a>
          <a href="/products">Sản phẩm</a>
          <a href="/about">Giới thiệu</a>
        </nav>

        {/* Đổi sang thẻ <button> để bấm mở/đóng CartPanel thay vì tải lại trang; hiển thị cartCount động */}
        <button className="cart-link" onClick={onCartClick}>
          🛒 Giỏ hàng ({cartCount})
        </button>
      </div>
    </header>
  );
}
