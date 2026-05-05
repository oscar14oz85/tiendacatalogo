import { useState } from "react"
import { useNavigate } from "react-router"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, LogIn, Eye, EyeOff, KeyRound, ArrowLeft, MailCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useStore } from "@/store/useStore"
import { toast } from "sonner"

export default function AdminLogin() {
  const navigate = useNavigate()
  const { setIsAdmin } = useStore()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showResetDialog, setShowResetDialog] = useState(false)
  const [resetEmail, setResetEmail] = useState("")
  const [resetSent, setResetSent] = useState(false)
  const [resetting, setResetting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulación de login - en producción usarías Firebase Auth
    // Por ahora usamos credenciales simples para facilitar el uso
    if (email === "admin@ejemplo.com" && password === "admin123") {
      setIsAdmin(true)
      toast.success("¡Bienvenido al panel de administración!")
      navigate("/admin/dashboard")
    } else {
      toast.error("Credenciales incorrectas")
    }

    setLoading(false)
  }

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!resetEmail) {
      toast.error("Ingresa tu correo electrónico")
      return
    }

    setResetting(true)

    /*
     * ============================================================
     * PARA PRODUCCIÓN CON FIREBASE AUTH:
     * Descomenta estas líneas y elimina la simulación de abajo:
     *
     * import { sendPasswordResetEmail } from "firebase/auth"
     * import { auth } from "@/lib/firebase"
     *
     * await sendPasswordResetEmail(auth, resetEmail)
     * ============================================================
     */

    // Simulación de envío (quitar en producción con Firebase Auth real)
    await new Promise((r) => setTimeout(r, 1200))

    setResetSent(true)
    setResetting(false)
    toast.success("Correo de recuperación enviado")
  }

  const closeResetDialog = () => {
    setShowResetDialog(false)
    setResetSent(false)
    setResetEmail("")
  }

  return (
    <div className="mx-auto flex max-w-md items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <Card className="border shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">Panel de Administración</CardTitle>
            <CardDescription>
              Ingresa tus credenciales para acceder al panel
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <Button type="submit" className="w-full gap-2" disabled={loading}>
                <LogIn className="h-4 w-4" />
                {loading ? "Ingresando..." : "Ingresar"}
              </Button>
            </form>

            {/* Recuperar contraseña */}
            <div className="mt-4 text-center">
              <Button
                variant="link"
                size="sm"
                className="text-muted-foreground hover:text-primary gap-1"
                onClick={() => setShowResetDialog(true)}
              >
                <KeyRound className="h-3.5 w-3.5" /> ¿Olvidaste tu contraseña?
              </Button>
            </div>

            <div className="mt-4 text-center text-xs text-muted-foreground">
              <p>Usuario demo: <strong>admin@ejemplo.com</strong></p>
              <p>Contraseña: <strong>admin123</strong></p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Dialog de recuperación de contraseña */}
      <Dialog open={showResetDialog} onOpenChange={closeResetDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-primary" />
              Recuperar contraseña
            </DialogTitle>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {!resetSent ? (
              <motion.form
                key="reset-form"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handlePasswordReset}
                className="space-y-4"
              >
                <p className="text-sm text-muted-foreground">
                  Ingresa el correo electrónico asociado a tu cuenta. Te enviaremos un enlace para restablecer tu contraseña.
                </p>
                <div className="space-y-2">
                  <Label htmlFor="resetEmail">Correo electrónico</Label>
                  <Input
                    id="resetEmail"
                    type="email"
                    placeholder="admin@ejemplo.com"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={closeResetDialog}>
                    Cancelar
                  </Button>
                  <Button type="submit" size="sm" disabled={resetting} className="gap-2">
                    {resetting ? "Enviando..." : (
                      <>
                        <MailCheck className="h-4 w-4" /> Enviar enlace
                      </>
                    )}
                  </Button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="reset-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30">
                  <MailCheck className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">¡Correo enviado!</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Revisa tu bandeja de entrada en <strong>{resetEmail}</strong>. Si el correo está registrado, recibirás un enlace para restablecer tu contraseña.
                  </p>
                </div>
                <div className="bg-muted/50 rounded-lg p-3 text-xs text-muted-foreground text-left">
                  <strong>Nota para el desarrollador:</strong> Esta es una simulación. Para producción, conecta Firebase Auth usando <code>sendPasswordResetEmail(auth, email)</code>. Ve el archivo AdminLogin.tsx para más detalles.
                </div>
                <Button variant="outline" size="sm" onClick={closeResetDialog} className="gap-1">
                  <ArrowLeft className="h-4 w-4" /> Volver al login
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </div>
  )
}
