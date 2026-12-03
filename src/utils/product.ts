// =========================================================
// [LAB 2 + BTVN LAB 2] CÁC HÀM LỌC, SẮP XẾP & THỐNG KÊ SẢN PHẨM
// =========================================================
import type { Product } from "../data/products";

// Kiểu thứ tự sắp xếp giá: "asc" (tăng dần) hoặc "desc" (giảm dần)
export type SortOrder = "asc" | "desc";

// Bộ điều kiện lọc: tất cả thuộc tính đều có dấu ? (không bắt buộc truyền đủ)
export type ProductFilter = {
  keyword?: string;   // Từ khóa tìm theo tên
  category?: string;  // Lọc theo tên danh mục
  maxPrice?: number;  // Giá tối đa
  sort?: SortOrder;   // Thứ tự sắp xếp giá
};

// Lấy danh sách các danh mục không bị trùng lặp:
// - products.map((p) => p.category): trích riêng mảng tên danh mục
// - new Set(...): tự động loại bỏ phần tử trùng
// - [...set]: chuyển Set ngược lại thành mảng
export function getCategories(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.category))];
}

// Lọc và sắp xếp sản phẩm theo tổ hợp điều kiện trong filter
export function filterProducts(products: Product[], filter: ProductFilter = {}): Product[] {
  // Destructuring điều kiện lọc; keyword mặc định là chuỗi rỗng ""
  const { keyword = "", category, maxPrice, sort } = filter;
  // Chuẩn hóa từ khóa: xóa khoảng trắng hai đầu và đổi về chữ thường để tìm không phân biệt hoa/thường
  const kw = keyword.trim().toLowerCase();

  // Bước 1: Lọc mảng sản phẩm thỏa mãn đồng thời cả 3 điều kiện
  const result = products.filter((p) => {
    const matchKeyword = p.name.toLowerCase().includes(kw);
    const matchCategory = !category || p.category === category;
    const matchPrice = maxPrice === undefined || p.price <= maxPrice;
    return matchKeyword && matchCategory && matchPrice;
  });

  // Bước 2: Sắp xếp giá — dùng [...result] tạo bản sao trước khi sort để KHÔNG làm đổi mảng gốc
  if (sort === "asc") return [...result].sort((a, b) => a.price - b.price);
  if (sort === "desc") return [...result].sort((a, b) => b.price - a.price);

  return result;
}

// [BTVN Lab 2 - Bài 1] Tìm các sản phẩm có giá nằm trong khoảng [min, max]
export function searchByPriceRange(products: Product[], min: number, max: number): Product[] {
  return products.filter((p) => p.price >= min && p.price <= max);
}

// [BTVN Lab 2 - Bài 2] Thống kê số lượng sản phẩm theo từng danh mục bằng hàm reduce
// Kết quả dạng: { "Thời trang": 2, "Điện tử": 2, "Gia dụng": 1, "Phụ kiện": 1 }
export function groupByCategory(products: Product[]): Record<string, number> {
  return products.reduce<Record<string, number>>((acc, p) => {
    // Nếu danh mục đã có trong acc thì +1, chưa có thì tính là 0 rồi +1
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
}
