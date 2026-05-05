import { useEffect, useState } from "react"
import { useParams, Link } from "react-router"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Phone, Package, Tag, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { getProductById, getCategories } from "@/lib/firebaseServices"
import { formatPrice } from "@/lib/format"
import { useStore } from "@/store/useStore"
import type { Product, Category } from "@/types"

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const { branding } = useStore()
  const [product, setProduct] = useState<Product | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    async function loadProduct() {
      if (!id) return
      setLoading(true)
      try {
        const [prod, cats] = await Promise.all([
          getProductById(id),
          getCategories(),
        ])
        setProduct(prod)
        setCategories(cats)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadProduct()
  }, [id])

  const categoryName = categories.find((c) => c.id === product?.categoryId)?.name || "Sin categoría"

  const nextImage = () => {
    if (!product?.images?.length) return
    setSelectedImage((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    if (!product?.images?.length) return
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-square rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-12 w-40" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <Package className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Producto no encontrado</h2>
        <p className="text-muted-foreground mb-6">El producto que buscas no existe o fue eliminado.</p>
        <Link to="/">
          <Button><ArrowLeft className="h-4 w-4 mr-2" /> Volver al inicio</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Volver a productos
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Images */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          {/* Main image */}
          <div className="relative aspect-square overflow-hidden rounded-xl border bg-muted">
            <AnimatePresence mode="wait">
              {product.images && product.images.length > 0 ? (
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  Sin imagen
                </div>
              )}
            </AnimatePresence>

            {product.images && product.images.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/70"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/70"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`h-2 w-2 rounded-full transition-colors ${
                        i === selectedImage ? "bg-white" : "bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                    i === selectedImage ? "border-primary" : "border-transparent hover:border-muted-foreground"
                  }`}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          <div>
            <Badge variant="secondary" className="mb-3 gap-1">
              <Tag className="h-3 w-3" /> {categoryName}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
            <p className="mt-2 text-3xl font-bold text-primary">{formatPrice(product.price, branding.currency)}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className={product.stock > 0 ? "text-green-600" : "text-red-600"}>
                {product.stock > 0 ? `${product.stock} unidades disponibles` : "Agotado"}
              </span>
            </div>
            {product.contactPhone && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+{product.contactPhone.replace(/\D/g, "")}</span>
              </div>
            )}
          </div>

          <div className="prose prose-sm max-w-none dark:prose-invert">
            <h3 className="text-lg font-semibold">Descripción</h3>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          <div className="pt-4">
            <a
              href={`https://wa.me/${product.contactPhone || ""}?text=Hola! Me interesa el producto: ${encodeURIComponent(product.name)} — ${encodeURIComponent(formatPrice(product.price, branding.currency))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button size="lg" className="w-full sm:w-auto gap-2 rounded-full">
                <Phone className="h-5 w-5" /> {product.contactPhone ? "Contactar vendedor por WhatsApp" : "Contactar por WhatsApp"}
              </Button>
            </a>
            {!product.contactPhone && (
              <p className="text-xs text-muted-foreground mt-2">Este producto no tiene un número de contacto configurado.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
