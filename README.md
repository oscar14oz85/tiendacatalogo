# 🛍️ Tienda Online Fullstack

Catálogo de productos moderno, responsive y fácil de usar. Desarrollado con **React + Vite + TypeScript + Tailwind CSS + shadcn/ui** y **Firebase** (Auth + Firestore + Storage).

---

## ✨ Características

| Función | Descripción |
|---------|-------------|
| 🏠 Página principal | Hero atractivo, grid de productos con filtros y búsqueda |
| 📦 Detalle de producto | Múltiples fotos, descripción, precio, stock, contacto por WhatsApp |
| 🎨 Personalización completa | Logo, imagen hero, colores, nombre y descripción del negocio |
| 🛠️ Panel Admin | Protegido con login simple. Gestión intuitiva de productos y categorías |
| 🌙 Modo oscuro | Toggle entre tema claro y oscuro |
| 📱 Responsive | Diseño mobile-first, se ve perfecto en cualquier dispositivo |
| ⚡ Animaciones suaves | Framer Motion en toda la interfaz |
| 🔥 Firebase real-time | Datos persistentes en Firestore, imágenes en Storage |

---

## 🚀 Demo en vivo

👉 **[Ver tienda online funcionando](https://2u4xlkfdo3c6g.kimi.page)**

**Acceso al Panel Admin:**
- URL: `https://2u4xlkfdo3c6g.kimi.page/admin`
- Usuario: `admin@ejemplo.com`
- Contraseña: `admin123`

---

## 📁 Estructura del proyecto

```
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # Barra superior con logo, búsqueda, tema
│   │   ├── Hero.tsx             # Banner principal
│   │   ├── ProductCard.tsx      # Tarjeta de producto
│   │   ├── ProductGrid.tsx      # Grilla responsive
│   │   ├── CategoryFilter.tsx   # Filtro por categorías
│   │   ├── Footer.tsx           # Pie de página
│   │   └── admin/
│   │       ├── AdminBranding.tsx    # Gestión de branding/colores
│   │       ├── AdminProducts.tsx    # CRUD de productos
│   │       └── AdminCategories.tsx  # CRUD de categorías
│   ├── pages/
│   │   ├── Home.tsx             # Página principal
│   │   ├── ProductDetail.tsx    # Detalle de producto
│   │   ├── AdminLogin.tsx       # Login admin
│   │   └── AdminDashboard.tsx   # Dashboard admin con tabs
│   ├── lib/
│   │   ├── firebaseConfig.ts    # Configuración de Firebase (¡a editar!)
│   │   ├── firebase.ts          # Inicialización Firebase
│   │   ├── firebaseServices.ts  # Todas las operaciones CRUD
│   │   └── demoData.ts          # Datos de demostración
│   ├── store/
│   │   └── useStore.ts          # Zustand store global
│   ├── types/
│   │   └── index.ts             # Tipos TypeScript
│   ├── App.tsx                  # Rutas principales
│   └── main.tsx                 # Punto de entrada
├── public/                      # Imágenes estáticas
├── dist/                        # Build de producción
└── package.json
```

---

## 🛠️ Requisitos previos

- **Node.js 18+** y npm
- Una cuenta de **Firebase** (gratuita en [firebase.google.com](https://firebase.google.com))

---

## 🔥 Paso 1: Configurar Firebase

### 1.1 Crear proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Clic en **"Crear proyecto"**
3. Dale un nombre (ej: `mi-tienda-online`)
4. Desactiva Google Analytics (o actívala si prefieres)
5. Clic en **"Crear proyecto"**

### 1.2 Registrar tu app web

1. En el panel del proyecto, clic en el ícono **"</>"** (Web)
2. Dale un nombre a la app (ej: `tienda-web`)
3. **No actives** Firebase Hosting todavía
4. Clic en **"Registrar app"**

### 1.3 Copiar credenciales

Firebase te mostrará un bloque de código como este:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "mi-tienda-online.firebaseapp.com",
  projectId: "mi-tienda-online",
  storageBucket: "mi-tienda-online.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

### 1.4 Pegar credenciales en el proyecto

Abre el archivo **`src/lib/firebaseConfig.ts`** y reemplaza TODO el contenido con tus credenciales:

```typescript
export const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
}
```

---

## 🗄️ Paso 2: Configurar Firestore Database

1. En Firebase Console, ve al menú lateral → **"Firestore Database"**
2. Clic en **"Crear base de datos"**
3. Selecciona **"Iniciar en modo de prueba"** (permite lectura/escritura temporal)
4. Clic en **"Siguiente"** y elige la región más cercana a tus clientes (ej: `us-central` o `southamerica-east1`)
5. Clic en **"Activar"**

> ⚠️ **Importante:** El "modo de prueba" permite acceso abierto por 30 días. Para producción, configura reglas de seguridad (ver sección de seguridad más abajo).

---

## 🖼️ Paso 3: Configurar Firebase Storage

1. En el menú lateral → **"Storage"**
2. Clic en **"Comenzar"**
3. Selecciona **"Iniciar en modo de prueba"**
4. Clic en **"Siguiente"** y elige la misma región que Firestore
5. Clic en **"Listo"**

---

## 🔐 Paso 4: Configurar Authentication (recomendado)

Para una autenticación real con Firebase (incluye login + recuperación de contraseña):

### 4.1 Habilitar Email/Password

1. En el menú lateral → **"Authentication"**
2. Clic en **"Comenzar"**
3. Ve a la pestaña **"Sign-in method"**
4. Habilita **"Email/Password"**
5. Activa también **"Email link (passwordless sign-in)"** si quieres

### 4.2 Conectar Login con Firebase

En **`src/pages/AdminLogin.tsx`**, reemplaza el `handleSubmit` simulado:

```typescript
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/lib/firebase"

// En el handleSubmit:
try {
  await signInWithEmailAndPassword(auth, email, password)
  setIsAdmin(true)
  toast.success("¡Bienvenido al panel de administración!")
  navigate("/admin/dashboard")
} catch (error) {
  toast.error("Credenciales incorrectas")
}
```

### 4.3 Conectar Recuperación de Contraseña con Firebase

El botón de **"¿Olvidaste tu contraseña?"** ya está en la interfaz. Solo conecta Firebase:

En **`src/pages/AdminLogin.tsx`**, reemplaza el `handlePasswordReset` simulado:

```typescript
import { sendPasswordResetEmail } from "firebase/auth"
import { auth } from "@/lib/firebase"

// En handlePasswordReset, reemplaza la simulación por:
await sendPasswordResetEmail(auth, resetEmail)
```

Y elimina el bloque comentado y la simulación (`await new Promise...`).

### 4.4 Crear usuario admin

Ve a **Authentication → Users → Agregar usuario** y crea el email/contraseña que usarás como administrador.

---

## 📦 Paso 5: Instalar dependencias y probar localmente

```bash
# Navegar al proyecto
cd /mnt/agents/output/app

# Instalar dependencias (ya están instaladas, pero por si acaso)
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🚀 Paso 6: Deploy en Firebase Hosting

### 6.1 Instalar Firebase CLI (global)

```bash
npm install -g firebase-tools
```

### 6.2 Iniciar sesión en Firebase

```bash
firebase login
```

Se abrirá una ventana del navegador para autorizar. Clic en **"Permitir"**.

### 6.3 Inicializar Firebase Hosting en tu proyecto

```bash
# Desde la carpeta del proyecto
cd /mnt/agents/output/app

# Inicializar
firebase init hosting
```

Sigue las preguntas:
- **Are you ready to proceed?** → `Y`
- **Select a default Firebase project for this directory** → Elige tu proyecto creado
- **What do you want to use as your public directory?** → Escribe: `dist`
- **Configure as a single-page app (rewrite all urls to /index.html)?** → `Y`
- **Set up automatic builds and deploys with GitHub?** → `N` (o `Y` si usas GitHub)

### 6.4 Construir para producción

```bash
npm run build
```

Esto genera la carpeta `dist/` con todos los archivos optimizados.

### 6.5 Deploy!

```bash
firebase deploy
```

Firebase te dará una URL como:
`https://mi-tienda-online.web.app`

🎉 ¡Tu tienda está en línea!

---

## 🔑 Cómo cambiar las credenciales de admin

### Opción A: Login simple (actual)
Edita el archivo **`src/pages/AdminLogin.tsx`**:

```typescript
// Cambia estas líneas:
if (email === "admin@ejemplo.com" && password === "admin123") {
```

Por tus nuevas credenciales:
```typescript
if (email === "tuemail@negocio.com" && password === "TuContraseñaSegura123") {
```

Vuelve a hacer deploy después de cambiar:
```bash
npm run build && firebase deploy
```

### Opción B: Firebase Auth (más seguro)
Como se describió en el **Paso 4**, configura Firebase Authentication con Email/Password para una solución profesional con sesiones reales, recuperación de contraseña, etc.

---

## 🎨 Guía de personalización desde el Admin

1. Accede a `/admin` e inicia sesión
2. Ve a la pestaña **"Branding"**
3. Sube tu logo (se verá en el header y favicon)
4. Sube una imagen de hero (banner principal)
5. Cambia el título y subtítulo
6. Selecciona los colores primario, secundario y de fondo con los selectores de color
7. Cambia el nombre y descripción del negocio
8. Clic en **"Guardar cambios"**

Los cambios se reflejan **instantáneamente** en toda la tienda.

---

## 🧩 Cómo agregar más funcionalidades después

### Añadir pasarela de pagos (Stripe/PayPal)
1. Instala la librería: `npm install @stripe/stripe-js`
2. Crea un componente `Checkout.tsx` en `src/components/`
3. Agrega la ruta en `App.tsx`: `<Route path="/checkout" element={<Checkout />} />`
4. Implementa el flujo de Stripe Elements

### Añadir carrito de compras
1. En `src/types/index.ts`, la interfaz `CartItem` ya existe
2. En `src/store/useStore.ts`, agrega:
   ```typescript
   cart: CartItem[]
   addToCart: (item: CartItem) => void
   removeFromCart: (productId: string) => void
   ```
3. Crea un componente `CartDrawer.tsx` con shadcn/ui Sheet
4. Agrega el botón del carrito en `Navbar.tsx`

### Añadir órdenes / pedidos
1. Crea una nueva colección en Firestore: `orders`
2. En `db/schema` mental, cada orden tiene: `userId`, `items`, `total`, `status`, `createdAt`
3. Crea un router de tRPC o usa Firebase directamente:
   ```typescript
   // src/lib/firebaseServices.ts
   export async function createOrder(order: Omit<Order, "id">) { ... }
   export async function getOrders() { ... }
   ```
4. Crea la página `src/pages/Orders.tsx`

### Añadir autenticación de clientes
1. Habilita Authentication en Firebase Console
2. Crea páginas: `Login.tsx`, `Register.tsx`, `Profile.tsx`
3. Usa `signInWithEmailAndPassword`, `createUserWithEmailAndPassword`
4. Guarda datos de perfil en Firestore colección `users`

### Añadir reseñas / ratings
1. Nueva colección: `reviews` con `productId`, `userId`, `rating`, `comment`, `createdAt`
2. Muestra las reseñas en `ProductDetail.tsx`
3. Agrega formulario de reseña para usuarios logueados

### Añadir búsqueda avanzada
1. Instala Algolia o Meilisearch, o usa Firebase queries:
   ```typescript
   query(productsRef, where("price", ">=", minPrice), where("price", "<=", maxPrice))
   ```
2. Agrega filtros de rango de precio en `Home.tsx`

### Añadir notificaciones push
1. Habilita Firebase Cloud Messaging
2. Solicita permisos de notificación en el navegador
3. Envía notificaciones cuando hay nuevos productos u ofertas

---

## 🔒 Seguridad recomendada para producción

Cuando pases a producción, actualiza las reglas de Firestore:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Productos: lectura pública, escritura solo admin
    match /products/{product} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
    // Categorías: lectura pública, escritura solo admin
    match /categories/{category} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
    // Branding: lectura pública, escritura solo admin
    match /settings/branding {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
  }
}
```

Para Storage:
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## 📞 Soporte y contacto

¿Necesitas ayuda personalizada?

- **Email:** soporte@mitienda.com
- **WhatsApp:** [Contactar](#)
- **Panel admin:** Accede a `/admin` para gestionar todo

---

## 📝 Licencia

Este proyecto es de uso libre para tus negocios. Puedes modificarlo, venderlo como servicio o usarlo personalmente.

---

## 🙏 Créditos

- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Firebase](https://firebase.google.com)
- [Framer Motion](https://www.framer.com/motion)

---

**¡Tu tienda online está lista para conquistar el mundo digital! 🚀**
