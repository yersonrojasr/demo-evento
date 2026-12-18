export const WHATSAPP_URL =
  'https://wa.me/50600000000?text=Hola%2C%20quiero%20apartar%20cupo%20para%20el%20Taller%20de%20Fotograf%C3%ADa%20M%C3%B3vil'

export const eventInfo = {
  name: 'Taller Fotografía Móvil',
  title: 'Taller Express: Fotografía y Edición con Celular para Emprendedores',
  category: 'Taller presencial • Cupos limitados',
  date: 'Sábado 24 de enero',
  time: '9:00 a.m. – 12:30 m.d.',
  deadline: 'Inscripciones abiertas hasta el 20 de enero',
  location: 'Modalidad presencial • Centro Comercial del Este, Sala 2',
  address: 'Av. Principal 123, Sala 2 (dirección de ejemplo)',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Centro+Comercial+del+Este',
  capacity: 15,
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
  ],
} as const

export const agendaItems = [
  {
    time: '9:00 – 9:30',
    title: 'Bienvenida y qué hace buena una foto',
    description: 'Presentación del taller y repaso rápido de los errores más comunes al fotografiar productos.',
  },
  {
    time: '9:30 – 10:30',
    title: 'Composición y luz natural',
    description: 'Encuadre, regla de tercios y cómo aprovechar la luz de una ventana sin flash.',
  },
  {
    time: '10:30 – 11:15',
    title: 'Edición rápida con apps gratuitas',
    description: 'Recorte, color, brillo y textos en minutos, usando herramientas que ya están en tu teléfono.',
  },
  {
    time: '11:15 – 11:30',
    title: 'Pausa',
    description: 'Un espacio para conversar, probar tu celular con otros participantes y resolver dudas.',
  },
  {
    time: '11:30 – 12:20',
    title: 'Práctica guiada con tu proyecto',
    description: 'Fotografías y editas los productos de tu negocio con retroalimentación personalizada.',
  },
  {
    time: '12:20 – 12:30',
    title: 'Cierre y guía resumen',
    description: 'Entrega del material de apoyo descargable y próximos pasos para publicar tus fotos.',
  },
] as const

export const faqItems = [
  {
    question: '¿Cuántos cupos hay?',
    answer: 'El taller tiene un máximo de 15 personas para garantizar práctica personalizada. Este dato es de ejemplo.',
  },
  {
    question: '¿Qué debo llevar?',
    answer: 'Solo tu teléfono cargado y ganas de practicar. No necesitas equipo profesional ni experiencia previa.',
  },
  {
    question: '¿Cómo confirmo mi espacio?',
    answer:
      'Escríbenos por WhatsApp con el botón Apartar cupo. Te confirmamos disponibilidad y los pasos para reservar tu lugar.',
  },
  {
    question: '¿Se paga aquí en la web?',
    answer:
      'No. Esta página es informativa: no vende entradas, no tiene carrito y no procesa pagos. Todo se coordina por WhatsApp.',
  },
] as const
