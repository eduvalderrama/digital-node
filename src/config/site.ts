export const site = {
  name: 'Digital Node',
  tagline: 'Web para negocios en Lima',
  location: 'Lima, Perú',
  email: 'hola@digitalnode.pe',
  whatsappNumber: '51987654321',
  whatsappMessage:
    'Hola Digital Node, me gustaría cotizar un sitio web para mi negocio en Lima.',
} as const

export function whatsappHref(message = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}
