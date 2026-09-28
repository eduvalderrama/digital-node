const WHATSAPP_NUMBER = '51987654321'
const WHATSAPP_MESSAGE =
  'Hola Digital Node, me gustaría cotizar un sitio web para mi negocio en Lima.'
const EMAIL = 'hola@digitalnode.pe'

const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

const services = [
  {
    title: 'Landings de conversión',
    description:
      'Páginas claras y rápidas, pensadas para que tus clientes te escriban o llamen desde el celular.',
  },
  {
    title: 'Sitios web para pymes',
    description:
      'Web con servicios, horarios, ubicación y contacto. Ideal para cafeterías, talleres y consultorios.',
  },
  {
    title: 'Mantenimiento web',
    description:
      'Actualizaciones, respaldos y soporte mensual para que tu sitio siga funcionando sin estrés.',
  },
]

function App() {
  return (
    <div className="min-h-screen bg-brand-950 font-sans text-slate-100 antialiased">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-brand-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="#" className="shrink-0">
            <img src="/logo.svg" alt="Digital Node" className="h-9 w-auto" />
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-brand-100 sm:flex">
            <a href="#servicios" className="transition hover:text-white">
              Servicios
            </a>
            <a href="#nosotros" className="transition hover:text-white">
              Nosotros
            </a>
            <a href="#contacto" className="transition hover:text-white">
              Contacto
            </a>
          </nav>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-400"
          >
            Contactar
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-6 pb-20 pt-16 sm:pt-24">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-brand-600)_0%,_transparent_55%)] opacity-30"
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="text-center lg:text-left">
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-400">
                Lima, Perú
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Tu negocio,{' '}
                <span className="text-brand-400">profesional en internet</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100/90 lg:mx-0 mx-auto">
                En <strong className="font-semibold text-white">Digital Node</strong>{' '}
                diseñamos landings y sitios web para pymes limeñas. Rápido, claro y
                listo para recibir clientes.
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start justify-center">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-400 sm:w-auto"
                >
                  Escríbenos por WhatsApp
                </a>
                <a
                  href="#servicios"
                  className="inline-flex w-full items-center justify-center rounded-full border border-brand-400/40 px-8 py-3.5 text-base font-semibold text-brand-100 transition hover:border-brand-400 hover:text-white sm:w-auto"
                >
                  Ver servicios
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="absolute -inset-4 rounded-3xl bg-brand-500/20 blur-2xl" aria-hidden />
              <img
                src="/hero.svg"
                alt="Ilustración de un sitio web para negocios en Lima"
                className="relative w-full rounded-2xl border border-white/10 shadow-2xl"
              />
            </div>
          </div>
        </section>

        <section id="servicios" className="border-t border-white/10 bg-brand-900/40 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Qué ofrecemos
              </h2>
              <p className="mt-4 text-lg text-brand-100/85">
                Soluciones web prácticas para negocios que quieren verse bien y
                vender más, sin procesos complicados.
              </p>
            </div>
            <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <li
                  key={service.title}
                  className="rounded-2xl border border-white/10 bg-brand-950/60 p-8 transition hover:border-brand-500/40"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/30 text-lg font-bold text-brand-400">
                    {service.title.charAt(0)}
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-brand-100/80">
                    {service.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="nosotros" className="px-6 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Quiénes somos
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-brand-100/90">
                <strong className="text-white">Digital Node</strong> es un equipo
                boutique en Lima. Trabajamos con negocios locales — tiendas,
                servicios profesionales y emprendimientos — que necesitan una
                presencia online seria sin presupuestos de agencia grande.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-brand-100/90">
                Te acompañamos desde la primera landing hasta el mantenimiento
                mensual, con comunicación directa y plazos realistas.
              </p>
            </div>
            <ul className="space-y-4 rounded-2xl border border-white/10 bg-brand-900/50 p-8">
              {[
                'Entrega en pocas semanas, según el alcance',
                'Diseño adaptable a celular y computadora',
                'Soporte en español, horario Lima (PET)',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-brand-100">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-400"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="contacto"
          className="border-t border-white/10 bg-gradient-to-b from-brand-900/60 to-brand-950 px-6 py-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Hablemos de tu proyecto
            </h2>
            <p className="mt-4 text-lg text-brand-100/90">
              Cuéntanos qué tipo de negocio tienes y te respondemos con una
              propuesta clara. Sin compromiso.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-4 text-base font-semibold text-white transition hover:bg-emerald-400 sm:w-auto"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-white transition hover:border-brand-400 sm:w-auto"
              >
                {EMAIL}
              </a>
            </div>
            <p className="mt-8 text-sm text-brand-100/60">
              Miraflores, Lima · Atención remota en toda la ciudad
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-brand-100/50">
        © {new Date().getFullYear()} Digital Node. Todos los derechos reservados.
      </footer>
    </div>
  )
}

export default App
