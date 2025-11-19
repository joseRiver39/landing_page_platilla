import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, ArrowRight, BarChart3, ShieldCheck, Zap, Menu } from 'lucide-react'
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
              <Zap className="w-5 h-5" />
            </div>
            <span>TuMarca</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="#beneficios" className="hover:text-foreground transition-colors">
              Beneficios
            </Link>
            <Link href="#servicios" className="hover:text-foreground transition-colors">
              Servicios
            </Link>
            <Link href="#contacto" className="hover:text-foreground transition-colors">
              Contacto
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex">
              Iniciar Sesión
            </Button>
            <Button className="hidden md:inline-flex">Empezar Ahora</Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
              <span className="sr-only">Menú</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 lg:py-40 px-4 md:px-6">
          <div className="container mx-auto max-w-5xl text-center space-y-8">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
              Nuevo: Consultoría Gratuita
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
              Impulsa tu negocio al <span className="text-muted-foreground">siguiente nivel</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
              Ayudamos a empresas como la tuya a optimizar procesos, aumentar ventas y construir relaciones duraderas con sus clientes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8">
                Solicitar Demo
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base h-12 px-8 bg-transparent">
                Ver Casos de Éxito
              </Button>
            </div>
            <div className="pt-12 flex items-center justify-center gap-8 text-muted-foreground grayscale opacity-70">
              {/* Placeholder logos */}
              <div className="flex items-center gap-2 font-semibold"><div className="w-6 h-6 bg-current rounded-full"></div>Acme Inc</div>
              <div className="flex items-center gap-2 font-semibold"><div className="w-6 h-6 bg-current rounded-full"></div>Globex</div>
              <div className="flex items-center gap-2 font-semibold"><div className="w-6 h-6 bg-current rounded-full"></div>Soylent</div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="beneficios" className="py-20 bg-secondary/30 px-4 md:px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Por qué elegirnos</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Ofrecemos soluciones integrales diseñadas para escalar contigo.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Resultados Medibles</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nos enfocamos en métricas que importan. Visualiza tu crecimiento con reportes detallados y transparentes.
                </p>
              </div>
              
              <div className="bg-background p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Implementación Rápida</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sin tiempos de espera largos. Nuestro equipo pone en marcha tu estrategia en tiempo récord.
                </p>
              </div>
              
              <div className="bg-background p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Seguridad Garantizada</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Tus datos y los de tus clientes son nuestra prioridad. Cumplimos con los más altos estándares de seguridad.
                </p>
              </div>
            </div>

            <div className="mt-16 grid md:grid-cols-2 gap-8 items-center bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 overflow-hidden relative">
              <div className="relative z-10 space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold">¿Listo para transformar tu negocio?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-foreground/80" />
                    <span>Auditoría inicial gratuita</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-foreground/80" />
                    <span>Soporte dedicado 24/7</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-foreground/80" />
                    <span>Cancelación en cualquier momento</span>
                  </li>
                </ul>
              </div>
              <div className="relative z-10 flex justify-center md:justify-end">
                 <div className="bg-background/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 max-w-sm w-full">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-full bg-white/20"></div>
                      <div>
                        <div className="h-2 w-24 bg-white/20 rounded mb-1"></div>
                        <div className="h-2 w-16 bg-white/10 rounded"></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-white/10 rounded"></div>
                      <div className="h-2 w-full bg-white/10 rounded"></div>
                      <div className="h-2 w-2/3 bg-white/10 rounded"></div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-20 px-4 md:px-6">
          <div className="container mx-auto max-w-xl">
            <div className="text-center mb-10 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Hablemos de tu proyecto</h2>
              <p className="text-muted-foreground text-lg">
                Déjanos tus datos y un especialista te contactará en menos de 24 horas.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
              <form className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Nombre completo
                  </label>
                  <Input id="name" placeholder="Ej. Juan Pérez" required className="bg-background" />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Correo electrónico
                  </label>
                  <Input id="email" type="email" placeholder="juan@empresa.com" required className="bg-background" />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Mensaje
                  </label>
                  <Textarea 
                    id="message" 
                    placeholder="Cuéntanos brevemente sobre tus necesidades..." 
                    className="min-h-[120px] bg-background resize-none" 
                  />
                </div>
                
                <Button type="submit" className="w-full text-base h-11">
                  Enviar Mensaje
                </Button>
                
                <p className="text-xs text-center text-muted-foreground mt-4">
                  Al enviar este formulario, aceptas nuestra política de privacidad. No compartiremos tus datos.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/20 py-12 px-4 md:px-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-primary-foreground">
              <Zap className="w-3 h-3" />
            </div>
            <span>TuMarca</span>
          </div>
          
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacidad</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Términos</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Cookies</Link>
          </div>
          
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} TuMarca Inc. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}
