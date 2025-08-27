import Footer from "@/components/component/Footer/Footer";
import Navbar from "@/components/component/Navbar/Navbar";
import BottomNav from "@/components/component/Navbar/BottomNav";
import React from "react";


export default function RootLayout({ children }) {
  return (
    <div>
      <Navbar />
      <BottomNav />
      {children}
      <Footer />
    </div>
  );
}
