"use client"

import { SoundWave } from "@/components/sound-wave"
import { Music, Mic, Camera, Video, Sparkles, CheckCircle2, Mail, Phone, Instagram } from "lucide-react"
import Image from "next/image"

export default function CatalogoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="relative overflow-hidden border-b border-border/50">
        {/* Fondo animado con gradientes dorados */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.85_0.15_70/0.15),transparent_50%),radial-gradient(circle_at_70%_80%,oklch(0.70_0.18_45/0.12),transparent_50%)]" />

        {/* Partículas flotantes */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
          <div className="flex flex-col items-center text-center space-y-8 sm:space-y-12">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <Image
                src="/logo.png"
                alt="Making Money Studios Logo"
                fill
                className="object-contain drop-shadow-[0_0_50px_rgba(255,127,80,0.5)]"
                priority
              />
            </div>

            <div className="flex items-center gap-3 glass px-4 sm:px-6 py-3 rounded-full">
              <div className="w-3 h-3 rounded-full bg-secondary animate-pulse" />
              <span className="font-semibold text-xs sm:text-sm tracking-wide text-white">
                ABIERTO 09:00 AM - 9:00 PM
              </span>
            </div>
          </div>
        </div>

        {/* Onda decorativa en el borde inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 space-y-20 sm:space-y-28 md:space-y-32">
        <section>
          <div className="mb-12 sm:mb-16">
            <div className="flex items-center gap-3 mb-4">
              <SoundWave bars={3} className="h-6 sm:h-8" color="secondary" />
              <span className="text-xs font-bold text-secondary tracking-widest">INSTALACIONES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-balance bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              Áreas del Estudio
            </h2>
          </div>

          <div className="grid gap-6 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Área de Grabación */}
            <div className="group relative glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl glass-light flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Mic className="w-7 h-7 text-primary" />
                    </div>
                    <div className="text-5xl font-black text-primary/20">01</div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Área de Grabación</h3>
                </div>
                <ul className="space-y-3 text-sm leading-relaxed">
                  {[
                    "YAMAHA SUBWOOFER HS8",
                    "MIC AKG C414 XLS ST",
                    "PRESONUS MONITOR STATION V2",
                    "MONITOR PC 32 PULGADAS",
                    "4 MONITORES DE AUDIO YAMAHA (HS8-HS5)",
                    "INTERFAZ DE AUDIO FOCUSRITE SCARLETT 18i8",
                    "WORKSTATION ALTA GAMA (PC)",
                    "2 SILLAS CONFORTABLES (GAMER)",
                    "MUEBLE PARA 3 PERSONAS",
                    "AIRE CONFORTABLE",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 group/item">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                      <span className="text-muted-foreground group-hover/item:text-foreground transition-colors">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Área de Ensayo */}
            <div className="group relative glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-primary to-secondary" />
              <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl glass-light flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Music className="w-7 h-7 text-secondary" />
                    </div>
                    <div className="text-5xl font-black text-secondary/20">02</div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Área de Ensayo</h3>
                </div>
                <ul className="space-y-3 text-sm leading-relaxed">
                  {["2 BOCINAS", "2 MICRÓFONOS", "SILLAS", "AIRE CONFORTABLE"].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 group/item">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                      <span className="text-muted-foreground group-hover/item:text-foreground transition-colors">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Área para Invitados */}
            <div className="group relative glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl glass-light flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Sparkles className="w-7 h-7 text-primary" />
                    </div>
                    <div className="text-5xl font-black text-primary/20">03</div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Área para Invitados</h3>
                </div>
                <ul className="space-y-3 text-sm leading-relaxed">
                  {["MUEBLES PARA 8 PERSONAS", "TV PLASMA 55 PULG", "VIDEO JUEGOS", "AGUA FRÍA", "WIFI"].map(
                    (item, idx) => (
                      <li key={idx} className="flex items-start gap-3 group/item">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                        <span className="text-muted-foreground group-hover/item:text-foreground transition-colors">
                          {item}
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-12 sm:mb-16">
            <div className="flex items-center gap-3 mb-4">
              <SoundWave bars={3} className="h-6 sm:h-8" color="secondary" />
              <span className="text-xs font-bold text-secondary tracking-widest">QUÉ OFRECEMOS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              Servicios
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { name: "GRABACIÓN", icon: Mic },
              { name: "PRODUCCIÓN", icon: Music },
              { name: "MEZCLA BÁSICA", icon: Music },
              { name: "PRODUCCIÓN COMPLETA", icon: Music },
              { name: "MASTERIZACIÓN", icon: Music },
              { name: "FOTOS", icon: Camera },
              { name: "VIDEO", icon: Video },
              { name: "COVER", icon: Camera },
              { name: "VISUALIZER", icon: Video },
              { name: "MINIATURAS", icon: Camera },
              { name: "PUBLICIDAD", icon: Sparkles },
            ].map((servicio) => {
              const Icon = servicio.icon
              return (
                <div
                  key={servicio.name}
                  className="group relative glass rounded-xl p-6 text-center transition-all duration-500 hover:scale-105 hover:glass-light"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
                  <div className="relative space-y-3">
                    <div className="flex justify-center">
                      <div className="w-12 h-12 rounded-lg glass-light flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <span className="block text-sm font-bold tracking-wide text-white">{servicio.name}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section>
          <div className="mb-12 sm:mb-16 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <SoundWave bars={5} className="h-6 sm:h-8" color="primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight mb-4 bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent">
              Paquetes de Servicios
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed px-4">
              Selecciona el paquete que mejor se adapte a tus necesidades de producción
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {/* MKM 01 - Entry */}
            <div className="relative glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500 group">
              <div className="p-8 space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-bold text-primary tracking-widest">MKM 01</span>
                  <h3 className="text-3xl font-black text-white">Entry</h3>
                </div>
                <ul className="space-y-4 text-sm">
                  {["Grabación", "Mezcla Básica", "Visualizer"].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* MKM 02 - Presencia */}
            <div className="relative glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500 group">
              <div className="p-8 space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-bold text-primary tracking-widest">MKM 02</span>
                  <h3 className="text-3xl font-black text-white">Presencia</h3>
                </div>
                <ul className="space-y-4 text-sm">
                  {["Grabación + Mix/Master", "Fotos", "1 Reel"].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* MKM 03 - Imagen (DESTACADO) */}
            <div className="relative glass-light rounded-2xl overflow-hidden scale-105 shadow-2xl shadow-secondary/30 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-primary/20" />
              <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-secondary via-primary to-secondary py-2 text-center">
                <span className="text-xs font-black text-background tracking-widest flex items-center justify-center gap-2">
                  <Sparkles className="w-3 h-3" />
                  MÁS POPULAR
                  <Sparkles className="w-3 h-3" />
                </span>
              </div>
              <div className="relative p-8 pt-14 space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-bold text-secondary tracking-widest">MKM 03</span>
                  <h3 className="text-3xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Imagen
                  </h3>
                </div>
                <ul className="space-y-4 text-sm">
                  {["Producción Completa", "Fotos", "Cover"].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-secondary" />
                      <span className="text-white font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-primary to-secondary" />
            </div>

            {/* MKM 04 - Movimiento */}
            <div className="relative glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500 group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/5 to-secondary/5" />
              <div className="relative p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl glass-light flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Video className="w-7 h-7 text-primary" />
                    </div>
                    <div className="text-5xl font-black text-primary/20">04</div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Movimiento</h3>
                </div>
                <ul className="space-y-4 text-sm">
                  {["Producción", "Video/Visualizer Pro", "Imagen", "Visualizer", "Reels"].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-secondary" />
                      <span className="text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* MKM 05 - Full */}
            <div className="relative glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500 group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/5 to-secondary/5" />
              <div className="relative p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl glass-light flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Music className="w-7 h-7 text-primary" />
                    </div>
                    <div className="text-5xl font-black text-primary/20">05</div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Full</h3>
                </div>
                <ul className="space-y-4 text-sm">
                  {["Música", "Video Oficial", "Imagen Completa", "Contenido", "Publicidad", "Lanzamiento Pro"].map(
                    (item) => (
                      <li key={item} className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-secondary" />
                        <span className="text-white">{item}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-12 sm:pb-16 md:pb-20">
          <div className="mb-12 sm:mb-16">
            <div className="flex items-center gap-3 mb-4">
              <SoundWave bars={3} className="h-6 sm:h-8" color="secondary" />
              <span className="text-xs font-bold text-secondary tracking-widest">POLÍTICAS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight mb-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              Reglas de Uso
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Making Money Studios - Normas de convivencia y uso del estudio
            </p>
          </div>

          <div className="grid gap-6 sm:gap-6 md:grid-cols-2">
            {[
              {
                num: "01",
                title: "Respeto a los Horarios Reservados",
                text: "El usuario debe llegar puntualmente y abandonar el estudio al finalizar su tiempo contratado. Cualquier retraso o extensión no autorizada generará cargos adicionales o cancelación del servicio.",
              },
              {
                num: "02",
                title: "Conducta Profesional en Todo Momento",
                text: "El usuario debe mantener un trato respetuoso con el personal del estudio y con otros usuarios. No se permiten actitudes agresivas, lenguaje ofensivo, acoso o comportamientos que afecten la convivencia.",
              },
              {
                num: "03",
                title: "Cuidado de los Equipos",
                text: "Todos los equipos y recursos del estudio deben ser utilizados de forma responsable. El mal uso, descuido o daño intencional será responsabilidad directa del usuario y podrá implicar pagos por reparación o reemplazo.",
              },
              {
                num: "04",
                title: "Prohibición Absoluta de Consumo de Sustancias Ilícitas",
                text: "No se permite el consumo, posesión o distribución de drogas ilegales dentro del estudio ni en sus alrededores. El incumplimiento implica expulsión inmediata y reporte a las autoridades si corresponde.",
              },
              {
                num: "05",
                title: "Prohibición de Actividades Ilegales",
                text: "Queda prohibido grabar, reproducir o distribuir contenido que fomente actividades criminales, amenazas, difamación, incitación a la violencia, explotación sexual o vulneración de derechos de terceros. El estudio se reserva el derecho de suspender la sesión inmediatamente.",
              },
              {
                num: "06",
                title: "Responsabilidad sobre el Contenido Grabado",
                text: "El usuario es completamente responsable del material que graba, incluyendo derechos de autor, licencias de uso, autorizaciones de terceros y cualquier infracción legal derivada del contenido.",
              },
              {
                num: "07",
                title: "Respeto a las Áreas Comunes",
                text: "Las zonas compartidas deben mantenerse ordenadas y limpias. El usuario debe desechar la basura en los puntos designados y no dejar pertenencias al finalizar su sesión.",
              },
              {
                num: "08",
                title: "Prohibición de Fumar Dentro del Estudio",
                text: "No se permite fumar, vapear ni utilizar cigarrillos electrónicos dentro de las instalaciones. Solo se permite en áreas externas aprobadas.",
              },
              {
                num: "09",
                title: "Prohibición de Ingresar con Armas",
                text: "No se permite entrar al estudio con armas de fuego, armas blancas o cualquier objeto considerado peligroso, sin excepción.",
              },
              {
                num: "10",
                title: "Confidencialidad y Privacidad",
                text: "Todo usuario debe respetar la privacidad de otros artistas o equipos trabajando en el estudio. Está prohibido grabar, fotografiar o difundir material ajeno sin autorización expresa.",
              },
            ].map((regla) => (
              <div
                key={regla.num}
                className="glass rounded-xl p-6 space-y-3 hover:glass-light transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl glass-light flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <span className="text-lg font-black text-secondary">{regla.num}</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg leading-tight text-white">{regla.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{regla.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 glass-light rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm font-bold text-white tracking-wide">Material propiedad de MAKING MONEY STUDIO</p>
            <p className="text-sm text-muted-foreground">Prohibida su distribución o modificación</p>
            <div className="pt-4">
              <SoundWave bars={5} className="h-12 mx-auto" color="primary" />
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 mt-24">
          <div className="container-custom py-12">
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
              {/* Logo y nombre */}
              <div className="space-y-4">
                <div className="flex justify-center md:justify-start">
                  <div className="relative w-16 h-16">
                    <Image src="/logo.png" alt="Making Money Studios" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="font-bold text-xl text-white">Making Money Studios</h3>
              </div>

              {/* Contacto */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-wider text-primary">Contacto</h4>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3 justify-center md:justify-start group">
                    <Mail className="w-4 h-4 text-secondary group-hover:scale-110 transition-transform" />
                    <a href="mailto:makingmoneyco@gmail.com" className="hover:text-white transition-colors">
                      makingmoneyco@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3 justify-center md:justify-start group">
                    <Phone className="w-4 h-4 text-secondary group-hover:scale-110 transition-transform" />
                    <a href="tel:+18298302575" className="hover:text-white transition-colors">
                      +1 829-830-2575
                    </a>
                  </div>
                </div>
              </div>

              {/* Redes Sociales */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-wider text-primary">Redes Sociales</h4>
                <div className="flex gap-4 justify-center md:justify-start">
                  <a
                    href="https://instagram.com/makingmoneystudios"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl glass-light flex items-center justify-center hover:scale-110 transition-transform group"
                  >
                    <Instagram className="w-5 h-5 text-secondary group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 text-center">
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} Making Money Studios. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
