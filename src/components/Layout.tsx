import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

// Khung bố cục dùng chung cho mọi trang: Header ở trên, Footer ở dưới,
// <Outlet /> là vị trí hiển thị nội dung của trang con ứng với URL hiện tại
export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet /> {/* Nội dung của từng trang được đặt vào đây */}
      </main>
      <Footer />
    </>
  );
}
