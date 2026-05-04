"use client";
import { useState } from "react";
import { Product } from "@/data/products";
import { useCartStore } from "@/store/cartStore";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col">
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badge && (
            <span className="bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
              {product.badge}
            </span>
          )}
          <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
            -{discount}% OFF
          </span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-gray-400 mb-1 uppercase tracking-wide font-medium">
          {product.category}
        </p>
        <h3 className="font-bold text-gray-800 text-sm leading-tight mb-3 flex-1">
          {product.name}
        </h3>

        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">
              ${product.price.toLocaleString("es-AR")}
            </span>
          </div>
          <span className="text-xs text-gray-400 line-through">
            Precio regular: ${product.originalPrice.toLocaleString("es-AR")}
          </span>
          <p className="text-xs text-emerald-600 font-semibold mt-0.5">
            ✓ Precio web con 30% OFF aplicado
          </p>
        </div>

        <button
          onClick={handleAdd}
          className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
            added
              ? "bg-emerald-500 text-white scale-95"
              : "bg-gray-900 hover:bg-rose-600 text-white hover:scale-[1.02] active:scale-95"
          }`}
        >
          {added ? "✓ Agregado al carrito" : "🛒 Agregar al carrito"}
        </button>
      </div>
    </div>
  );
}
