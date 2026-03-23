
import "./globals.css";
import { Toaster } from "react-hot-toast";





export const metadata = {
  title: "Ecommerce App",
  description: "Simple Next.js Ecommerce",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="p-4 bg-black text-white flex justify-between">
           <a href="/">Shop</a>
          <div className="flex gap-4">
            <a href="/">Home</a>
            <a href="/cart">Cart</a>
          </div>
        </nav>

      <Toaster position="top-right" />
      {children}
      </body>
    </html>
  );
}