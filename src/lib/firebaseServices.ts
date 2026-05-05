import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  Timestamp,
  writeBatch,
  setDoc,
} from "firebase/firestore"
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage"
import { db, storage } from "@/lib/firebase"
import type { Product, Category, Branding } from "@/types"
import { demoProducts, demoCategories, demoBranding } from "./demoData"

// Check if Firebase is configured (not placeholder)
const isFirebaseConfigured = () => {
  const config = (db as any)._databaseId?.projectId || ""
  return config && config !== "TU_PROYECTO"
}

// ============ BRANDING ============
const BRANDING_DOC = "settings/branding"

export async function getBranding(): Promise<Branding> {
  if (!isFirebaseConfigured()) return demoBranding
  try {
    const snap = await getDoc(doc(db, BRANDING_DOC))
    if (snap.exists()) {
      return snap.data() as Branding
    }
  } catch {
    return demoBranding
  }
  return demoBranding
}

export async function saveBranding(branding: Branding): Promise<void> {
  if (!isFirebaseConfigured()) {
    console.log("Firebase no configurado. Guardando en localStorage como fallback.")
    localStorage.setItem("branding", JSON.stringify(branding))
    return
  }
  await setDoc(doc(db, BRANDING_DOC), branding)
}

// ============ CATEGORIES ============
export async function getCategories(): Promise<Category[]> {
  if (!isFirebaseConfigured()) return demoCategories
  try {
    const q = query(collection(db, "categories"), orderBy("name", "asc"))
    const snap = await getDocs(q)
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Category))
  } catch {
    return demoCategories
  }
}

export async function addCategory(name: string): Promise<Category> {
  const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")
  if (!isFirebaseConfigured()) {
    const newCat: Category = { id: `cat-${Date.now()}`, name, slug, createdAt: new Date() }
    demoCategories.push(newCat)
    return newCat
  }
  const docRef = await addDoc(collection(db, "categories"), {
    name,
    slug,
    createdAt: Timestamp.now(),
  })
  return { id: docRef.id, name, slug, createdAt: new Date() }
}

export async function updateCategory(id: string, name: string): Promise<void> {
  const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")
  if (!isFirebaseConfigured()) {
    const cat = demoCategories.find((c) => c.id === id)
    if (cat) { cat.name = name; cat.slug = slug }
    return
  }
  await updateDoc(doc(db, "categories", id), { name, slug })
}

export async function deleteCategory(id: string): Promise<void> {
  if (!isFirebaseConfigured()) {
    const idx = demoCategories.findIndex((c) => c.id === id)
    if (idx >= 0) demoCategories.splice(idx, 1)
    return
  }
  await deleteDoc(doc(db, "categories", id))
}

// ============ PRODUCTS ============
export async function getProducts(): Promise<Product[]> {
  if (!isFirebaseConfigured()) return demoProducts
  try {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"))
    const snap = await getDocs(q)
    return snap.docs.map((d) => {
      const data = d.data()
      return {
        id: d.id,
        ...data,
        createdAt: data.createdAt?.toDate?.(),
        updatedAt: data.updatedAt?.toDate?.(),
      } as Product
    })
  } catch {
    return demoProducts
  }
}

export async function addProduct(product: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<Product> {
  if (!isFirebaseConfigured()) {
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      ...product,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    demoProducts.unshift(newProd)
    return newProd
  }
  const now = Timestamp.now()
  const docRef = await addDoc(collection(db, "products"), {
    ...product,
    createdAt: now,
    updatedAt: now,
  })
  return { id: docRef.id, ...product, createdAt: now.toDate(), updatedAt: now.toDate() }
}

export async function updateProduct(id: string, product: Partial<Product>): Promise<void> {
  if (!isFirebaseConfigured()) {
    const p = demoProducts.find((x) => x.id === id)
    if (p) {
      Object.assign(p, product, { updatedAt: new Date() })
    }
    return
  }
  await updateDoc(doc(db, "products", id), {
    ...product,
    updatedAt: Timestamp.now(),
  })
}

export async function deleteProduct(id: string): Promise<void> {
  if (!isFirebaseConfigured()) {
    const idx = demoProducts.findIndex((p) => p.id === id)
    if (idx >= 0) demoProducts.splice(idx, 1)
    return
  }
  await deleteDoc(doc(db, "products", id))
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!isFirebaseConfigured()) {
    return demoProducts.find((p) => p.id === id) || null
  }
  try {
    const snap = await getDoc(doc(db, "products", id))
    if (!snap.exists()) return null
    const data = snap.data()
    return {
      id: snap.id,
      ...data,
      createdAt: data.createdAt?.toDate?.(),
      updatedAt: data.updatedAt?.toDate?.(),
    } as Product
  } catch {
    return demoProducts.find((p) => p.id === id) || null
  }
}

// ============ STORAGE ============
export async function uploadImage(file: File, path: string): Promise<string> {
  if (!isFirebaseConfigured()) {
    // Local fallback: create object URL (not persistent, just for demo)
    return URL.createObjectURL(file)
  }
  const storageRef = ref(storage, `${path}/${Date.now()}_${file.name}`)
  await uploadBytes(storageRef, file)
  return getDownloadURL(storageRef)
}

export async function deleteImage(url: string): Promise<void> {
  if (!isFirebaseConfigured()) return
  try {
    const imageRef = ref(storage, url)
    await deleteObject(imageRef)
  } catch {
    // Ignore errors if file doesn't exist
  }
}

// ============ SEED DEMO DATA ============
export async function seedDemoData(): Promise<void> {
  if (!isFirebaseConfigured()) return
  try {
    const catsSnap = await getDocs(collection(db, "categories"))
    if (catsSnap.docs.length > 0) return

    const batch = writeBatch(db)

    const categories = [
      { name: "Electrónica", slug: "electronica" },
      { name: "Hogar", slug: "hogar" },
      { name: "Moda", slug: "moda" },
      { name: "Deportes", slug: "deportes" },
      { name: "Juguetes", slug: "juguetes" },
    ]

    categories.forEach((cat) => {
      const ref = doc(collection(db, "categories"))
      batch.set(ref, { ...cat, createdAt: Timestamp.now() })
    })

    await batch.commit()
  } catch {
    // Silently fail if offline
  }
}
