// =========================================================
// [LAB 1] CHÂN TRANG (src/components/Footer.tsx)
// =========================================================

// Kiểu Props: shopName không bắt buộc, nếu không truyền sẽ dùng giá trị mặc định
type Props = {
  shopName?: string;
};

export default function Footer({ shopName = "Shopmini_QuocKhanh" }: Props) {
  // Tự động lấy năm hiện tại từ đồng hồ hệ thống để dòng bản quyền luôn mới
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        {/* Dùng dấu { } để chèn biến JavaScript (year, shopName) trực tiếp vào giao diện JSX */}
        <p>© {year} {shopName} · Bài tập môn Công nghệ lập trình hiện đại</p>
        <p>Hotline: 1900 0000 · Email: quockhanh@shopmini.vn</p>
      </div>
    </footer>
  );
}
