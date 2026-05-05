export interface Category {
  id: string
  name: string
  slug: string
  createdAt?: Date
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  categoryId: string
  categoryName?: string
  stock: number
  contactPhone?: string
  createdAt?: Date
  updatedAt?: Date
}

export interface Branding {
  businessName: string
  businessDescription: string
  logo: string
  heroImage: string
  heroTitle: string
  heroSubtitle: string
  primaryColor: string
  secondaryColor: string
  bgColor: string
  currency: string
}

export interface CartItem {
  product: Product
  quantity: number
}
