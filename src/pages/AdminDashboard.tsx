import { useEffect } from "react"
import { useNavigate } from "react-router"
import { motion } from "framer-motion"
import { Palette, Package, Tags, ArrowLeft, LogOut } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { useStore } from "@/store/useStore"
import AdminBranding from "@/components/admin/AdminBranding"
import AdminProducts from "@/components/admin/AdminProducts"
import AdminCategories from "@/components/admin/AdminCategories"
import { toast } from "sonner"

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { isAdmin, setIsAdmin } = useStore()

  useEffect(() => {
    if (!isAdmin) {
      navigate("/admin")
    }
  }, [isAdmin, navigate])

  const handleLogout = () => {
    setIsAdmin(false)
    toast.success("Sesión cerrada correctamente")
    navigate("/")
  }

  if (!isAdmin) return null

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Panel de Administración</h1>
          <p className="text-muted-foreground">Gestiona tu tienda online fácilmente</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => navigate("/")} className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Volver a la tienda
          </Button>
          <Button variant="destructive" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" /> Cerrar sesión
          </Button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Tabs defaultValue="branding" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 sm:w-auto sm:inline-grid">
            <TabsTrigger value="branding" className="gap-2">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Branding</span>
            </TabsTrigger>
            <TabsTrigger value="products" className="gap-2">
              <Package className="h-4 w-4" />
              <span className="hidden sm:inline">Productos</span>
            </TabsTrigger>
            <TabsTrigger value="categories" className="gap-2">
              <Tags className="h-4 w-4" />
              <span className="hidden sm:inline">Categorías</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="branding">
            <AdminBranding />
          </TabsContent>
          <TabsContent value="products">
            <AdminProducts />
          </TabsContent>
          <TabsContent value="categories">
            <AdminCategories />
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}