// =========================================================
// [LAB 4] SERVICE GỌI DỮ LIỆU SẢN PHẨM (src/services/productService.ts)
// =========================================================
import type { Product } from "../data/products";

// Buổi 4: đọc file JSON tĩnh trong thư mục public (đóng vai "API giả").
// Buổi 7 sẽ đổi sang gọi API thật của back-end mà không cần sửa các trang giao diện.
const DATA_URL = "/data/products.json";

// Hàm bất đồng bộ (async) tải toàn bộ danh sách sản phẩm từ DATA_URL
export async function getProducts(): Promise<Product[]> {
  const res = await fetch(DATA_URL);
  // Nếu HTTP không thành công (ví dụ 404, 500) thì ném lỗi để trang hiển thị thông báo đỏ
  if (!res.ok) {
    throw new Error(`Không tải được danh sách sản phẩm (mã lỗi ${res.status})`);
  }
  // Chuyển nội dung JSON trả về thành mảng Product[]
  return res.json();
}

// Hàm lấy chi tiết 1 sản phẩm theo mã id (trả về undefined nếu không tìm thấy)
export async function getProductById(id: number): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.id === id);
}
