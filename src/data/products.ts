export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  // Lab 4: bổ sung trường mô tả sản phẩm cho trang chi tiết
  description?: string;
};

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
