// =========================================================
// [LAB 4] KHUNG GIAO DIỆN DÙNG CHUNG (src/components/Layout.tsx)
// =========================================================
import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

// Mọi trang con nằm trong <Route element={<Layout />}> đều tự động có Header ở trên, Footer ở dưới.
// Thẻ <Outlet /> của React Router là "khung trống" để đổ nội dung trang tương ứng với URL vào giữa.
export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet /> {/* Nội dung của từng trang (HomePage, CartPage, ...) được đặt vào đây */}
      </main>
      <Footer />
    </>
  );
}
