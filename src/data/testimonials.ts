export type Testimonial = {
  quote: string
  name: string
  role: string
  initials: string
  rating: number
  accent: 'amber' | 'slate' | 'teal'
  projectSlug: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'En dos semanas teníamos la carta online y pedidos por WhatsApp. Se nota que entienden negocios locales.',
    name: 'Mariana R.',
    role: 'Dueña, Café Aurora',
    initials: 'MR',
    rating: 5,
    accent: 'amber',
    projectSlug: 'cafe-aurora',
  },
  {
    quote:
      'Antes nadie encontraba nuestro taller en Google. Ahora recibimos consultas todos los días desde la web.',
    name: 'Carlos T.',
    role: 'Gerente, Taller Sur Rápido',
    initials: 'CT',
    rating: 5,
    accent: 'slate',
    projectSlug: 'taller-sur-rapido',
  },
  {
    quote:
      'Proceso ordenado, entregas a tiempo y explicaciones claras. Ideal para un consultorio pequeño como el mío.',
    name: 'Dra. Patricia V.',
    role: 'Consultorio Velasco',
    initials: 'PV',
    rating: 5,
    accent: 'teal',
    projectSlug: 'consultorio-velasco',
  },
]

const accentClasses: Record<Testimonial['accent'], string> = {
  amber: 'bg-amber-500/20 text-amber-200 ring-amber-400/30',
  slate: 'bg-slate-500/20 text-slate-200 ring-slate-400/30',
  teal: 'bg-teal-500/20 text-teal-200 ring-teal-400/30',
}

export function testimonialAccentClass(accent: Testimonial['accent']) {
  return accentClasses[accent]
}

export function getTestimonialByProjectSlug(slug: string) {
  return testimonials.find((t) => t.projectSlug === slug)
}
