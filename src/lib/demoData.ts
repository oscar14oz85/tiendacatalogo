import type { Product, Category, Branding } from "@/types"

export const demoCategories: Category[] = [
  { id: "cat-1", name: "Electrónica", slug: "electronica" },
  { id: "cat-2", name: "Hogar", slug: "hogar" },
  { id: "cat-3", name: "Moda", slug: "moda" },
]

export const demoProducts: Product[] = [
  {
    id: "prod-1",
    name: "Auriculares Inalámbricos Premium",
    description: "Auriculares con cancelación de ruido activa, batería de hasta 30 horas, sonido Hi-Res y diseño ergonómico para máxima comodidad. Conectividad Bluetooth 5.2 y carga rápida USB-C.",
    price: 129900,
    images: ["/product-headphones.jpg"],
    categoryId: "cat-1",
    categoryName: "Electrónica",
    stock: 15,
    contactPhone: "573001234567",
  },
  {
    id: "prod-2",
    name: "Taza Cerámica Minimalista",
    description: "Taza artesanal de cerámica de alta calidad, acabado mate suave al tacto. Capacidad de 350ml. Aptas para microondas y lavavajillas. Perfecta para tu café de la mañana.",
    price: 24900,
    images: ["/product-mug.jpg"],
    categoryId: "cat-2",
    categoryName: "Hogar",
    stock: 42,
    contactPhone: "573009876543",
  },
  {
    id: "prod-3",
    name: "Smartwatch Deportivo Pro",
    description: "Reloj inteligente con monitoreo de frecuencia cardíaca, SpO2, GPS integrado y resistencia al agua 5ATM. Más de 100 modos deportivos y autonomía de 14 días.",
    price: 199900,
    images: ["/product-watch.jpg"],
    categoryId: "cat-1",
    categoryName: "Electrónica",
    stock: 8,
    contactPhone: "573001234567",
  },
  {
    id: "prod-4",
    name: "Manta Tejida a Mano",
    description: "Manta suave y cálida tejida a mano con hilos de algodón orgánico. Diseño texturizado con flecos decorativos. Ideal para sofá o cama. Medidas: 130x170cm.",
    price: 89900,
    images: ["/product-blanket.jpg"],
    categoryId: "cat-2",
    categoryName: "Hogar",
    stock: 20,
    contactPhone: "573009876543",
  },
]

export const demoBranding: Branding = {
  businessName: "Tienda Ejemplo",
  businessDescription: "Productos seleccionados con amor para tu día a día",
  logo: "",
  heroImage: "/hero.jpg",
  heroTitle: "Descubre Productos Únicos",
  heroSubtitle: "Calidad, estilo y buen precio en un solo lugar",
  primaryColor: "#6366f1",
  secondaryColor: "#10b981",
  bgColor: "#ffffff",
  currency: "USD",
}
