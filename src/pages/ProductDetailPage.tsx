// =========================================================
// [LAB 4 + BTVN LAB 4] TRANG CHI TIẾT SẢN PHẨM - URL: "/products/:id"
// Nhiệm vụ: Đọc :id từ URL, tải thông tin sản phẩm, cho chọn số lượng bấm Mua ngay,
// gắn link danh mục (BTVN 1) và gợi ý tối đa 3 sản phẩm tương tự (BTVN 2)
// =========================================================
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  // 1. Các hook điều hướng và Context:
  const { id } = useParams();      // Đọc tham số động :id trên URL (luôn có kiểu string)
  const navigate = useNavigate();  // Hàm chuyển trang bằng code (dùng sau khi bấm Mua ngay)
  const { add } = useCart();       // Hàm thêm sản phẩm vào giỏ từ CartContext

  // 2. State nội bộ của trang chi tiết
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [related, setRelated] = useState<Product[]>([]); // [BTVN 2] Danh sách sản phẩm tương tự
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);           // Số lượng người dùng chọn mua

  // 3. Tải lại dữ liệu mỗi khi [id] trên URL thay đổi (ví dụ khi bấm sang 1 sản phẩm tương tự)
  useEffect(() => {
    let cancelled = false;           // Cờ hủy giúp tránh cập nhật state nếu người dùng rời trang sớm
    const productId = Number(id);    // Ép kiểu chuỗi URL sang số để so sánh khớp với p.id (number)

    async function loadDetail() {
      setLoading(true);
      setQuantity(1);
      try {
        const allProducts = await getProducts();
        if (cancelled) return;

        // Tìm đúng sản phẩm có id khớp URL
        const found = allProducts.find((p) => p.id === productId);
        setProduct(found);

        if (found) {
          // [BTVN Lab 4 - Bài 2] Lọc tối đa 3 sản phẩm cùng danh mục, loại trừ chính món đang xem
          const similar = allProducts
            .filter((p) => p.category === found.category && p.id !== found.id)
            .slice(0, 3);
          setRelated(similar);
        } else {
          setRelated([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDetail();
    // Cleanup function: chạy khi id đổi hoặc component bị tháo khỏi màn hình
    return () => {
      cancelled = true;
    };
  }, [id]);

  // 4. Xử lý 2 trạng thái chờ và không tìm thấy (ví dụ truy cập /products/999)
  if (loading) return <p className="container status">Đang tải...</p>;

  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/" className="back-link">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  // 5. Xử lý khi bấm "Mua ngay": giới hạn số lượng an toàn [1..stock], thêm vào giỏ rồi sang /cart
  const handleBuy = () => {
    const safeQty = Math.min(Math.max(1, quantity), product.stock);
    add(product, safeQty);
    navigate("/cart");
  };

  // 6. Vẽ khung chi tiết 2 cột + khu sản phẩm tương tự bên dưới
  return (
    <>
      <div className="container detail">
        <img src={product.image} alt={product.name} />
        <div className="detail-info">
          {/* [BTVN Lab 4 - Bài 1] Bấm vào danh mục để sang trang /category/:name */}
          <Link
            to={`/category/${encodeURIComponent(product.category)}`}
            className="product-category category-link"
          >
            {product.category}
          </Link>

          <h1>{product.name}</h1>
          <p className="product-price detail-price">{formatPrice(product.price)}</p>
          <p className="detail-desc">{product.description}</p>
          <p className="detail-stock">Còn lại: {product.stock} sản phẩm</p>

          {/* Nếu còn hàng thì hiện ô nhập số lượng + nút Mua ngay, hết hàng thì hiện nhãn Hết hàng */}
          {product.stock > 0 ? (
            <div className="detail-actions">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
              <button className="btn" onClick={handleBuy}>
                Mua ngay
              </button>
            </div>
          ) : (
            <span className="badge-out">Hết hàng</span>
          )}
        </div>
      </div>

      {/* [BTVN Lab 4 - Bài 2] Chỉ hiển thị khu "Sản phẩm tương tự" nếu tìm thấy ít nhất 1 món */}
      {related.length > 0 && (
        <div className="related-section">
          <ProductList title="Sản phẩm tương tự" items={related} />
        </div>
      )}
    </>
  );
}
