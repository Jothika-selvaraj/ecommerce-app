import { useEffect, useState } from "react";

export function useCart() {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(stored);
  }, []);

  const getLatestCart = () => {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  };

  const addToCart = (product: any) => {
    const currentCart = getLatestCart();

    const exists = currentCart.find((item: any) => item.id === product.id);

    let updated;

    if (exists) {
      // 🔥 increase quantity
      updated = currentCart.map((item: any) =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    } else {
      updated = [...currentCart, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updated));
    setCart(updated);
  };

  const removeFromCart = (id: number) => {
    const currentCart = getLatestCart();

    const updated = currentCart.filter((item: any) => item.id !== id);

    localStorage.setItem("cart", JSON.stringify(updated));
    setCart(updated);
  };

  return { cart, addToCart, removeFromCart };
}