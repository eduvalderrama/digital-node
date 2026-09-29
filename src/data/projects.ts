export type Project = {
  slug: string
  title: string
  client: string
  district: string
  summary: string
  services: string[]
  result: string
  color: string
  image: string
  imageAlt: string
  imageCredit: string
}

export const projects: Project[] = [
  {
    slug: 'cafe-aurora',
    title: 'Café Aurora',
    client: 'Cafetería de especialidad',
    district: 'Miraflores',
    summary:
      'Landing con carta destacada, horarios y botón directo a pedidos por WhatsApp.',
    services: ['Landing', 'Menú digital', 'SEO local básico'],
    result:
      'Tras publicar la landing, el local empezó a recibir más mensajes de delivery y reservas de fin de semana sin depender solo de Instagram. La carta quedó ordenada por categorías y precios visibles en celular, lo que redujo las preguntas repetidas por chat. En el primer mes midieron un aumento claro de consultas por WhatsApp frente al mes anterior, sobre todo en horario nocturno cuando el local ya estaba cerrado pero la web seguía captando pedidos para el día siguiente.',
    color: 'from-amber-900/80 to-brand-950',
    image:
      'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop',
    imageAlt: 'Taza de café sobre mesa de madera en cafetería',
    imageCredit: 'Pexels',
  },
  {
    slug: 'taller-sur-rapido',
    title: 'Taller Sur Rápido',
    client: 'Taller mecánico',
    district: 'Surco',
    summary:
      'Sitio con servicios, ubicación en mapa y formulario de cotización vía WhatsApp.',
    services: ['Sitio multipágina', 'Google Maps', 'Mantenimiento mensual'],
    result:
      'Antes dependían casi por completo del boca a boca; ahora aparecen en búsquedas locales cuando alguien busca taller cerca de Surco. El equipo deja de repetir la lista de servicios por teléfono: la web explica mantenimiento, frenos, diagnóstico y horarios. Las cotizaciones llegan por WhatsApp con el modelo del auto ya escrito, lo que acorta cada conversación. Reportaron más llamadas desde Google Maps y menos tiempos muertos explicando lo básico a clientes nuevos.',
    color: 'from-slate-700/80 to-brand-950',
    image:
      'https://images.pexels.com/photos/4489709/pexels-photo-4489709.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop',
    imageAlt: 'Mecánico revisando el motor de un automóvil',
    imageCredit: 'Pexels',
  },
  {
    slug: 'consultorio-velasco',
    title: 'Consultorio Velasco',
    client: 'Consultorio médico',
    district: 'San Isidro',
    summary:
      'Web sobria con especialidades, horarios de atención y política de citas.',
    services: ['Sitio institucional', 'Accesibilidad', 'Hosting y respaldos'],
    result:
      'El consultorio necesitaba transmitir confianza y claridad sin verse frío. La web unifica especialidades, seguros aceptados y cómo prepararse antes de una cita, lo que bajó las llamadas solo para preguntar horarios. La recepción recibe pacientes que ya leyeron las indicaciones y llegan con documentos listos. El tono visual sobrio y legible en móvil encaja con el perfil del consultorio en San Isidro y refuerza la imagen profesional del equipo médico.',
    color: 'from-teal-900/80 to-brand-950',
    image:
      'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop',
    imageAlt: 'Edificio moderno de centro médico',
    imageCredit: 'Pexels',
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
