// =========================================================
// [LAB 2] HÀM ĐỊNH DẠNG TIỀN TỆ (src/utils/format.ts)
// =========================================================

// Định dạng số sang tiền Việt Nam: ví dụ 150000 -> "150.000 đ"
export function formatPrice(value: number): string {
  return value.toLocaleString("vi-VN") + " đ";
}
