import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import { Upload, Image, Type, Paintbrush, Save, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/store/useStore"
import { getBranding, saveBranding, uploadImage } from "@/lib/firebaseServices"
import { toast } from "sonner"

export default function AdminBranding() {
  const { branding, setBranding } = useStore()
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(branding)
  const logoInputRef = useRef<HTMLInputElement>(null)
  const heroInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const b = await getBranding()
      setBranding(b)
      setForm(b)
      setLoading(false)
    }
    load()
  }, [setBranding])

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    toast.info("Subiendo logo...")
    const url = await uploadImage(file, "logos")
    setForm((prev) => ({ ...prev, logo: url }))
    toast.success("Logo subido correctamente")
  }

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    toast.info("Subiendo imagen del hero...")
    const url = await uploadImage(file, "heroes")
    setForm((prev) => ({ ...prev, heroImage: url }))
    toast.success("Imagen del hero subida correctamente")
  }

  const handleSave = async () => {
    setSaving(true)
    await saveBranding(form)
    setBranding(form)
    setSaving(false)
    toast.success("Cambios guardados correctamente")
  }

  const handleReset = async () => {
    const b = await getBranding()
    setForm(b)
    toast.info("Valores restaurados")
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 bg-muted rounded animate-pulse" />
        <div className="h-40 bg-muted rounded animate-pulse" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Preview */}
      <Card className="overflow-hidden">
        <div className="relative h-48 overflow-hidden">
          {form.heroImage ? (
            <img src={form.heroImage} alt="Hero preview" className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-primary/20 to-secondary/20" />
          )}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-2xl font-bold">{form.heroTitle || "Título del Hero"}</h2>
              <p className="mt-1">{form.heroSubtitle || "Subtítulo del Hero"}</p>
            </div>
          </div>
        </div>
        <CardContent className="p-4 flex items-center gap-4">
          {form.logo ? (
            <img src={form.logo} alt="Logo preview" className="h-12 w-12 rounded object-contain" />
          ) : (
            <div className="h-12 w-12 rounded bg-primary flex items-center justify-center text-white font-bold">
              {form.businessName?.charAt(0) || "M"}
            </div>
          )}
          <div>
            <p className="font-semibold">{form.businessName || "Mi Tienda"}</p>
            <p className="text-sm text-muted-foreground">{form.businessDescription || "Descripción del negocio"}</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Logo & Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Image className="h-5 w-5" /> Imágenes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Logo */}
              <div className="space-y-2">
                <Label>Logo del negocio</Label>
                <p className="text-xs text-muted-foreground">
                  Recomendado: 512 × 512 px. Formato PNG o JPG con fondo transparente para mejor resultado.
                </p>
                <div className="flex items-center gap-4">
                  {form.logo && (
                    <img src={form.logo} alt="Logo" className="h-16 w-16 rounded-lg object-contain border" />
                  )}
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      ref={logoInputRef}
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      onClick={() => logoInputRef.current?.click()}
                      className="gap-2 w-full"
                    >
                      <Upload className="h-4 w-4" /> Subir logo
                    </Button>
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="space-y-2">
                <Label>Imagen del Hero (fondo principal)</Label>
                <p className="text-xs text-muted-foreground">
                  Recomendado: 1920 × 1080 px (16:9). Usa una imagen de alta calidad para que se vea profesional en pantallas grandes.
                </p>
                <div className="flex items-center gap-4">
                  {form.heroImage && (
                    <img src={form.heroImage} alt="Hero" className="h-16 w-16 rounded-lg object-cover border" />
                  )}
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      ref={heroInputRef}
                      onChange={handleHeroUpload}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      onClick={() => heroInputRef.current?.click()}
                      className="gap-2 w-full"
                    >
                      <Upload className="h-4 w-4" /> Subir imagen hero
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Texts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Type className="h-5 w-5" /> Textos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="businessName">Nombre del negocio</Label>
                <Input
                  id="businessName"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  placeholder="Mi Tienda"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="businessDesc">Descripción corta</Label>
                <Textarea
                  id="businessDesc"
                  value={form.businessDescription}
                  onChange={(e) => setForm({ ...form, businessDescription: e.target.value })}
                  placeholder="Los mejores productos al mejor precio"
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="heroTitle">Título del Hero</Label>
                <Input
                  id="heroTitle"
                  value={form.heroTitle}
                  onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
                  placeholder="Bienvenido a Mi Tienda"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="heroSubtitle">Subtítulo del Hero</Label>
                <Input
                  id="heroSubtitle"
                  value={form.heroSubtitle}
                  onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
                  placeholder="Descubre productos increíbles"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Moneda de la tienda</Label>
                <select
                  id="currency"
                  value={form.currency || "USD"}
                  onChange={(e) => setForm({ ...form, currency: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="USD">US$ — Dólar estadounidense</option>
                  <option value="PYG">₲ — Guaraní paraguayo</option>
                  <option value="BRL">R$ — Real brasileño</option>
                  <option value="ARS">$ — Peso argentino</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Colors */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Paintbrush className="h-5 w-5" /> Colores principales
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="primaryColor">Color primario (botones, enlaces)</Label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    id="primaryColor"
                    value={form.primaryColor}
                    onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                    className="h-10 w-10 rounded cursor-pointer border"
                  />
                  <Input
                    value={form.primaryColor}
                    onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                    className="w-32 font-mono"
                  />
                  <div
                    className="h-10 flex-1 rounded-lg"
                    style={{ backgroundColor: form.primaryColor }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="secondaryColor">Color secundario (acentos)</Label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    id="secondaryColor"
                    value={form.secondaryColor}
                    onChange={(e) => setForm({ ...form, secondaryColor: e.target.value })}
                    className="h-10 w-10 rounded cursor-pointer border"
                  />
                  <Input
                    value={form.secondaryColor}
                    onChange={(e) => setForm({ ...form, secondaryColor: e.target.value })}
                    className="w-32 font-mono"
                  />
                  <div
                    className="h-10 flex-1 rounded-lg"
                    style={{ backgroundColor: form.secondaryColor }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bgColor">Color de fondo</Label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    id="bgColor"
                    value={form.bgColor}
                    onChange={(e) => setForm({ ...form, bgColor: e.target.value })}
                    className="h-10 w-10 rounded cursor-pointer border"
                  />
                  <Input
                    value={form.bgColor}
                    onChange={(e) => setForm({ ...form, bgColor: e.target.value })}
                    className="w-32 font-mono"
                  />
                  <div
                    className="h-10 flex-1 rounded-lg border"
                    style={{ backgroundColor: form.bgColor }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Color Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Vista previa de colores</CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className="space-y-4 rounded-xl p-6 border"
                style={{ backgroundColor: form.bgColor }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-full"
                    style={{ backgroundColor: form.primaryColor }}
                  />
                  <span style={{ color: form.primaryColor }}>Color primario</span>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-full"
                    style={{ backgroundColor: form.secondaryColor }}
                  />
                  <span style={{ color: form.secondaryColor }}>Color secundario</span>
                </div>
                <Button
                  style={{
                    backgroundColor: form.primaryColor,
                    borderColor: form.primaryColor,
                    color: "#ffffff",
                  }}
                >
                  Botón primario
                </Button>
                <Button
                  variant="outline"
                  style={{
                    borderColor: form.secondaryColor,
                    color: form.secondaryColor,
                  }}
                >
                  Botón secundario
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 sticky bottom-4 bg-background/80 backdrop-blur p-4 rounded-xl border shadow-sm">
        <Button variant="outline" onClick={handleReset} className="gap-2">
          <RotateCcw className="h-4 w-4" /> Restaurar
        </Button>
        <Button onClick={handleSave} disabled={saving} className="gap-2">
          <Save className="h-4 w-4" />
          {saving ? "Guardando..." : "Guardar cambios"}
        </Button>
      </div>
    </div>
  )
}
