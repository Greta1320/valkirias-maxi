"use client";
import { useCartStore } from "@/store/cartStore";

export default function CartButton() {
  const toggleCart = useCartStore((s) => s.toggleCart);
  const count = useCartStore((s) => s.itemCount());

  return (
    <button
      onClick={toggleCart}
      className="fixed bottom-6 right-6 z-30 bg-gray-900 text-white rounded-full w-16 h-16 shadow-2xl flex items-center justify-center hover:bg-rose-600 transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
    >
      <span className="text-2xl">🛒</span>
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs font-black w-6 h-6 rounded-full flex items-center justify-center shadow-lg">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}
