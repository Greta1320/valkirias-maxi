import Banner from "@/components/Banner";
import ProductGrid from "@/components/ProductGrid";
import Cart from "@/components/Cart";
import CartButton from "@/components/CartButton";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Banner />

      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Valkirias"
              width={64}
              height={64}
              className="rounded-xl object-contain"
              priority
            />
            <div>
              <h1 className="text-lg font-black text-gray-900 leading-none">Valkirias</h1>
              <p className="text-xs text-gray-400">Tu tienda de confianza</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/5492646715192"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm px-3 py-2 rounded-xl transition-all duration-200 hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span className="hidden sm:inline">2646 71-5192</span>
            </a>
            <div className="bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5 text-center hidden sm:block">
              <p className="text-rose-600 font-black text-sm">🔥 30% OFF WEB</p>
              <p className="text-rose-400 text-xs">Solo comprando aquí</p>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-rose-900 text-white py-12 px-4 text-center">
        <p className="text-rose-300 font-bold text-sm tracking-widest mb-2 uppercase">
          Oferta exclusiva
        </p>
        <h2 className="text-4xl sm:text-5xl font-black mb-3 leading-tight">
          30% OFF
          <br />
          <span className="text-rose-400">Comprando Online</span>
        </h2>
        <p className="text-gray-300 text-base max-w-md mx-auto mb-6">
          Elegí tus productos, agregá al carrito y finalizá el pedido por WhatsApp.
          <strong className="text-white"> Sin tarjeta, sin complicaciones.</strong>
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
          {[
            { icon: "🛍️", text: "Elegí tus productos" },
            { icon: "🛒", text: "Agregá al carrito" },
            { icon: "📲", text: "Pedí por WhatsApp" },
          ].map((step, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur rounded-xl px-4 py-3 flex-1 border border-white/20"
            >
              <div className="text-2xl mb-1">{step.icon}</div>
              <p className="text-xs font-semibold text-gray-200">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <main>
        <ProductGrid />
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center mt-12">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Image src="/logo.png" alt="Valkirias" width={48} height={48} className="rounded-lg object-contain" />
          <p className="font-black text-white text-lg">Valkirias</p>
        </div>
        <p className="text-sm">30% OFF exclusivo comprando online · Pedí por WhatsApp</p>
        <a
          href="https://wa.me/5492646715192"
          className="inline-flex items-center gap-2 mt-3 text-[#25D366] hover:text-[#1ebe5d] font-semibold text-sm transition-colors"
        >
          📲 +54 9 2646 71-5192
        </a>
        <p className="text-xs mt-3 opacity-50">© 2026 Valkirias · Todos los derechos reservados</p>
      </footer>

      <Cart />
      <CartButton />
    </>
  );
}
