

"use client";

import { useCart } from "@/hooks/useCart";

export default function Cart() {
  const { cart, removeFromCart, addToCart } = useCart();


  const increase = (item: any) => {
    addToCart(item);
  };


  const decrease = (item: any) => {
    const updated = cart
      .map((p) =>
        p.id === item.id
          ? { ...p, quantity: (p.quantity || 1) - 1 }
          : p
      )
      .filter((p) => p.quantity > 0);

    localStorage.setItem("cart", JSON.stringify(updated));
    window.location.reload(); 
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  if (cart.length === 0)
    return (
      <div className="text-center mt-20 text-gray-500">
        Your cart is empty 🛒
      </div>
    );

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b py-4"
          >
            <div>
              <p className="font-medium text-sm">{item.title}</p>
              <p className="text-gray-500 text-sm">
                ${item.price} × {item.quantity || 1}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => decrease(item)}
                className="px-2 py-1 bg-gray-200 rounded cursor-pointer"
              >
                -
              </button>

              <span>{item.quantity || 1}</span>

              <button
                onClick={() => increase(item)}
                className="px-2 py-1 bg-gray-200 rounded cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:underline ml-4"
            >
              Remove
            </button>
          </div>
        ))}

        <div className="mt-6 text-right">
          <p className="text-xl font-semibold">
            Total: ${total.toFixed(2)}
          </p>

          <a
            href="/checkout"
            className="inline-block mt-4 bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Proceed to Checkout
          </a>
        </div>

      </div>
    </div>
  );
}