// 
"use client";

import { Product } from "@/types/product";
import { useRouter } from "next/navigation";

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col">

      <img
        src={product.image}
        className="h-40 object-contain mx-auto"
      />

      <h2 className="text-sm font-semibold mt-3 line-clamp-2">
        {product.title}
      </h2>

      <p className="font-bold mt-2">${product.price}</p>

      <button
        onClick={() => router.push(`/product/${product.id}`)}
        className="mt-auto bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition cursor-pointer"
      >
        View Product
      </button>
    </div>
  );
}