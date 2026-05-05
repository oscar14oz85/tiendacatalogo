import { Link } from "react-router"
import { ShoppingBag, Heart, Shield } from "lucide-react"
import { useStore } from "@/store/useStore"

export default function Footer() {
  const { branding } = useStore()

  return (
    <footer className="border-t bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            {branding.logo ? (
              <img src={branding.logo} alt="Logo" className="h-8 w-8 rounded object-contain" />
            ) : (
              <ShoppingBag className="h-6 w-6 text-primary" />
            )}
            <span className="text-lg font-semibold">{branding.businessName || "Mi Tienda"}</span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            {branding.businessDescription || "Los mejores productos al mejor precio"}
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link to="/admin" className="flex items-center gap-1 hover:text-foreground transition-colors">
              <Shield className="h-3.5 w-3.5" /> Panel Admin
            </Link>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:flex items-center gap-1">
              Hecho con <Heart className="h-4 w-4 text-red-500 fill-red-500" /> para ti
            </span>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {branding.businessName || "Mi Tienda"}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
