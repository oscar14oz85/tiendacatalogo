import { motion } from "framer-motion"
import { useStore } from "@/store/useStore"
import { Sparkles } from "lucide-react"

export default function Hero() {
  const { branding } = useStore()

  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        {branding.heroImage ? (
          <img
            src={branding.heroImage}
            alt="Hero"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />
        )}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            Nueva colección disponible
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {branding.heroTitle || "Bienvenido a Mi Tienda"}
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/90">
            {branding.heroSubtitle || "Descubre productos increíbles para tu día a día"}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
