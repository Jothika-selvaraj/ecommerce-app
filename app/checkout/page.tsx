"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Checkout() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();


    localStorage.removeItem("cart");

    
    toast.success("Order placed successfully ");

    
    setTimeout(() => {
      router.push("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg max-w-md w-full flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-center">
          Checkout
        </h1>

        <input
          placeholder="Name"
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded-lg"
          required
        />

        <textarea
          placeholder="Address"
          className="border p-3 rounded-lg"
          required
        />

        <button
          type="submit"
          className="bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Place Order
        </button>
      </form>
    </div>
  );
}