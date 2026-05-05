import { Link } from "react-router"
import { motion } from "framer-motion"
import { Eye, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/store/useStore"
import { formatPrice } from "@/lib/format"
import type { Product } from "@/types"

interface ProductCardProps {
  product: Product
  index: number
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { branding } = useStore()
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Image */}
      <Link to={`/producto/${product.id}`} className="relative aspect-square overflow-hidden bg-muted">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-muted text-muted-foreground">
            Sin imagen
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs gap-1">
            <Tag className="h-3 w-3" />
            {product.categoryName || "Sin categoría"}
          </Badge>
          {product.stock <= 0 && (
            <Badge variant="destructive" className="text-xs">Agotado</Badge>
          )}
        </div>

        <h3 className="font-semibold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-primary">
            {formatPrice(product.price, branding.currency)}
          </span>
          <Link to={`/producto/${product.id}`}>
            <Button size="sm" variant="outline" className="gap-1 text-xs">
              <Eye className="h-3.5 w-3.5" /> Ver detalles
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
