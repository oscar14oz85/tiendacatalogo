import { useEffect, useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Pencil, Trash2, Upload, X, Package, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useStore } from "@/store/useStore"
import { getProducts, addProduct, updateProduct, deleteProduct, getCategories, uploadImage } from "@/lib/firebaseServices"
import { formatPrice, parseNumberInput } from "@/lib/format"
import type { Product } from "@/types"
import { toast } from "sonner"

export default function AdminProducts() {
  const { products, setProducts, categories, setCategories, branding } = useStore()
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [form, setForm] = useState<Partial<Product>>({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    categoryId: "",
    images: [],
    contactPhone: "",
  })
  const [uploadingImages, setUploadingImages] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    setLoading(true)
    const [prods, cats] = await Promise.all([getProducts(), getCategories()])
    setProducts(prods)
    setCategories(cats)
    setLoading(false)
  }

  const resetForm = () => {
    setForm({ name: "", description: "", price: 0, stock: 0, categoryId: "", images: [], contactPhone: "" })
    setEditingProduct(null)
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    setUploadingImages(true)
    const urls: string[] = []
    for (const file of Array.from(files)) {
      const url = await uploadImage(file, "products")
      urls.push(url)
    }
    setForm((prev) => ({ ...prev, images: [...(prev.images || []), ...urls] }))
    setUploadingImages(false)
    toast.success(`${urls.length} imagen(es) subida(s)`)
  }

  const handleRemoveImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images?.filter((_, i) => i !== index) || [],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.description || !form.categoryId) {
      toast.error("Completa todos los campos obligatorios")
      return
    }
    if (editingProduct) {
      await updateProduct(editingProduct.id, form)
      toast.success("Producto actualizado")
    } else {
      await addProduct(form as Omit<Product, "id" | "createdAt" | "updatedAt">)
      toast.success("Producto agregado")
    }
    setDialogOpen(false)
    resetForm()
    await loadData()
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      categoryId: product.categoryId,
      images: product.images || [],
      contactPhone: product.contactPhone || "",
    })
    setDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar este producto?")) return
    await deleteProduct(id)
    toast.success("Producto eliminado")
    await loadData()
  }

  const categoryName = (catId: string) =>
    categories.find((c) => c.id === catId)?.name || "Sin categoría"

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Package className="h-5 w-5" /> Productos ({products.length})
        </h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="gap-2">
              <Plus className="h-4 w-4" /> Agregar producto
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProduct ? "Editar producto" : "Nuevo producto"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre *</Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Categoría *</Label>
                  <Select
                    value={form.categoryId}
                    onValueChange={(v) => setForm({ ...form, categoryId: v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((c) => (
                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción *</Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Precio *</Label>
                  <Input
                    id="price"
                    type="text"
                    inputMode="decimal"
                    placeholder="0"
                    value={form.price === 0 ? "" : form.price}
                    onChange={(e) => setForm({ ...form, price: parseNumberInput(e.target.value) })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stock">Stock *</Label>
                  <Input
                    id="stock"
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={form.stock === 0 ? "" : form.stock}
                    onChange={(e) => setForm({ ...form, stock: Math.round(parseNumberInput(e.target.value)) })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPhone">WhatsApp / Teléfono de contacto</Label>
                <Input
                  id="contactPhone"
                  type="text"
                  placeholder="573001234567 (código país + número sin espacios)"
                  value={form.contactPhone}
                  onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                />
                <p className="text-xs text-muted-foreground">Ejemplo: 573001234567 para Colombia, 5215512345678 para México</p>
              </div>

              {/* Images */}
              <div className="space-y-2">
                <Label>Imágenes del producto</Label>
                <p className="text-xs text-muted-foreground">
                  Recomendado: 800 × 800 px (1:1 cuadrada). Puedes subir hasta 5 fotos. JPG o PNG de buena calidad.
                </p>
                <div className="flex flex-wrap gap-2">
                  {form.images?.map((img, i) => (
                    <div key={i} className="relative h-20 w-20 rounded-lg overflow-hidden border group">
                      <img src={img} alt={`img-${i}`} className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(i)}
                        className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-4 w-4 text-white" />
                      </button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingImages}
                    className="h-20 w-20 flex-col gap-1"
                  >
                    <Upload className="h-4 w-4" />
                    <span className="text-xs">{uploadingImages ? "Subiendo..." : "Subir"}</span>
                  </Button>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={uploadingImages}>
                  {editingProduct ? "Guardar cambios" : "Agregar producto"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Product list */}
      <div className="space-y-3">
        <AnimatePresence>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-muted rounded-lg animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No hay productos aún. Agrega tu primer producto.</p>
            </div>
          ) : (
            products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div
                      className="flex items-center gap-4 p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => setExpandedId(expandedId === product.id ? null : product.id)}
                    >
                      <div className="h-14 w-14 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                        {product.images?.[0] ? (
                          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-xs text-muted-foreground">Sin img</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{categoryName(product.categoryId)} · {formatPrice(product.price, branding.currency)} · Stock: {product.stock}{product.contactPhone ? ` · 📞 +${product.contactPhone}` : ""}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => { e.stopPropagation(); handleEdit(product) }}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => { e.stopPropagation(); handleDelete(product.id) }}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                        {expandedId === product.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </div>
                    </div>
                    <AnimatePresence>
                      {expandedId === product.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-0 border-t">
                            <p className="text-sm text-muted-foreground mt-3">{product.description}</p>
                            {product.images && product.images.length > 0 && (
                              <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                                {product.images.map((img, i) => (
                                  <img key={i} src={img} alt={`${product.name} ${i}`} className="h-16 w-16 rounded object-cover border" />
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
