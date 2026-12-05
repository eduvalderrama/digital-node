export type ProcessStep = {
  step: string
  title: string
  description: string
  duration: string
  icon: 'chat' | 'clipboard' | 'design' | 'rocket'
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Conversación inicial',
    description:
      'En una conversación inicial: entendemos tu negocio, objetivos y plazos. Sin tecnicismos innecesarios.',
    duration: '1–2 días',
    icon: 'chat',
  },
  {
    step: '02',
    title: 'Propuesta y contenido',
    description:
      'Te enviamos alcance, precio y cronograma. Recopilamos textos, fotos y logo (o te ayudamos a ordenarlos).',
    duration: '2–5 días',
    icon: 'clipboard',
  },
  {
    step: '03',
    title: 'Diseño y desarrollo',
    description:
      'Armamos la web en etapas con revisiones cortas. Priorizamos celular y velocidad de carga.',
    duration: '1–3 semanas',
    icon: 'design',
  },
  {
    step: '04',
    title: 'Publicación y soporte',
    description:
      'Lanzamos el sitio, conectamos dominio si lo tienes y te explicamos cómo pedir cambios o mantenimiento.',
    duration: '1–2 días',
    icon: 'rocket',
  },
]

export const processHighlights = [
  { value: '2–4', label: 'semanas promedio de entrega' },
  { value: '100%', label: 'comunicación en español' },
  { value: '3', label: 'rondas de revisión incluidas' },
] as const
