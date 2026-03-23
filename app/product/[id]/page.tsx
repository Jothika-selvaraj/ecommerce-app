"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchProduct } from "@/services/api";
import { useCart } from "@/hooks/useCart";
import toast from "react-hot-toast";

export default function ProductPage() {  
  const [product, setProduct] = useState<any>(null);
  const { addToCart } = useCart();

  const params = useParams();
  const id = params?.id as string;

  useEffect(() => {
    if (!id) return;
    fetchProduct(id).then(setProduct);
  }, [id]);

  if (!product)
    return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow">

        <img src={product.image} className="h-60 mx-auto" />

        <h1 className="text-xl font-bold mt-4">{product.title}</h1>

        <p className="text-gray-600 mt-2">{product.description}</p>

        <p className="text-lg font-semibold mt-2">
          ${product.price}
        </p>

        <button
          onClick={() => {
            addToCart(product);
            toast.success("Added to cart ");
          }}
          className="mt-4 bg-black text-white px-4 py-2 rounded cursor-pointer"
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}