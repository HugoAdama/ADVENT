import type { LocalizedText, ProcessPhase } from '@domain/types';

export interface PillarCard {
  badge: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
}

export const MEANING_PILLARS: readonly PillarCard[] = [
  {
    badge: { es: 'Etimología', en: 'Etymology' },
    title: { es: 'Del latín «Adventus»', en: 'From the Latin “Adventus”' },
    body: {
      es: 'En la antigüedad clásica, «adventus» designaba la llegada solemne de un rey o autoridad a una ciudad. Los cristianos adoptaron el término para anunciar la llegada del Rey humilde: Dios mismo visitando a su pueblo.',
      en: 'In classical antiquity, “adventus” named the solemn arrival of a king or dignitary into a city. Early Christians adopted the word to proclaim the arrival of the humble King: God Himself visiting His people.',
    },
  },
  {
    badge: { es: 'Doble mirada', en: 'Twofold Horizon' },
    title: { es: 'Pasado, presente y futuro', en: 'Past, Present, and Future' },
    body: {
      es: 'El Adviento contempla tres venidas de Cristo: su nacimiento histórico en Belén (pasado), su venida cotidiana por la gracia y el prójimo (presente), y su retorno glorioso al final de la historia (futuro).',
      en: 'Advent contemplates three comings of Christ: His historical birth in Bethlehem (past), His daily coming in grace and neighbor (present), and His glorious return at the end of history (future).',
    },
  },
  {
    badge: { es: 'Inicio del año', en: 'New Liturgical Year' },
    title: { es: 'El pórtico del calendario cristiano', en: 'The Threshold of the Christian Year' },
    body: {
      es: 'El año litúrgico no empieza el 1 de enero, sino el Primer Domingo de Adviento. Así la Iglesia recuerda que el tiempo cristiano comienza siempre con una promesa y una actitud de escucha.',
      en: 'The liturgical year does not begin on January 1, but on the First Sunday of Advent—reminding believers that Christian time always begins with a promise and an attitude of listening.',
    },
  },
] as const;

export const WHY_ADVENT_ITEMS: readonly PillarCard[] = [
  {
    badge: { es: 'Raíces históricas', en: 'Historical Roots' },
    title: { es: 'Nacido entre los siglos IV y VI', en: 'Born Between the 4th and 6th Centuries' },
    body: {
      es: 'Comenzó en las Galias y en Hispania como un tiempo de preparación espiritual para los bautismos de Epifanía y para la fiesta de Navidad. En el siglo VI, Roma fijó su estructura de cuatro domingos que ha llegado hasta hoy.',
      en: 'It began in Gaul and Hispania as a period of spiritual preparation for Epiphany baptisms and the feast of Christmas. By the 6th century, Rome established the four-Sunday structure still celebrated today.',
    },
  },
  {
    badge: { es: 'Antídoto cultural', en: 'Cultural Antidote' },
    title: { es: 'Desacelerar frente al ruido de diciembre', en: 'Slowing Down Amid December’s Rush' },
    body: {
      es: 'Mientras el entorno comercial adelanta la Navidad con prisa y consumo, el Adviento propone sobriedad, silencio y deseo profundo: aprender a esperar para poder celebrar con plenitud.',
      en: 'While consumer culture rushes straight into Christmas noise, Advent proposes sobriety, stillness, and deep longing—learning how to wait so we can truly rejoice.',
    },
  },
  {
    badge: { es: 'Pedagogía espiritual', en: 'Spiritual Pedagogy' },
    title: { es: 'Educar el corazón para el encuentro', en: 'Shaping the Heart for Encounter' },
    body: {
      es: 'Un acontecimiento tan grande como la Encarnación necesita preparación interior. A través de los profetas (Isaías), Juan el Bautista y María, la liturgia afina nuestra sensibilidad para reconocer a Dios en lo pequeño.',
      en: 'A mystery as profound as the Incarnation calls for inner readiness. Through the prophets (Isaiah), John the Baptist, and Mary, the liturgy tunes our hearts to recognize God in humility.',
    },
  },
] as const;

export const LITURGICAL_PROCESS_PHASES: readonly ProcessPhase[] = [
  {
    stepNumber: '01',
    period: {
      es: 'Del 1.er Domingo al 16 de diciembre',
      en: 'From the 1st Sunday to December 16',
    },
    title: {
      es: 'Primera etapa: Espera escatológica y vigilancia',
      en: 'First Phase: Eschatological Watchfulness',
    },
    focus: {
      es: 'Mirada hacia la segunda venida de Cristo y conversión personal',
      en: 'Looking toward Christ’s return in glory and personal renewal',
    },
    description: {
      es: 'Durante las dos primeras semanas y el inicio de la tercera, las lecturas bíblicas nos invitan a velar, convertir el corazón y confiar en la promesa de un cielo nuevo y una tierra nueva. Predomina la voz del profeta Isaías y de San Juan Bautista.',
      en: 'During the first two weeks and the start of the third, Scripture invites us to keep watch, renew our hearts, and trust in God’s promise of a new heaven and a new earth. The voices of Isaiah and John the Baptist lead the way.',
    },
    practices: {
      es: [
        'Encender la 1.ª y 2.ª vela morada con una breve oración familiar.',
        'Practicar el silencio diario y revisar nuestras prioridades.',
        'Buscar la reconciliación y cuidar la sobriedad en casa.',
      ],
      en: [
        'Light the 1st and 2nd purple candles with a brief household prayer.',
        'Practice daily stillness and examine your priorities.',
        'Seek reconciliation and cultivate simplicity at home.',
      ],
    },
  },
  {
    stepNumber: '02',
    period: {
      es: 'Del 17 al 24 de diciembre',
      en: 'From December 17 to December 24',
    },
    title: {
      es: 'Segunda etapa: Preparación inmediata para la Navidad',
      en: 'Second Phase: Immediate Preparation for Christmas',
    },
    focus: {
      es: 'Contemplación del nacimiento de Jesús junto a María y José',
      en: 'Contemplating the birth of Jesus alongside Mary and Joseph',
    },
    description: {
      es: 'A partir del 17 de diciembre la liturgia cambia de ritmo: se proclaman los relatos de la infancia de Jesús (Anunciación, Visitación, el sueño de José) y se cantan cada tarde las siete Antífonas de la «O», intensificando el clamor «¡Ven, Señor!».',
      en: 'Beginning December 17, the liturgy shifts its cadence: the infancy narratives of Jesus (Annunciation, Visitation, Joseph’s dream) are proclaimed and the seven “O” Antiphons are sung each evening, intensifying the cry “Come, Lord!”',
    },
    practices: {
      es: [
        'Meditar cada tarde una de las siete Antífonas de la «O».',
        'Armar el pesebre y preparar el hogar con sentido de oración.',
        'Culminar en Nochebuena encendiendo el Cirio blanco de Cristo.',
      ],
      en: [
        'Meditate each evening on one of the seven “O” Antiphons.',
        'Prepare the nativity scene and home with a prayerful spirit.',
        'Culminate on Christmas Eve by lighting the white Christ Candle.',
      ],
    },
  },
] as const;

export const PRACTICAL_GUIDE_STEPS: readonly PillarCard[] = [
  {
    badge: { es: 'En el hogar', en: 'At Home' },
    title: { es: 'Crea un pequeño espacio de luz', en: 'Create a Small Space of Light' },
    body: {
      es: 'Coloca la Corona de Adviento en la mesa del comedor o en un rincón tranquilo. Enciéndela cada domingo al atardecer y, si puedes, unos minutos cada noche durante la cena.',
      en: 'Place the Advent Wreath on your dining table or a quiet corner. Light it every Sunday at dusk and, if possible, for a few minutes each evening during dinner.',
    },
  },
  {
    badge: { es: 'En la Palabra', en: 'In Scripture' },
    title: { es: 'Lee las profecías de Isaías y Lucas', en: 'Read the Prophecies of Isaiah and Luke' },
    body: {
      es: 'Un truco tradicional y hermoso: el Evangelio de San Lucas tiene 24 capítulos. Si lees uno cada día del 1 al 24 de diciembre, llegarás a Nochebuena habiendo recorrido toda la vida de Jesús.',
      en: 'A beloved tradition: the Gospel of Luke has 24 chapters. Reading one chapter each day from December 1 to 24 brings you to Christmas Eve having walked through the whole life of Jesus.',
    },
  },
  {
    badge: { es: 'En el silencio', en: 'In Stillness' },
    title: { es: 'Reserva un descanso del ruido digital', en: 'Carve Out a Break from Digital Noise' },
    body: {
      es: 'El Adviento se saborea mejor cuando bajamos el volumen de las prisas. Cambia 15 minutos de redes sociales por música sacra, lectura espiritual o una caminata contemplativa.',
      en: 'Advent is best savored when we turn down the volume of hurry. Trade 15 minutes of scrolling for sacred music, spiritual reading, or a quiet walk.',
    },
  },
  {
    badge: { es: 'En la caridad', en: 'In Charity' },
    title: { es: 'Transforma la espera en servicio', en: 'Turn Waiting into Service' },
    body: {
      es: 'Quien espera al Señor lo reconoce primero en los pobres, solos o enfermos. Elige cada semana una obra concreta de misericordia: visitar, donar, acompañar o perdonar.',
      en: 'Those who wait for the Lord recognize Him first in the poor, lonely, or suffering. Choose one concrete work of mercy each week: visiting, giving, listening, or forgiving.',
    },
  },
] as const;
