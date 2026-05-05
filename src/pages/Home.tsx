import { useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Package } from "lucide-react"
import Hero from "@/components/Hero"
import CategoryFilter from "@/components/CategoryFilter"
import ProductCard from "@/components/ProductCard"
import { useStore } from "@/store/useStore"
import { getProducts, getCategories, getBranding } from "@/lib/firebaseServices"
import { seedDemoData } from "@/lib/firebaseServices"

export default function Home() {
  const { products, setProducts, categories, setCategories, setBranding, searchQuery, selectedCategory } = useStore()

  useEffect(() => {
    async function loadData() {
      try {
        await seedDemoData()
        const [prods, cats, brand] = await Promise.all([
          getProducts(),
          getCategories(),
          getBranding(),
        ])
        setProducts(prods)
        setCategories(cats)
        setBranding(brand)
      } catch (err) {
        console.error("Error loading data:", err)
      }
    }
    loadData()
  }, [setProducts, setCategories, setBranding])

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = !selectedCategory || p.categoryId === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [products, searchQuery, selectedCategory])

  // Map category names
  const productsWithCategoryName = useMemo(() => {
    return filteredProducts.map((p) => ({
      ...p,
      categoryName: categories.find((c) => c.id === p.categoryId)?.name || "Sin categoría",
    }))
  }, [filteredProducts, categories])

  return (
    <div>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Nuestros Productos</h2>
          <CategoryFilter />
        </div>

        {/* Product grid */}
        <AnimatePresence mode="wait">
          {productsWithCategoryName.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {productsWithCategoryName.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20 text-muted-foreground"
            >
              <Package className="h-16 w-16 mb-4 opacity-50" />
              <p className="text-lg font-medium">No se encontraron productos</p>
              <p className="text-sm">Prueba con otra búsqueda o categoría</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  )
}
