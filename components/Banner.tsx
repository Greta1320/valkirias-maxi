export default function Banner() {
  return (
    <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-700 text-white py-3 px-4 text-center sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2">
        <span className="text-lg font-black animate-pulse">🔥</span>
        <p className="font-bold text-sm sm:text-base">
          30% OFF comprando desde la web — Solo por hoy. No pierdas esta oportunidad.
        </p>
        <span className="bg-white text-pink-600 font-black text-xs px-2 py-0.5 rounded-full">
          EXCLUSIVO ONLINE
        </span>
      </div>
    </div>
  );
}
