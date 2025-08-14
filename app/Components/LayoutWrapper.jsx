"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

const LayoutWrapper = ({ children }) => {
  const pathname = usePathname();

  // قائمة المسارات التي لا نريد عرض الـ navbar فيها
  const hideNavbarPaths = ["/login", "/SignUp"];

  const shouldShowNavbar = !hideNavbarPaths.includes(pathname);

  return (
    <>
      {shouldShowNavbar && <Navbar />}
      {children}
    </>
  );
};

export default LayoutWrapper;
