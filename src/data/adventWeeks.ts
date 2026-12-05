import type { AdventStage } from '@domain/types';

export const ADVENT_STAGES: readonly AdventStage[] = [
  {
    id: 'week-1',
    order: 1,
    slug: {
      es: 'primera-semana-esperanza',
      en: 'first-week-hope',
    },
    candleColor: 'purple',
    imagePath: '/images/wreath/wreath-week-1.jpg',
    imageAlt: {
      es: 'Corona de Adviento con la primera vela morada encendida, símbolo de la esperanza y la vigilia.',
      en: 'Advent wreath with the first purple candle lit, symbolizing hope and watchfulness.',
    },
    litCount: 1,
    label: {
      es: '1.er Domingo',
      en: '1st Sunday',
    },
    virtue: {
      es: 'Esperanza',
      en: 'Hope',
    },
    latinTitle: 'Vigilate · Vela del Profeta',
    subtitle: {
      es: 'Despertar del sueño y caminar en la esperanza',
      en: 'Awakening from sleep and walking in hope',
    },
    summary: {
      es: 'Inicia el año litúrgico con una llamada a la vigilancia: encendemos la primera vela morada recordando las promesas de los profetas y la certeza de que Dios viene a renovar la historia.',
      en: 'The liturgical year begins with a call to watchfulness: we light the first purple candle remembering the prophets’ promises and the certainty that God comes to renew history.',
    },
    meaning: {
      es: 'La primera semana del Adviento pone la mirada en el horizonte último: Cristo vendrá de nuevo al final de los tiempos. La esperanza cristiana no es optimismo ingenuo, sino confianza activa en la fidelidad de Dios. Por eso la liturgia nos invita a «despertar», revisar hacia dónde caminamos y encender una primera luz pequeña en medio de las noches largas del año.',
      en: 'The first week of Advent lifts our gaze to the ultimate horizon: Christ will come again in glory. Christian hope is not naive optimism, but active trust in God’s faithfulness. The liturgy invites us to “stay awake,” examine the direction of our lives, and kindle a first quiet flame amidst the long nights of the year.',
    },
    scriptureRef: {
      es: 'Isaías 2, 5 · Romanos 13, 11',
      en: 'Isaiah 2:5 · Romans 13:11',
    },
    scriptureQuote: {
      es: '«Venid, caminemos a la luz del Señor… Ya es hora de que despertéis del sueño, porque ahora está nuestra salvación más cerca que cuando empezamos a creer.»',
      en: '“Come, let us walk in the light of the Lord… The hour has already come for you to wake up from your slumber, because our salvation is nearer now than when we first believed.”',
    },
    prayer: {
      es: 'Señor Jesús, al encender esta primera vela morada, despierta nuestro corazón adormecido. Haznos centinelas de la esperanza en medio de nuestras rutinas y enséñanos a reconocer tu presencia que viene. Amén.',
      en: 'Lord Jesus, as we light this first purple candle, awaken our sleepy hearts. Make us watchmen of hope in the midst of daily life and teach us to recognize your coming presence. Amen.',
    },
    practice: {
      es: 'Reserva 10 minutos diarios de silencio sin pantallas para leer el Evangelio del día y ofrecer una intención concreta por alguien que ha perdido la esperanza.',
      en: 'Set aside 10 screen-free minutes each day to read the daily Gospel and offer a concrete prayer for someone who feels discouraged.',
    },
    reflectionQuestions: {
      es: [
        '¿Qué rutinas o distracciones adormecen hoy mi vida espiritual?',
        '¿En qué área de mi vida necesito volver a depositar mi esperanza en Dios?',
        '¿Cómo puedo ser signo de luz serena para mi familia esta semana?',
      ],
      en: [
        'What habits or distractions are dulling my spiritual attentiveness right now?',
        'In which area of my life do I need to place my hope in God again?',
        'How can I be a quiet sign of light for my family or community this week?',
      ],
    },
  },
  {
    id: 'week-2',
    order: 2,
    slug: {
      es: 'segunda-semana-paz',
      en: 'second-week-peace',
    },
    candleColor: 'purple',
    imagePath: '/images/wreath/wreath-week-2.jpg',
    imageAlt: {
      es: 'Corona de Adviento con dos velas moradas encendidas, símbolo de la paz y la preparación del camino.',
      en: 'Advent wreath with two purple candles lit, symbolizing peace and preparing the way.',
    },
    litCount: 2,
    label: {
      es: '2.do Domingo',
      en: '2nd Sunday',
    },
    virtue: {
      es: 'Paz',
      en: 'Peace',
    },
    latinTitle: 'Parate Viam · Vela de Belén',
    subtitle: {
      es: 'Preparar el camino y enderezar las sendas',
      en: 'Preparing the way and making straight paths',
    },
    summary: {
      es: 'La voz de Juan el Bautista resuena en el desierto: la segunda vela morada nos llama a la conversión interior, al perdón y a construir la paz reconciliada.',
      en: 'The voice of John the Baptist echoes in the wilderness: the second purple candle calls us to inner conversion, forgiveness, and reconciled peace.',
    },
    meaning: {
      es: 'En la segunda semana aparece con fuerza la figura de San Juan Bautista. Su mensaje no es de miedo, sino de liberación: allanar los valles de la indiferencia y rebajar los montes del orgullo para que Dios tenga paso libre en nuestra vida. La paz de Adviento no es mera ausencia de conflictos, sino un corazón reconciliado con Dios y con los hermanos.',
      en: 'In the second week, John the Baptist steps onto the scene. His message is not one of fear, but of freedom: filling the valleys of apathy and lowering the mountains of pride so God has a clear path into our lives. The peace of Advent is not merely the absence of noise, but a heart reconciled with God and neighbor.',
    },
    scriptureRef: {
      es: 'Isaías 40, 3 · Marcos 1, 3',
      en: 'Isaiah 40:3 · Mark 1:3',
    },
    scriptureQuote: {
      es: '«Una voz grita en el desierto: Preparad el camino del Señor, allanad sus senderos; todo valle será rellenado y todo monte rebajado.»',
      en: '“A voice of one calling in the wilderness: Prepare the way for the Lord, make straight paths for him; every valley shall be filled in, every mountain made low.”',
    },
    prayer: {
      es: 'Señor, Príncipe de la Paz, al encender esta segunda vela te pedimos un corazón humilde y dispuesto a cambiar. Sana nuestras heridas, enséñanos a perdonar y haz de nuestro hogar un lugar de paz. Amén.',
      en: 'Lord, Prince of Peace, as we light this second candle, grant us humble hearts willing to change. Heal our divisions, teach us to forgive, and make our home a place of peace. Amen.',
    },
    practice: {
      es: 'Da un paso concreto de reconciliación: escribe, llama o perdona a alguien con quien haya distancia, y celebra el sacramento de la reconciliación o un examen de conciencia profundo.',
      en: 'Take one concrete step toward reconciliation: reach out to someone from whom you are estranged, and make time for honest self-examination or confession.',
    },
    reflectionQuestions: {
      es: [
        '¿Qué «montes» de orgullo o prisa me impiden escuchar a los demás?',
        '¿Hay alguna relación en mi vida que necesite un gesto de paz antes de Navidad?',
        '¿Qué necesito simplificar en mi agenda para dar espacio a Dios?',
      ],
      en: [
        'What “mountains” of pride or hurry keep me from truly listening to others?',
        'Is there a relationship in my life that needs a gesture of peace before Christmas?',
        'What can I simplify in my schedule to make room for God?',
      ],
    },
  },
  {
    id: 'week-3',
    order: 3,
    slug: {
      es: 'tercera-semana-alegria',
      en: 'third-week-joy',
    },
    candleColor: 'rose',
    imagePath: '/images/wreath/wreath-week-3.jpg',
    imageAlt: {
      es: 'Corona de Adviento con dos velas moradas y la tercera vela rosa de Gaudete encendidas, símbolo de la alegría.',
      en: 'Advent wreath with two purple candles and the third rose-pink Gaudete candle lit, symbolizing joy.',
    },
    litCount: 3,
    label: {
      es: '3.er Domingo',
      en: '3rd Sunday',
    },
    virtue: {
      es: 'Alegría',
      en: 'Joy',
    },
    latinTitle: 'Gaudete · Vela de los Pastores',
    subtitle: {
      es: 'Domingo de Gaudete: «Alegraos, el Señor está cerca»',
      en: 'Gaudete Sunday: “Rejoice, the Lord is near”',
    },
    summary: {
      es: 'En el punto medio del Adviento el morado se suaviza en rosa: encendemos la vela de Gaudete porque la cercanía del Señor llena el camino de alegría serena.',
      en: 'At the midpoint of Advent, violet softens into rose: we light the Gaudete candle because the nearness of the Lord fills the journey with serene joy.',
    },
    meaning: {
      es: 'El tercer domingo recibe el nombre de Gaudete por la primera palabra de su antífona de entrada en latín: «Gaudete in Domino semper» («Alegraos siempre en el Señor», Flp 4, 4). La vela rosa nos recuerda que la espera cristiana no es sombría ni triste: el Evangelio es buena noticia. La alegría profunda brota de sabernos amados y acompañados, incluso cuando aún caminamos hacia la plenitud.',
      en: 'The third Sunday is called Gaudete after the opening Latin word of its entrance antiphon: “Gaudete in Domino semper” (“Rejoice in the Lord always,” Phil 4:4). The rose candle reminds us that Christian waiting is never gloomy: the Gospel is good news. Deep joy springs from knowing we are loved and accompanied, even before the journey is complete.',
    },
    scriptureRef: {
      es: 'Filipenses 4, 4-5 · Isaías 35, 1',
      en: 'Philippians 4:4–5 · Isaiah 35:1',
    },
    scriptureQuote: {
      es: '«Estad siempre alegres en el Señor; os lo repito, estad alegres. Que vuestra mesura la conozca todo el mundo. El Señor está cerca.»',
      en: '“Rejoice in the Lord always. I will say it again: Rejoice! Let your gentleness be evident to all. The Lord is near.”',
    },
    prayer: {
      es: 'Dios de la alegría verdadera, al encender esta vela rosa de Gaudete, disipa nuestras tristezas y ansiedades. Danos un corazón agradecido que sepa compartir tu gozo con quienes más sufren. Amén.',
      en: 'God of true joy, as we light this rose Gaudete candle, lift away our heaviness and anxiety. Grant us grateful hearts eager to share your gladness with those who struggle. Amen.',
    },
    practice: {
      es: 'Realiza un acto concreto de generosidad anónima o caridad (alimentos, abrigo, tiempo de escucha) para llevar la alegría del Adviento a alguien necesitado.',
      en: 'Perform a concrete act of quiet generosity or charity—sharing food, warmth, or attentive presence—to bring Advent joy to someone in need.',
    },
    reflectionQuestions: {
      es: [
        '¿Qué diferencia hay entre la alegría superficial del consumo y el gozo que nace de Dios?',
        '¿Por qué tres dones concretos puedo dar gracias hoy?',
        '¿A quién puedo alegrar esta semana con un gesto desinteresado?',
      ],
      en: [
        'What separates fleeting holiday excitement from the deep joy rooted in God?',
        'What three concrete blessings can I give thanks for today?',
        'Whose week could I brighten with an unselfish act of kindness?',
      ],
    },
  },
  {
    id: 'week-4',
    order: 4,
    slug: {
      es: 'cuarta-semana-amor',
      en: 'fourth-week-love',
    },
    candleColor: 'purple',
    imagePath: '/images/wreath/wreath-week-4.jpg',
    imageAlt: {
      es: 'Corona de Adviento con las cuatro velas exteriores encendidas (tres moradas y una rosa), símbolo del amor fiel de Dios.',
      en: 'Advent wreath with all four outer candles lit (three purple and one rose), symbolizing God’s faithful love.',
    },
    litCount: 4,
    label: {
      es: '4.to Domingo',
      en: '4th Sunday',
    },
    virtue: {
      es: 'Amor',
      en: 'Love',
    },
    latinTitle: 'Rorate Caeli · Vela de los Ángeles y María',
    subtitle: {
      es: 'El «sí» de María y el amor que se hace cercano',
      en: 'Mary’s “yes” and love drawing near',
    },
    summary: {
      es: 'Con las cuatro velas exteriores ardiendo, contemplamos la Anunciación y la disponibilidad de María y José: Dios se hace pequeño por amor a la humanidad.',
      en: 'With all four outer candles burning, we contemplate the Annunciation and the readiness of Mary and Joseph: God becomes small out of love for humanity.',
    },
    meaning: {
      es: 'En la última semana de Adviento —en pleno corazón de las Antífonas de la «O»— la atención se concentra por completo en el nacimiento de Jesús. María y José nos muestran cómo acoger a Dios cuando irrumpe en lo cotidiano: con fe confiada, ternura y obediencia amorosa. El amor de Dios ya está a las puertas: «Emmanuel, Dios con nosotros».',
      en: 'In the final week of Advent—right amidst the O Antiphons—our attention turns completely toward the birth of Jesus. Mary and Joseph show us how to welcome God when He enters ordinary life: with trusting faith, tenderness, and loving availability. God’s love stands at the threshold: “Emmanuel, God with us.”',
    },
    scriptureRef: {
      es: 'Lucas 1, 38 · Mateo 1, 23',
      en: 'Luke 1:38 · Matthew 1:23',
    },
    scriptureQuote: {
      es: '«He aquí la esclava del Señor; hágase en mí según tu palabra… Y le pondrán por nombre Emmanuel, que significa “Dios con nosotros”.»',
      en: '“I am the Lord’s servant. May your word to me be fulfilled… And they will call him Emmanuel, which means ‘God with us.’”',
    },
    prayer: {
      es: 'Padre de amor infinito, al encender la cuarta vela de nuestra corona, enséñanos a decir «sí» como María y a cuidar tu presencia como José. Prepara nuestra casa para recibir a Jesús. Amén.',
      en: 'Father of infinite love, as we light the fourth candle of our wreath, teach us to say “yes” like Mary and guard your presence like Joseph. Prepare our home to welcome Jesus. Amen.',
    },
    practice: {
      es: 'Prepara el pesebre en casa en oración junto a tu familia o amigos, dejando la cuna vacía hasta la Nochebuena como signo de amor expectante.',
      en: 'Set up a nativity scene prayerfully with family or friends, leaving the manger empty until Christmas Eve as a sign of loving anticipation.',
    },
    reflectionQuestions: {
      es: [
        '¿Qué significa hoy para mí confiar y decir «hágase en mí según tu palabra»?',
        '¿Cómo puedo reflejar el amor paciente y humilde de Dios en mi hogar?',
        '¿Qué lugar ocupa Jesús en el centro de nuestras celebraciones de Navidad?',
      ],
      en: [
        'What does it mean for me right now to trust and say, “May it be done to me according to your word”?',
        'How can I embody God’s patient, humble love in my home?',
        'What place does Jesus hold at the center of our Christmas celebrations?',
      ],
    },
  },
  {
    id: 'christmas',
    order: 5,
    slug: {
      es: 'nochebuena-cirio-de-cristo',
      en: 'christmas-eve-christ-candle',
    },
    candleColor: 'white',
    imagePath: '/images/wreath/wreath-christmas.jpg',
    imageAlt: {
      es: 'Corona de Adviento completamente iluminada con las cuatro velas exteriores y el cirio blanco central de Cristo encendido.',
      en: 'Advent wreath fully illuminated with all four outer candles and the central white Christ candle lit.',
    },
    litCount: 5,
    label: {
      es: 'Nochebuena',
      en: 'Christmas Eve',
    },
    virtue: {
      es: 'Luz de Cristo',
      en: 'Light of Christ',
    },
    latinTitle: 'Lux Mundi · Cirio de Navidad',
    subtitle: {
      es: 'La espera culmina: ha nacido el Salvador',
      en: 'The waiting is fulfilled: the Savior is born',
    },
    summary: {
      es: 'En el centro de la corona se enciende el cirio blanco: Cristo es la Luz verdadera que brilla en la tiniebla y da sentido a las cuatro semanas de espera.',
      en: 'At the center of the wreath we light the white candle: Christ is the true Light shining in the darkness, fulfilling all four weeks of expectation.',
    },
    meaning: {
      es: 'Al caer la noche del 24 de diciembre concluye el Adviento y comienza la solemnidad de la Navidad. El cirio blanco en el centro simboliza la pureza, la divinidad y la luz invencible de Cristo nacido en Belén. Toda la espera de las cuatro semanas encuentra su plenitud en este encuentro: Dios ha acampado entre nosotros.',
      en: 'As evening falls on December 24, Advent concludes and the solemnity of Christmas begins. The white center candle symbolizes the purity, divinity, and unconquered light of Christ born in Bethlehem. All four weeks of waiting find their fulfillment in this encounter: God has pitched His tent among us.',
    },
    scriptureRef: {
      es: 'Juan 1, 5.14 · Lucas 2, 11',
      en: 'John 1:5, 14 · Luke 2:11',
    },
    scriptureQuote: {
      es: '«La luz brilla en la tiniebla, y la tiniebla no la venció… Y la Palabra se hizo carne, y acampó entre nosotros.»',
      en: '“The light shines in the darkness, and the darkness has not overcome it… The Word became flesh and made his dwelling among us.”',
    },
    prayer: {
      es: '¡Bienvenido, Niño de Belén! Al encender el Cirio de Cristo, te adoramos y te damos gracias por venir a iluminar nuestra historia. Quédate con nosotros hoy y siempre. Amén.',
      en: 'Welcome, Child of Bethlehem! As we light the Christ Candle, we adore you and thank you for coming to illuminate our lives. Stay with us today and always. Amen.',
    },
    practice: {
      es: 'Antes de la cena de Nochebuena, enciendan las cinco velas, lean juntos Lucas 2, 1-14 y coloquen al Niño Jesús en el pesebre dando gracias por el año vivido.',
      en: 'Before Christmas Eve dinner, light all five candles, read Luke 2:1–14 together, and place the Christ Child in the manger in gratitude.',
    },
    reflectionQuestions: {
      es: [
        '¿Qué fruto espiritual dejó en mí este recorrido de cuatro semanas?',
        '¿Cómo puedo mantener encendida la luz de la Navidad más allá del 25 de diciembre?',
        '¿A quién puedo compartir la alegría del nacimiento de Jesús en estos días?',
      ],
      en: [
        'What spiritual fruit has this four-week journey left in my heart?',
        'How can I keep the light of Christmas burning well beyond December 25?',
        'With whom can I share the joy of Jesus’ birth in the days ahead?',
      ],
    },
  },
] as const;

export function getStageBySlug(slug: string, locale: 'es' | 'en'): AdventStage | undefined {
  return ADVENT_STAGES.find((stage) => stage.slug[locale] === slug);
}
