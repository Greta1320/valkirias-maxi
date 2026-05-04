export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  badge?: string;
}

export const WHATSAPP_NUMBER = "5492646715192";

export const products: Product[] = [
  { id: 1, name: "Calzas Deportivas Premium", price: 8500, originalPrice: 12000, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80", category: "Ropa", badge: "⭐ Más vendido" },
  { id: 2, name: "Guantes Térmicos de Invierno", price: 6000, originalPrice: 8500, image: "https://images.unsplash.com/photo-1610398752800-146f269dfcc8?w=400&q=80", category: "Accesorios" },
  { id: 3, name: "Auriculares Bluetooth A65 True Wireless", price: 12000, originalPrice: 17000, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80", category: "Electrónica", badge: "🔥 Oferta" },
  { id: 4, name: "Auriculares Stereo HiFi Rosa", price: 5000, originalPrice: 7000, image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&q=80", category: "Electrónica" },
  { id: 5, name: "Vincha Diadema con Orejas de Gato", price: 4500, originalPrice: 6500, image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&q=80", category: "Accesorios" },
  { id: 6, name: "Guantes de Cuero Premium", price: 9000, originalPrice: 13000, image: "https://images.unsplash.com/photo-1545280950-7af5a9d2e8e4?w=400&q=80", category: "Accesorios" },
  { id: 7, name: "Set Bolígrafos Colores Pack x12", price: 3500, originalPrice: 5000, image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80", category: "Papelería" },
  { id: 8, name: "Set de Toallas Secado Rápido", price: 11000, originalPrice: 16000, image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80", category: "Hogar" },
  { id: 9, name: "Auriculares Bluetooth V5.3", price: 13500, originalPrice: 19000, image: "https://images.unsplash.com/photo-1605464315542-bda3e2f4e605?w=400&q=80", category: "Electrónica", badge: "🆕 Nuevo" },
  { id: 10, name: "Balanza Digital Inteligente", price: 9500, originalPrice: 14000, image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400&q=80", category: "Hogar" },
  { id: 11, name: "Gorro Oso con Cuello Integrado", price: 7500, originalPrice: 10500, image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&q=80", category: "Ropa", badge: "🔥 Oferta" },
  { id: 12, name: "Conjunto Deportivo Rosa", price: 15000, originalPrice: 21000, image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&q=80", category: "Ropa" },
  { id: 13, name: "Medias Premium Pack x3", price: 5500, originalPrice: 8000, image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=400&q=80", category: "Ropa" },
  { id: 14, name: "Calzas Botox Reductoras", price: 11000, originalPrice: 15500, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80", category: "Ropa", badge: "⭐ Más vendido" },
  { id: 15, name: "Medias Antideslizantes Pack x6", price: 4000, originalPrice: 5800, image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=400&q=80", category: "Ropa" },
  { id: 16, name: "Calzas Térmicas de Invierno", price: 10000, originalPrice: 14500, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80", category: "Ropa" },
  { id: 17, name: "Manta Infantil Estampada", price: 8000, originalPrice: 11500, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80", category: "Hogar" },
  { id: 18, name: "Peluche Perro Almohada", price: 7000, originalPrice: 10000, image: "https://images.unsplash.com/photo-1525373698358-041e3a460346?w=400&q=80", category: "Juguetes" },
  { id: 19, name: "Peluche Búho Colorido", price: 6500, originalPrice: 9500, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "Juguetes" },
  { id: 20, name: "Chaleco Reflectante de Seguridad", price: 5000, originalPrice: 7000, image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80", category: "Seguridad" },
  { id: 21, name: "Riñonera Deportiva Adidas", price: 8500, originalPrice: 12000, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80", category: "Accesorios" },
  { id: 22, name: "Smartwatch Ultra Series", price: 18000, originalPrice: 25000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", category: "Electrónica", badge: "🆕 Nuevo" },
  { id: 23, name: "Termo Premium 500ml", price: 12000, originalPrice: 17000, image: "https://images.unsplash.com/photo-1612540139150-4e46e88a4c29?w=400&q=80", category: "Hogar" },
  { id: 24, name: "Lámpara Recargable LED 32cm", price: 9000, originalPrice: 13000, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80", category: "Hogar" },
  { id: 25, name: "Depiladora de Cejas Eléctrica 2 en 1", price: 7500, originalPrice: 10500, image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&q=80", category: "Belleza" },
];

export const categories = ["Todos", ...Array.from(new Set(products.map((p) => p.category)))];
