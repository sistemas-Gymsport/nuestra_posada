const schedule = {
  reception: '4:00 p. m.',
  foodStart: '4:30 p. m.',
  foodEnd: '7:30 p. m.',
  foodDuration: '3 horas',
};

const date = {
  iso: '2026-12-11T16:00:00-06:00',
  timeZone: 'America/Mexico_City',
  timeZoneLabel: 'hora de Querétaro, México',
  weekday: 'Viernes',
  day: '11',
  month: 'Diciembre',
  year: '2026',
  longLabel: 'Viernes 11 de diciembre de 2026',
  startTime: '4:00 p. m.',
};

export const eventConfig = {
  eventName: 'Posada Navideña 2026',
  eventTitle: { main: 'Posada', secondary: 'Navideña', year: '2026' },
  complementaryName: '18.º Aniversario de GYMSPORT y 10.º de GEO GYM',
  concept: '18 años creciendo juntos. Una Navidad para celebrar lo que somos',

  companies: {
    primary: {
      name: 'GYMSPORT',
      logo: '/logos/gymsport.webp',
      width: 432,
      height: 217,
      alt: 'Logotipo oficial de GYMSPORT',
    },
    partner: {
      name: 'GEO GYM',
      logo: '/logos/geogym.webp',
      width: 800,
      height: 712,
      alt: 'Logotipo oficial de GEO GYM',
    },
  },

  anniversary: {
    number: 18,
    ordinal: '18.º',
    company: 'GYMSPORT',
  },

  partnerAnniversary: {
    number: 10,
    ordinal: '10.º',
    company: 'GEO GYM',
  },

  date,
  schedule,

  music: {
    enabled: true,
    src: '/audio/cancion_mp3.mp3',
    volume: 0.7,
  },

  location: {
    venueName: 'Salón De Fiestas Mairé',
    address: 'Cuicatecos 142, Cerrito Colorado, 76116 Santiago de Querétaro, Qro.',
    mapsUrl: 'https://www.google.com/maps?ftid=0x85d350f410c4924d:0x81e9ca77145be5e0',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9602.235460456795!2d-100.45826430969439!3d20.639227474432325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d350f410c4924d%3A0x81e9ca77145be5e0!2sSal%C3%B3n%20De%20Fiestas%20Mair%C3%A9!5e0!3m2!1ses-419!2smx!4v1796422234349!5m2!1ses-419!2smx',
  },

  texts: {
    envelope: {
      title: 'Tenemos una celebración especial para ti',
      subtitle: 'Una noche para compartir, agradecer y celebrar juntos',
      button: 'Abrir mi invitación',
      skip: 'Omitir animación',
      cardKicker: 'Estás invitado a',
    },
    hero: {
      companies: 'GYMSPORT & GEO GYM',
      intro: 'Tenemos el honor de invitarte a nuestra',
      anniversaryIntro: 'Y a celebrar juntos el',
      anniversaryLabel: 'Aniversario de',
      scrollCue: 'Desliza para descubrir más',
    },
    anniversary: {
      title: 'Años de esfuerzo, pasión y crecimiento',
      body: 'Cada logro, cada desafío y cada paso que hemos dado ha sido posible gracias a las personas que forman parte de nuestra historia. Hoy celebramos 18 años de GYMSPORT y 10 años de GEO GYM, y agradecemos a quienes hacen de este equipo una gran familia.',
      tagline: 'Creciendo juntos',
    },
    invitation: {
      title: '¡Estás cordialmente invitado!',
      paragraphs: [
        'En esta época tan especial queremos reunirnos para celebrar los logros alcanzados, agradecer el esfuerzo de cada integrante de nuestro equipo y compartir momentos que nos recuerden lo importante que es crecer juntos.',
        'GYMSPORT y GEO GYM tienen el gusto de invitarte a nuestra Posada Navideña 2026 y a la celebración del 18.º aniversario de GYMSPORT y del 10.º aniversario de GEO GYM.',
        'Será una ocasión para disfrutar, convivir y crear nuevos recuerdos.',
      ],
    },
    countdown: {
      title: 'Cada vez falta menos',
      finished: '¡Llegó el gran día de nuestra celebración!',
    },
    meeting: {
      title: 'Nuestro punto de encuentro',
      locationTitle: 'Lugar de la celebración',
      pending: 'Próximamente te compartiremos la ubicación de nuestra celebración',
      mapsButton: 'Ver ubicación',
    },
    itinerary: {
      title: 'Una tarde para celebrar juntos',
    },
    raffle: {
      title: '¡Las sorpresas también están invitadas!',
      body: 'Prepárate para disfrutar de nuestro sorteo de sorpresas y vivir momentos llenos de emoción, alegría y diversión.',
      highlight: '¡No te lo puedes perder!',
      hint: 'Toca un regalo para celebrar',
    },
    spirit: {
      quote: 'La Navidad nos recuerda que los mejores regalos no siempre están debajo del árbol, sino en las personas con quienes compartimos el camino.',
      thanks: 'Gracias por formar parte de nuestra historia',
    },
    closing: {
      title: '¡Te esperamos!',
      paragraphs: [
        'Porque los mejores momentos se celebran juntos, queremos compartir contigo la alegría de esta Navidad y el orgullo de cumplir 18 años de GYMSPORT y 10 años de GEO GYM.',
        'Tu presencia hará que esta celebración sea aún más especial.',
      ],
      emphasis: '¡No faltes!',
      signatureIntro: 'Con mucho cariño y gratitud,',
      signatureLead: 'La familia',
      signatureName: 'GYMSPORT & GEO GYM',
      farewell: '¡Felices fiestas!',
      backButton: 'Volver a ver la invitación',
    },
  },

  itinerary: [
    {
      id: 'recepcion',
      when: schedule.reception,
      title: 'Recepción',
      text: 'Te esperamos para darte la bienvenida y comenzar juntos esta celebración tan especial.',
      icon: 'welcome',
    },
    {
      id: 'comida',
      when: schedule.foodStart,
      title: 'Inicio del servicio de comida',
      text: 'Compartiremos una deliciosa comida y momentos de convivencia con nuestro equipo.',
      icon: 'dinner',
      note: `El servicio de comida estará disponible de ${schedule.foodStart} a ${schedule.foodEnd} ¡Te recomendamos llegar puntual para disfrutarlo al máximo!`,
    },
    {
      id: 'sorteo',
      when: 'Durante la celebración',
      title: 'Sorteo de sorpresas',
      text: 'La emoción estará presente con nuestro sorteo de sorpresas. ¡No te lo puedes perder!',
      icon: 'gift',
    },
    {
      id: 'mas',
      when: '',
      title: 'Y mucho más...',
      text: 'Disfrutaremos de momentos especiales, convivencia y muchas razones para celebrar juntos.',
      icon: 'sparkles',
    },
  ],


  animations: {
    envelope: {
      sealGlowMs: 450,
      flapOpenMs: 650,
      cardRiseMs: 900,
      exitMs: 650,
    },
    ambient: {
      snowflakes: 34,
      goldParticles: 26,
      lowPowerFactor: 0.5,
      maxPixelRatio: 1.5,
    },
    confettiPieces: 30,
    parallax: true,
  },
};

export default eventConfig;
