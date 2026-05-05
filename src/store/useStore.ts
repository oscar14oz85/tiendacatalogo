import { create } from "zustand"
import type { Product, Category, Branding } from "@/types"

interface StoreState {
  // Auth
  isAdmin: boolean
  setIsAdmin: (v: boolean) => void

  // Data
  products: Product[]
  categories: Category[]
  branding: Branding

  setProducts: (products: Product[]) => void
  setCategories: (categories: Category[]) => void
  setBranding: (branding: Branding) => void

  // Search & filter
  searchQuery: string
  selectedCategory: string
  setSearchQuery: (q: string) => void
  setSelectedCategory: (id: string) => void

  // Theme
  darkMode: boolean
  toggleDarkMode: () => void
  setDarkMode: (v: boolean) => void
}

const defaultBranding: Branding = {
  businessName: "Mi Tienda",
  businessDescription: "Los mejores productos al mejor precio",
  logo: "",
  heroImage: "/hero.jpg",
  heroTitle: "Descubre Productos Únicos",
  heroSubtitle: "Calidad, estilo y buen precio en un solo lugar",
  primaryColor: "#6366f1",
  secondaryColor: "#10b981",
  bgColor: "#ffffff",
  currency: "USD",
}

export const useStore = create<StoreState>((set) => ({
  isAdmin: false,
  setIsAdmin: (v) => set({ isAdmin: v }),

  products: [],
  categories: [],
  branding: defaultBranding,

  setProducts: (products) => set({ products }),
  setCategories: (categories) => set({ categories }),
  setBranding: (branding) => set({ branding }),

  searchQuery: "",
  selectedCategory: "",
  setSearchQuery: (q) => set({ searchQuery: q }),
  setSelectedCategory: (id) => set({ selectedCategory: id }),

  darkMode: false,
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  setDarkMode: (v) => set({ darkMode: v }),
}))
