import { SlideContent } from './types';

export const presentationSlides: SlideContent[] = [
  {
    id: 'slide-1-title',
    type: 'title',
    title: 'PRESENTACIÓN ESTRATÉGICA: EL POINT DE CHACHI',
    data: {
      agency: 'Manguito Labs',
      client: 'El Point de Chachi',
      period: 'Junio 2026',
      formats: '8 Reels (15-30s) + 2 Flyers Estáticos',
    },
  },
  {
    id: 'slide-2-vision',
    type: 'vision',
    title: 'La Visión y El Reto',
    data: {
      description: 'El Point de Chachi no es solo una cevichería, es una experiencia gastronómica. Con un ticket promedio (30 a 90 soles) que refleja la más alta calidad en Talara, nuestra comunicación digital debe proyectar excelencia, modernidad y exclusividad.',
      solutions: [
        {
          title: 'Elevación Visual',
          description: 'Producción de videoclips (Reels) dinámicos con excelente iluminación, tomas de apoyo (B-roll) y edición profesional que justifiquen el valor premium de la carta.',
        },
        {
          title: 'Digitalización del Servicio',
          description: 'Promoción activa de la nueva Carta Smart, educando al cliente para agilizar la atención en salón y potenciar el delivery vía WhatsApp.',
        },
        {
          title: 'Anticipación Estratégica',
          description: 'Una campaña fuerte, emotiva y estructurada para asegurar llenos totales por el Día del Padre.',
        },
      ],
    },
  },
  {
    id: 'slide-3-pillars',
    type: 'pillars',
    title: 'Pilares de Contenido',
    data: {
      pillars: [
        {
          title: 'Estatus y Calidad (30%)',
          description: 'Mostrar la frescura de los insumos marinos y la preparación impecable de los platos estrella mediante acercamientos visuales.',
          icon: 'trophy',
        },
        {
          title: 'Tecnología y Comodidad (20%)',
          description: 'Enseñar mediante videos lo fácil que es usar la Carta Digital (cero esperas en salón, pedidos rápidos desde casa).',
          icon: 'smartphone',
        },
        {
          title: 'Celebración y Temporalidad (30%)',
          description: 'Campaña "Día del Padre" (domingo 21 de junio) con llamados a la acción claros para reservar.',
          icon: 'party-popper',
        },
        {
          title: 'Accesibilidad y Experiencia (20%)',
          description: 'Mostrar visualmente cómo llegar al local y el buen ambiente que se vive adentro.',
          icon: 'map-pin',
        },
      ],
    },
  },
  {
    id: 'slide-4-calendar',
    type: 'calendar',
    title: 'Calendario de Contenidos - Junio 2026',
    data: {
      weeks: [
        {
          week: 'Semana 1',
          date: 'Lun 01 - Dom 07',
          format: 'Reel 1 + Reel 2',
          theme: 'Cómo llegar al local / Lanzamiento Carta Digital Salón',
        },
        {
          week: 'Semana 2',
          date: 'Lun 08 - Dom 14',
          format: 'Reel 3 + Flyer 1',
          theme: 'Anticipación Día del Padre / Plato Premium (Flyer)',
        },
        {
          week: 'Semana 3',
          date: 'Lun 15 - Dom 21',
          format: 'Reel 4 + Reel 5',
          theme: 'Carta Digital WhatsApp / Cuenta regresiva Día del Padre',
        },
        {
          week: 'Semana 4',
          date: 'Lun 22 - Dom 30',
          format: 'Reel 6 + Flyer 2',
          theme: 'Post-celebración (Ambiente) / Menú de Fin de mes (Flyer)',
        },
      ],
    },
  },
  {
    id: 'slide-5-reels-w1',
    type: 'reels',
    title: 'Desglose de Reels - Semana 1',
    data: {
      reels: [
        {
          title: 'Reel 1: ¿Cómo llegar al mejor Point?',
          date: '01/06',
          visual: 'Video dinámico estilo cámara en primera persona, acelerado, desde una avenida céntrica de Talara hasta la puerta del local. Cortes rápidos al ritmo de música en tendencia.',
          text: '"Tu nuevo point cevichero favorito en Talara está aquí 📍👇"',
          script: '"Si aún no conoces el point marino más exclusivo de Talara, acompáñame. Estamos ubicados en [Dirección]. Un ambiente diseñado para ti, con los ingredientes más frescos del mar directos a tu mesa. Etiqueta con quién vienes este fin de semana. ¡Te esperamos en El Point de Chachi!"',
        },
        {
          title: 'Reel 2: El Futuro en tu Mesa - Carta Digital Salón',
          date: '04/06',
          visual: 'Toma de un cliente sentándose y escaneando el QR en la mesa. Transición fluida a la pantalla del celular navegando por la Carta Digital, mostrando fotos atractivas de los platos.',
          script: '"La experiencia premium empieza desde que te sientas. Olvídate de esperar la carta. Ahora, solo escaneas el código QR de tu mesa, exploras nuestros platos con fotos reales, y eliges al instante. Rápido, moderno y sin contacto. Ven y vive la experiencia."',
        }
      ]
    }
  },
  {
    id: 'slide-6-reels-w2',
    type: 'reels',
    title: 'Desglose de Reels - Semana 2',
    data: {
      reels: [
        {
          title: 'Reel 3: Campaña Día del Padre - Anticipación',
          date: '09/06',
          visual: 'Tomas en cámara lenta sirviendo un ceviche jugoso, bañando el pescado con leche de tigre, o una imponente ronda marina.',
          script: '"Papá se merece mucho más que un regalo de siempre; se merece una experiencia inolvidable. Este tercer domingo de junio, celébralo en El Point de Chachi con la mejor gastronomía marina. Tenemos platos espectaculares listos para sorprenderlo. Las reservas ya están abiertas en el link de nuestro perfil."',
        },
        {
          title: 'Reel 4: El Protagonista - Calidad Premium',
          date: '12/06',
          visual: 'Primerísimos planos de la preparación del plato estrella. Enfoque en el brillo del pescado fresco, los cortes del chef y un emplatado de lujo.',
          script: '"¿Alguna vez has probado la verdadera perfección marina? Este es nuestro [Nombre del Plato]. Preparado solo con la pesca del día más selecta y una fusión de sabores única. Calidad, frescura y exclusividad en cada bocado. Date el gusto que mereces."',
        }
      ]
    }
  },
  {
    id: 'slide-7-reels-w3',
    type: 'reels',
    title: 'Desglose de Reels - Semana 3',
    data: {
      reels: [
        {
          title: 'Reel 5: Delivery Inteligente por WhatsApp',
          date: '17/06',
          visual: 'Grabación de un cliente usándolo en casa. Se ve cómo abren el link de WhatsApp, navegan por el menú, seleccionan los platos y envían el pedido. Termina con una toma de la comida lista en una mesa.',
          script: '"¿Se te antojó nuestro ceviche pero no quieres salir de casa? Ahora hacer tu pedido por WhatsApp es más fácil que nunca. Entra a nuestro link, navega por nuestra carta digital, arma tu pedido con un par de clics y nosotros te lo llevamos donde estés. Rápido y sin complicaciones."',
        },
        {
          title: 'Reel 6: ¡Último aviso para Papá! - Urgencia',
          date: '20/06',
          visual: 'Tomas rápidas del equipo de cocina trabajando impecable, mesas puestas, demostrando que el local está al 100% preparado.',
          script: '"¡Mañana es el gran día de papá! En El Point de Chachi ya tenemos todo impecable y los insumos del mar listos para agasajarlo como un rey. Nos quedan muy poquitas mesas disponibles. Si aún no has reservado, escríbenos ahora mismo a nuestro WhatsApp."',
        }
      ]
    }
  },
  {
    id: 'slide-8-reels-w4',
    type: 'reels',
    title: 'Desglose de Reels - Semana 4',
    data: {
      reels: [
        {
          title: 'Reel 7: Resumen del Éxito - Prueba Social',
          date: '23/06',
          visual: 'Recopilación dinámica de clientes reales disfrutando del fin de semana del Día del Padre. Brindis, risas, mesas llenas y platos vacíos.',
          script: '"¡Qué increíble fin de semana vivimos celebrando a papá! Gracias a todos los que eligieron El Point de Chachi para compartir momentos especiales. Ver sus sonrisas es nuestra mayor recompensa. Si te lo perdiste, recuerda que nuestra barra y salón están abiertos toda la semana."',
        },
        {
          title: 'Reel 8: El Sonido de la Frescura - ASMR',
          date: '26/06',
          visual: 'Tomas estéticas, sin música de fondo. Solo el sonido real (ASMR) de exprimir el limón, el cuchillo cortando el pescado fresco, el hielo cayendo en el vaso de un cóctel.',
          script: '"(Pausa de 3 segundos solo con sonido ambiente). En la cocina, los detalles lo son todo. En El Point de Chachi no hay secretos, solo insumos de primera calidad tratados con el respeto que merecen. Ven a cerrar el mes con nosotros, tu mesa ya está lista."',
        }
      ]
    }
  },
  {
    id: 'slide-9-flyers',
    type: 'flyers',
    title: 'Conceptos para Flyers Estáticos',
    data: {
      flyers: [
        {
          title: 'Flyer 1: Promo/Reserva Día del Padre',
          date: '10 de Junio',
          design: 'Fotografía profesional de una fuente familiar marina en el centro. Estilo oscuro, elegante y minimalista. Detalles tipográficos.',
          copy: '"El verdadero regalo se comparte en la mesa. Asegura tu reserva para este domingo 21."',
          elements: 'Logo, ícono de WhatsApp grande y código QR escaneable.',
        },
        {
          title: 'Flyer 2: Delivery con Carta Digital',
          date: '25 de Junio',
          design: 'Mockup de un smartphone mostrando la interfaz de la Carta Digital abierta. Fondo difuminado con ingredientes frescos.',
          copy: '"El mejor sabor de Talara, ahora a un clic de distancia. Pide rápido, fácil y sin esperas."',
          elements: 'Botón visual de "Ver Carta Aquí" y logo de WhatsApp.',
        }
      ]
    }
  },
  {
    id: 'slide-10-contact',
    type: 'contact',
    title: 'Cierre y Contacto',
    data: {
      message: 'Una estrategia respaldada por la experiencia de Manguito Labs.',
      submessage: 'Listos para ejecutar y llevar las redes de El Point de Chachi al siguiente nivel visual y comercial.',
      phone: '963 351 503',
      callToAction: '¿Te gustaría que ajustemos el tono de alguna de las locuciones para que suenen más formales o prefieres mantener este estilo dinámico y comercial?',
    }
  }
];
