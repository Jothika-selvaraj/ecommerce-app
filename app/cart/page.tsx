"use client";

import { useCart } from "@/hooks/useCart";
import Link from "next/link";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0)
    return <p className="p-6">Your cart is empty</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold">Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between border-b py-2"
        >
          <p>{item.title}</p>
          <button
            className="text-red-500"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <h2 className="mt-4 font-bold text-lg">Total: ${total}</h2>

      <Link href="/checkout" className="text-blue-500">
        Proceed to Checkout →
      </Link>
    </div>
  );
}