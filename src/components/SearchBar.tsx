import type { SortOrder } from "../utils/product";

// SearchBar là component "có kiểm soát" (Controlled Component):
// Không giữ state riêng mà nhận toàn bộ giá trị (keyword, category, sort, inStockOnly)
// và hàm báo thay đổi (on...Change) từ component cha (App)
type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  categories: string[];
  // Bài tập về nhà 2: trạng thái checkbox chỉ hiện sản phẩm còn hàng
  inStockOnly: boolean;
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
  onInStockOnlyChange: (value: boolean) => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar">
      {/* Ô nhập từ khóa tìm kiếm: value gắn với state cha, mỗi lần gõ gọi onKeywordChange */}
      <input
        type="text"
        placeholder="Tìm sản phẩm..."
        value={props.keyword}
        onChange={(e) => props.onKeywordChange(e.target.value)}
      />

      {/* Ô chọn danh mục: "" đại diện cho Tất cả danh mục */}
      <select
        value={props.category}
        onChange={(e) => props.onCategoryChange(e.target.value)}
      >
        <option value="">Tất cả danh mục</option>
        {props.categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {/* Ô sắp xếp giá: ép kiểu e.target.value về SortOrder | "" để TypeScript nhận diện đúng */}
      <select
        value={props.sort}
        onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
      >
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>

      {/* Bài tập về nhà 2: Checkbox dùng thuộc tính checked và e.target.checked thay cho value */}
      <label className="stock-filter">
        <input
          type="checkbox"
          checked={props.inStockOnly}
          onChange={(e) => props.onInStockOnlyChange(e.target.checked)}
        />
        <span>Chỉ hiện sản phẩm còn hàng</span>
      </label>
    </div>
  );
}
