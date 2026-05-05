import { motion } from "framer-motion"
import { LayoutGrid } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/store/useStore"

export default function CategoryFilter() {
  const { categories, selectedCategory, setSelectedCategory } = useStore()

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant={selectedCategory === "" ? "default" : "outline"}
        size="sm"
        onClick={() => setSelectedCategory("")}
        className="gap-1 rounded-full"
      >
        <LayoutGrid className="h-4 w-4" /> Todos
      </Button>
      {categories.map((cat) => (
        <motion.div key={cat.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant={selectedCategory === cat.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(cat.id)}
            className="rounded-full"
          >
            {cat.name}
          </Button>
        </motion.div>
      ))}
    </div>
  )
}
