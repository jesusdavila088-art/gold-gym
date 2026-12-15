/* =========================================================================
   GOLD GYM · data.js
   Fuente ÚNICA de contenido. Edita textos, promos, sedes, horarios, planes,
   campeones/eventos y secciones futuras aquí. main.js lo renderiza todo.
   -------------------------------------------------------------------------
   Convenciones:
   - "message": texto prellenado que se envía por WhatsApp (se codifica solo).
   - "active": true/false para mostrar u ocultar un elemento sin borrarlo.
   - "validUntil": "AAAA-MM-DD" (opcional). La promo se oculta sola al vencer.
   - "image": ruta relativa (ej. "img/campeones/juan.jpg"). Vacío = placeholder.
   - Campos marcados con  // EDITAR  son referenciales: confírmalos.
   ========================================================================= */

window.GYM_DATA = {
  /* ---------------------------------------------------------------- MARCA */
  brand: {
    name: "GOLD GYM",
    tagline: "Forja tu mejor versión",
    rif: "J40100762-7",
    postalCode: "5001",
    city: "San Cristóbal, Táchira" // EDITAR si aplica otra referencia
  },

  /* ------------------------------------------------------------- CONTACTO */
  contact: {
    whatsappNumber: "584146500647",
    whatsappUrl: "https://wa.me/584146500647",
    defaultMessage: "¡Hola GOLD GYM! 👋 Quiero información sobre planes, horarios y sedes.",
    instagramUrl: "https://www.instagram.com/gimnasiogold.sc/",
    instagramHandle: "@gimnasiogold.sc"
  },

  /* ----------------------------------------------------------- NAVEGACIÓN */
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Campeones", href: "#campeones" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Sedes", href: "#sedes" },
    { label: "Planes", href: "#planes" },
    { label: "Contacto", href: "#contacto" }
  ],

  /* ----------------------------------------------------------------- HERO */
  hero: {
    eyebrow: "Gimnasio · CrossFit · 2 sedes en la ciudad",
    title: ["TU MEJOR VERSIÓN.", "SE FORJA AQUÍ."], // la última línea va en dorado
    subtitle:
      "Fuerza, disciplina y guía práctica para cada tipo de cuerpo, desde el primer día.",
    ctaPrimary: {
      label: "Inscríbete por WhatsApp",
      message: "¡Hola GOLD GYM! Quiero inscribirme. ¿Qué necesito y cuáles son los planes?"
    },
    ctaSecondary: { label: "Ver planes", href: "#planes" },
    stats: [
      { value: "2", label: "Sedes" },
      { value: "10K+", label: "Comunidad" },
      { value: "CrossFit", label: "Niños y adultos" }
    ]
  },

  /* ----------------------------------------------------------- PROMOCIONES
     enabled:false oculta todo el bloque y la cinta. */
  promos: {
    enabled: true,
    title: "Promociones activas",
    ribbonPrefix: "PROMO",
    items: [
      {
        active: true,
        tag: "Inscripción",
        title: "Inscripción GRATIS",
        text: "Inscríbete y no pagas inscripción. Aplica en nuestras dos sedes: Barrio Sucre y Paramillo.",
        validUntil: "2026-12-31",
        message: "¡Hola! Quiero aprovechar la promo de inscripción gratis."
      },
      {
        active: true,
        tag: "Promo",
        title: "2 meses por $30",
        text: "Entrena dos meses por $30. Válido para nuevos ingresos y renovaciones en ambas sedes.",
        validUntil: "",
        message: "¡Hola! Quiero aprovechar la promo de 2 meses por $30."
      },
      {
        active: true,
        tag: "Acompañante",
        title: "Trae un acompañante gratis",
        text: "Una vez al mes puedes venir con un acompañante sin costo, en sala de musculación y CrossFit.",
        validUntil: "",
        message: "¡Hola! Quiero información de la promo del acompañante gratis."
      },
      {
        active: false, // ejemplo desactivado: cambia a true para mostrarlo
        tag: "Estudiantes",
        title: "Tarifa estudiantil",
        text: "Presenta tu carnet estudiantil vigente y obtén precio preferencial.",
        validUntil: "",
        message: "¡Hola! Soy estudiante, quiero la tarifa estudiantil."
      }
    ]
  },

  /* ------------------------------------------------ CAMPEONES Y EVENTOS
     type: "atleta" | "evento" */
  carousel: { autoplayMs: 6000 }, // 0 = sin autoplay

  champions: [
    {
      type: "atleta",
      name: "Karla Rodríguez",
      title: "3.er lugar",
      category: "FitGames 2025 · Valencia",
      date: "2025",
      description: "Orgullo GOLD GYM: preparación, disciplina y una comunidad que empuja hasta el podio.",
      image: "",
      link: "https://www.instagram.com/gimnasiogold.sc/"
    },
    {
      type: "atleta",
      name: "Atletas GOLD",
      title: "Gomeis Classic",
      category: "Fisicoculturismo",
      date: "Temporada 2025",
      description: "Nuestros atletas representan al gym en tarima con preparación completa en ambas sedes.",
      image: "",
      link: "https://www.instagram.com/gimnasiogold.sc/"
    },
    {
      type: "evento",
      name: "Reto 21 días",
      title: "Sé tu mejor versión",
      category: "Reto de transformación",
      date: "Inscripciones abiertas",
      description: "Plan de entrenamiento, valoración física y nutricional, y acceso a ambas sedes.",
      image: "",
      link: ""
    },
    {
      type: "evento",
      name: "The Murph Challenge",
      title: "Evento CrossFit",
      category: "CrossFit · Todas las edades",
      date: "Edición anual",
      description: "Comunidad, resistencia y trabajo en equipo en nuestra sede Barrio Sucre.",
      image: "",
      link: ""
    },
    {
      type: "evento",
      name: "CrossFit Kids",
      title: "Entrenamiento para niños",
      category: "Desde los 5 años",
      date: "Lunes · Miércoles · Jueves",
      description: "Clases en sede Barrio Sucre: turno de la mañana 8:30 a.m. y de la tarde 1:30 p.m.",
      image: "",
      link: ""
    }
  ],

  /* --------------------------------------------------------- QUIÉNES SOMOS */
  about: {
    eyebrow: "Quiénes somos",
    title: "Más que un gimnasio: una familia dorada",
    paragraphs: [
      "En GOLD GYM creemos que cada repetición cuenta. Somos un espacio pensado para quienes quieren ganar fuerza, mejorar su salud o subir a la tarima de fisicoculturismo.",
      "Con dos sedes —Barrio Sucre Parte Baja y Zona Industrial de Paramillo— te acompañamos con equipos de calidad, asesoría y un ambiente que motiva.",
      "Además de la sala de musculación, entrenamos CrossFit para adultos y niños, tenemos clases de salsa, asesoría nutricional y The Fit Point con desayunos, cafés y batidos."
    ],
    highlights: [
      "Sala de musculación y CrossFit",
      "CrossFit Kids desde los 5 años",
      "Clases de salsa y asesoría nutricional",
      "The Fit Point: desayunos y batidos",
      "Preparación para competencias",
      "Dos sedes para tu comodidad"
    ]
  },

  /* ---------------------------------------------------------------- SEDES */
  locations: [
    {
      id: "barrio-sucre",
      name: "Barrio Sucre Parte Baja",
      label: "Sede 1",
      address: "Barrio Sucre, parte baja · San Cristóbal", // EDITAR dirección exacta
      mapsQuery: "Barrio Sucre Parte Baja San Cristóbal Táchira",
      mapUrl: "https://maps.app.goo.gl/wsChxpxu9qYWKmJQ6",
      message: "¡Hola GOLD GYM! Quiero información de la sede Barrio Sucre Parte Baja."
    },
    {
      id: "paramillo",
      name: "Zona Industrial de Paramillo",
      label: "Sede 2",
      address: "Zona Industrial de Paramillo · San Cristóbal", // EDITAR dirección exacta
      mapsQuery: "Zona Industrial de Paramillo San Cristóbal Táchira",
      mapUrl: "https://maps.app.goo.gl/1xVzQqKr95LdmQLRA",
      message: "¡Hola GOLD GYM! Quiero información de la sede Zona Industrial de Paramillo."
    }
  ],

  /* ------------------------------------------------------------- HORARIOS */
  schedule: {
    note: "Horario especial en diciembre y enero. Confirma tu horario y las clases de CrossFit por WhatsApp.", // EDITAR
    rows: [
      { days: "Lunes a Viernes", hours: "5:00 a.m. – 10:00 p.m." }, // EDITAR
      { days: "Sábados", hours: "7:00 a.m. – 4:00 p.m." }, // EDITAR
      { days: "Domingos y feriados", hours: "8:00 a.m. – 12:00 m." } // EDITAR
    ]
  },

  /* --------------------------------------------------------------- PLANES
     price: número o null (muestra "Consultar"). */
  plans: {
    currency: "$",
    note: "Precios referenciales en USD, sujetos a cambio. Consulta promociones y planes grupales vigentes.", // EDITAR
    items: [
      {
        id: "diario",
        active: true,
        name: "Pase diario",
        price: 3,
        period: "por persona / día",
        featured: false,
        features: ["Acceso a una sede", "Uso de todas las áreas", "Ideal para probar"],
        cta: "Quiero este pase",
        message: "¡Hola! Quiero el pase diario."
      },
      {
        id: "grupal-3",
        active: true,
        name: "Pase grupal · 3 personas",
        price: 5,
        period: "por día (3 personas)",
        featured: false,
        features: ["Acceso para 3 personas", "Entrenamiento en equipo", "Ideal para amigos o familia"],
        cta: "Quiero este pase",
        message: "¡Hola! Quiero el pase grupal para 3 personas."
      },
      {
        id: "grupal-5",
        active: true,
        name: "Pase grupal · 5 personas",
        price: 7,
        period: "por día (5 personas)",
        featured: false,
        features: ["Acceso para 5 personas", "Entrenamiento en equipo", "La opción más económica por persona"],
        cta: "Quiero este pase",
        message: "¡Hola! Quiero el pase grupal para 5 personas."
      },
      {
        id: "mensual",
        active: true,
        name: "Mensual",
        price: null, // EDITAR: confirmar precio regular
        period: "al mes",
        featured: true,
        badge: "Más elegido",
        features: [
          "Acceso ilimitado",
          "Asesoría inicial",
          "Rutina básica personalizada",
          "Acceso a ambas sedes" // EDITAR si no aplica
        ],
        cta: "Quiero este plan",
        message: "¡Hola! Quiero inscribirme en el plan mensual."
      },
      {
        id: "trimestral",
        active: true,
        name: "Trimestral",
        price: null, // EDITAR: confirmar precio regular
        period: "3 meses",
        featured: false,
        features: ["Ahorro frente al mensual", "Acceso ilimitado", "Seguimiento de progreso"],
        cta: "Quiero este plan",
        message: "¡Hola! Quiero información del plan trimestral."
      }
    ]
  },

  /* ---------------------------------------------------- TIPOS DE CUERPO */
  bodyTypes: {
    eyebrow: "Conoce tu cuerpo",
    title: "Tipos de cuerpo",
    subtitle: "Cada cuerpo responde distinto al entrenamiento y la alimentación. Identifica tu tendencia y ajusta tu plan.",
    imageCaption: "Ectomorfo, mesomorfo y endomorfo: tres puntos de partida, un mismo objetivo.",
    note: "Guía general orientativa. Para un plan adaptado a tu caso, consulta con nuestro equipo por WhatsApp.",
    items: [
      {
        id: "ectomorfo",
        name: "Ectomorfo",
        tagline: "Metabolismo rápido, complexión delgada y más dificultad para ganar masa muscular.",
        training: [
          "Prioriza fuerza con ejercicios básicos y cargas progresivas.",
          "Series de 6 a 10 repeticiones con descansos de 90 a 120 segundos.",
          "Entrena 3 o 4 días por semana y evita el cardio excesivo.",
          "Registra tus cargas para asegurar que subes poco a poco."
        ],
        nutrition: [
          "Mantén un superávit calórico moderado y constante.",
          "Reparte la comida en 5 o 6 tomas al día.",
          "Incluye proteína y carbohidratos en cada comida.",
          "Suma grasas saludables y batidos si te cuesta comer lo suficiente."
        ]
      },
      {
        id: "mesomorfo",
        name: "Mesomorfo",
        tagline: "Estructura atlética y buena respuesta tanto a la fuerza como a la hipertrofia.",
        training: [
          "Combina fuerza e hipertrofia con 3 a 5 sesiones semanales.",
          "Trabaja los ejercicios básicos y añade variaciones para seguir progresando.",
          "Incluye cardio moderado para cuidar la condición cardiovascular.",
          "Cambia el estímulo cada 6 u 8 semanas."
        ],
        nutrition: [
          "Parte de tus calorías de mantenimiento y ajusta según el objetivo.",
          "Asegura proteína suficiente en todas las comidas.",
          "Coloca los carbohidratos alrededor del entrenamiento.",
          "Mantén comidas equilibradas y no descuides las verduras."
        ]
      },
      {
        id: "endomorfo",
        name: "Endomorfo",
        tagline: "Complexión más robusta y mayor tendencia a acumular grasa.",
        training: [
          "Combina fuerza con un déficit calórico moderado.",
          "Incluye circuitos o intervalos 2 o 3 veces por semana.",
          "Añade caminatas y actividad diaria para aumentar el gasto.",
          "Prioriza la constancia sobre entrenamientos extremos."
        ],
        nutrition: [
          "Mantén un déficit calórico moderado y sostenible.",
          "Aumenta la proteína y las verduras en cada comida.",
          "Controla porciones de carbohidratos refinados y ultraprocesados.",
          "Hidrátate bien y evita picoteos fuera de las comidas."
        ]
      }
    ]
  },

  /* ------------------------------------------------- TEXTOS DE SECCIONES */
  sections: {
    champions: {
      eyebrow: "Orgullo GOLD",
      title: "Campeones y eventos",
      subtitle: "Atletas que entrenan con nosotros y eventos que mueven a nuestra comunidad."
    },
    locations: { eyebrow: "Sedes", title: "Dos sedes, una misma energía" },
    schedule: { title: "Horarios" },
    contact: {
      eyebrow: "Contacto",
      title: "¿Listo para empezar?",
      text: "Escríbenos por WhatsApp o síguenos en Instagram para ver rutinas, eventos, promos y el día a día del gym."
    },
    plans: {
      eyebrow: "Planes y precios",
      title: "Elige tu plan",
      subtitle: "Pases diarios, grupales y mensualidades. Elige, escríbenos y empieza."
    }
  },

  /* ------------------------------------- SECCIONES RESERVADAS (próximas) */
  placeholders: {
    galeria: {
      eyebrow: "Galería",
      title: "Fotos y videos",
      description: "Muy pronto: instalaciones de Barrio Sucre y Paramillo, entrenamientos, eventos y competencias.",
      chips: ["Instalaciones", "Entrenamientos", "Eventos", "Competencias"]
    },
    maquinas: {
      eyebrow: "Guía de equipos",
      title: "Máquinas y cómo usarlas",
      description: "Aprende a usar cada máquina de sala y CrossFit de forma segura y efectiva.",
      chips: ["Tren superior", "Tren inferior", "Cardio", "Peso libre"]
    },
    rutinas: {
      eyebrow: "Entrena con plan",
      title: "Rutinas básicas por día",
      description: "Una guía semanal sencilla para sala de musculación y CrossFit, ideal para el Reto 21 días.",
      chips: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
    },
    batidos: {
      eyebrow: "Nutrición",
      title: "Batidos y desayunos",
      description: "Opciones de The Fit Point: batidos con y sin proteína, cafés y desayunos saludables.",
      chips: ["Pre-entreno", "Post-entreno", "The Fit Point", "Desayunos"]
    }
  }
};
