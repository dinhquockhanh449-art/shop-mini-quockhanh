// =========================================================
// [LAB 3 + BTVN LAB 3] THANH TÌM KIẾM & LỌC CÓ KIỂM SOÁT (src/components/SearchBar.tsx)
// Controlled Component: không giữ state riêng, mọi giá trị & hàm báo đổi đều lấy từ component cha
// =========================================================
import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;                                  // Từ khóa tìm kiếm hiện tại
  category: string;                                 // Danh mục đang chọn ("" là tất cả)
  sort: SortOrder | "";                             // Thứ tự sắp xếp giá hiện tại
  categories: string[];                             // Danh sách các danh mục để vẽ thẻ <option>
  inStockOnly: boolean;                             // [BTVN Lab 3] Trạng thái checkbox còn hàng
  onKeywordChange: (value: string) => void;         // Callback báo lên cha khi gõ từ khóa
  onCategoryChange: (value: string) => void;        // Callback báo lên cha khi đổi danh mục
  onSortChange: (value: SortOrder | "") => void;    // Callback báo lên cha khi đổi kiểu sắp xếp
  onInStockOnlyChange: (value: boolean) => void;    // [BTVN Lab 3] Callback khi tích/bỏ checkbox
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar">
      {/* 1. Ô nhập từ khóa: value gắn với state cha, mỗi phím gõ gọi onKeywordChange */}
      <input
        type="text"
        placeholder="Tìm sản phẩm..."
        value={props.keyword}
        onChange={(e) => props.onKeywordChange(e.target.value)}
      />

      {/* 2. Ô chọn danh mục: value="" nghĩa là Tất cả danh mục */}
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

      {/* 3. Ô sắp xếp giá: ép kiểu về SortOrder | "" để TypeScript kiểm tra chặt giá trị */}
      <select
        value={props.sort}
        onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
      >
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>

      {/* 4. [BTVN Lab 3 - Bài 2] Checkbox dùng thuộc tính checked và e.target.checked thay cho value */}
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
