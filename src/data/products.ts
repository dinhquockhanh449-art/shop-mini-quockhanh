// =========================================================
// [LAB 1 -> LAB 4] DỮ LIỆU MẪU & KIỂU SẢN PHẨM (src/data/products.ts)
// =========================================================

// Định nghĩa cấu trúc (kiểu dữ liệu TypeScript) của 1 sản phẩm
export type Product = {
  id: number;           // Mã định danh duy nhất (dùng làm key trong .map và tìm theo :id)
  name: string;         // Tên sản phẩm
  price: number;        // Giá bán (đơn vị VNĐ)
  image: string;        // Đường dẫn ảnh sản phẩm
  category: string;     // Danh mục (Thời trang, Điện tử, Gia dụng, Phụ kiện)
  stock: number;        // Số lượng tồn kho (0 nghĩa là hết hàng)
  description?: string; // [Lab 4] Mô tả chi tiết (dấu ? nghĩa là không bắt buộc)
};

// Mảng 6 sản phẩm mẫu ban đầu (dùng ở Lab 1–3 và chạy test Node.js ở playground/test-cart.ts)
export const products: Product[] = [
  {
    id: 1,
    name: "Áo thun basic",
    price: 150000,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80",
    category: "Thời trang",
    stock: 12,
    description: "Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.",
  },
  {
    id: 2,
    name: "Quần jean slim",
    price: 420000,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&auto=format&fit=crop&q=80",
    category: "Thời trang",
    stock: 5,
    description: "Quần jean co giãn nhẹ, ống đứng ôm vừa.",
  },
  {
    id: 3,
    name: "Tai nghe Bluetooth",
    price: 690000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80",
    category: "Điện tử",
    stock: 0,
    description: "Tai nghe không dây, pin 20 giờ, kết nối Bluetooth 5.3.",
  },
  {
    id: 4,
    name: "Bình giữ nhiệt 500ml",
    price: 185000,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=80",
    category: "Gia dụng",
    stock: 20,
    description: "Bình inox 2 lớp, giữ nóng 12 giờ, giữ lạnh 24 giờ.",
  },
  {
    id: 5,
    name: "Balo laptop 15 inch",
    price: 550000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80",
    category: "Phụ kiện",
    stock: 8,
    description: "Balo chống sốc cho laptop đến 15,6 inch, nhiều ngăn.",
  },
  {
    id: 6,
    name: "Chuột không dây",
    price: 245000,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&auto=format&fit=crop&q=80",
    category: "Điện tử",
    stock: 15,
    description: "Chuột không dây 2.4 GHz, pin AA dùng khoảng 12 tháng.",
  },
];
