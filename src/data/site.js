// =====================================================================
//  Centro de configuración del sitio.
//  Edita aquí los datos del consultorio (teléfonos, redes, direcciones,
//  horarios, servicios) y se actualiza toda la página.
// =====================================================================

export const site = {
  brand: 'Dr. Ricardo Feliú',
  tagline: 'Odontología en Puente Alto',
  // Número en formato internacional sin "+", sin espacios — para el link de WhatsApp
  whatsappNumber: '56981829994', // <- reemplaza si cambia
  whatsappDisplay: '+56 9 8182 9994',
  instagram: 'https://www.instagram.com/', // <- pega aquí el perfil cuando lo tengas
  email: 'contacto@drfeliu.cl', // <- placeholder, reemplaza
}

export const doctor = {
  name: 'Dr. Ricardo Feliú',
  title: 'Cirujano Dentista · Universidad de Chile',
  yearsExperience: 30,
  bio: `Egresado de la Facultad de Odontología de la Universidad de Chile, el Dr. Ricardo Feliú cuenta con más de 30 años de experiencia ejerciendo la odontología clínica. Su enfoque combina tratamientos modernos con una atención humana, cercana y libre de juicios, pensada en la comodidad y la confianza del paciente.`,
  highlights: [
    'Más de 30 años de práctica clínica',
    'Formación en la Universidad de Chile',
    'Atención personalizada',
    'Enfoque preventivo y de mínima intervención',
  ],
}

export const services = [
  {
    icon: '🪥',
    title: 'Limpieza y Prevención',
    description: 'Profilaxis dental, destartraje, fluorización y sellantes para mantener tu sonrisa sana.',
  },
  {
    icon: '🦷',
    title: 'Operatoria Dental',
    description: 'Tratamiento de caries y restauraciones estéticas en resina del color del diente.',
  },
  {
    icon: '🩺',
    title: 'Endodoncia',
    description: 'Tratamiento de conducto para salvar piezas dentales con dolor o infección.',
  },
  {
    icon: '🪛',
    title: 'Extracciones',
    description: 'Procedimientos de exodoncia simples y complejas con técnicas modernas y mínimas molestias.',
  },
  {
    icon: '✨',
    title: 'Estética Dental',
    description: 'Blanqueamiento, carillas y restauraciones para mejorar la armonía de tu sonrisa.',
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Odontología Familiar',
    description: 'Atención integral para niños, adultos y adultos mayores en un mismo lugar.',
  },
]

export const locations = [
  {
    id: 'irarrazaval',
    name: 'Consulta Irarrázaval',
    address: 'Tocornal Irarrázaval 0132, Puente Alto',
    mapsUrl: 'https://maps.app.goo.gl/MLVAC2usK3K6e9go9',
    embedUrl: 'https://www.google.com/maps?q=Tocornal+Irarrazaval+0132,+Puente+Alto&output=embed',
    schedule: [
      { day: 'Lunes', hours: '08:30 – 19:00' },
      { day: 'Miércoles', hours: '08:30 – 19:00' },
      { day: 'Jueves', hours: '08:30 – 19:00' },
      { day: 'Viernes', hours: '08:30 – 19:00' },
    ],
  },
  {
    id: 'nonato-coo',
    name: 'Consulta Nonato Coo',
    address: 'Nonato Coo 2792, Puente Alto',
    mapsUrl: 'https://maps.app.goo.gl/v2iUjAcTqu3U5Z366',
    embedUrl: 'https://www.google.com/maps?q=Nonato+Coo+2792,+Puente+Alto&output=embed',
    schedule: [
      { day: 'Martes', hours: '10:00 – 19:00' },
      { day: 'Jueves', hours: '10:00 – 19:00' },
      { day: 'Sábado', hours: '10:00 – 15:00' },
    ],
  },
]

// Mapa día → ubicación, usado para validar el formulario de agendamiento.
// 0 = Domingo … 6 = Sábado
export const availabilityByDay = {
  1: ['irarrazaval'],            // Lunes
  2: ['nonato-coo'],             // Martes
  3: ['irarrazaval'],            // Miércoles
  4: ['irarrazaval', 'nonato-coo'], // Jueves
  5: ['irarrazaval'],            // Viernes
  6: ['nonato-coo'],             // Sábado
  0: [],                         // Domingo
}
