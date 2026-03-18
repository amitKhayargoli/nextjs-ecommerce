import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/store";
import Cursor from "@/components/Cursor";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "LUXERA - New Season",
  description: "Modern premium fashion. Spring / Summer Collection.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Cursor />
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
