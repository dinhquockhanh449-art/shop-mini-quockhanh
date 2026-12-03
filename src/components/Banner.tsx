// =========================================================
// [BTVN LAB 1 - BÀI 1] KHỐI BANNER KHUYẾN MÃI (src/components/Banner.tsx)
// =========================================================

// Kiểu Props nhận tên cửa hàng (mặc định là "Shopmini_QuocKhanh")
type Props = {
  shopName?: string;
};

// Component hiển thị khối tiêu đề khuyến mãi, mô tả ngắn và nút kêu gọi hành động "Mua ngay"
export default function Banner({ shopName = "Shopmini_QuocKhanh" }: Props) {
  return (
    <section className="banner container">
      <div className="banner-content">
        <h1>Chào mừng đến với {shopName} 🎉</h1>
        <p>
          Khám phá các sản phẩm công nghệ & thời trang hiện đại với ưu đãi ngập tràn!
        </p>
        <button className="banner-btn">Mua ngay</button>
      </div>
    </section>
  );
}
