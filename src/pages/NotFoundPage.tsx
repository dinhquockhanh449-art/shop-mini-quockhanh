// =========================================================
// [LAB 4] TRANG 404 KHÔNG TÌM THẤY - URL: "*" (src/pages/NotFoundPage.tsx)
// =========================================================
import { Link } from "react-router";

// Hiển thị khi người dùng nhập một đường dẫn không tồn tại (ví dụ /abc)
export default function NotFoundPage() {
  return (
    <div className="container status">
      <h2>404 – Không tìm thấy trang</h2>
      <p>Đường dẫn bạn truy cập không tồn tại hoặc đã bị thay đổi.</p>
      {/* Dùng <Link> để quay về trang chủ mà không tải lại toàn bộ trang */}
      <Link to="/" className="back-link">
        ← Về trang chủ
      </Link>
    </div>
  );
}
