import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  // Đọc tham số động :id từ URL (ví dụ /products/1 => id = "1")
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  // Bài tập về nhà 2: tối đa 3 sản phẩm tương tự cùng danh mục
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // Chạy lại mỗi khi id trên URL thay đổi (ví dụ bấm vào một sản phẩm tương tự)
  useEffect(() => {
    let cancelled = false;
    const productId = Number(id);

    async function loadDetail() {
      setLoading(true);
      setQuantity(1);
      try {
        const allProducts = await getProducts();
        if (cancelled) return;
        const found = allProducts.find((p) => p.id === productId);
        setProduct(found);

        if (found) {
          // Lọc tối đa 3 sản phẩm cùng danh mục, loại trừ chính sản phẩm đang xem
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
    return () => {
      cancelled = true;
    };
  }, [id]);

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

  const handleBuy = () => {
    const safeQty = Math.min(Math.max(1, quantity), product.stock);
    add(product, safeQty);
    navigate("/cart");
  };

  return (
    <>
      <div className="container detail">
        <img src={product.image} alt={product.name} />
        <div className="detail-info">
          {/* Bài tập về nhà 1: Link danh mục dẫn tới trang /category/:name */}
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

      {/* Bài tập về nhà 2: Khu vực sản phẩm tương tự cùng danh mục */}
      {related.length > 0 && (
        <div className="related-section">
          <ProductList title="Sản phẩm tương tự" items={related} />
        </div>
      )}
    </>
  );
}
