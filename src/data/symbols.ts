import type { LiturgicalSymbol } from '@domain/types';

export const LITURGICAL_SYMBOLS: readonly LiturgicalSymbol[] = [
  {
    id: 'purple',
    category: 'color',
    accentToken: 'var(--candle-purple)',
    title: { es: 'Morado litúrgico', en: 'Liturgical Violet / Purple' },
    subtitle: { es: 'Vigilia, sobriedad y realeza', en: 'Watchfulness, Sobriety & Royalty' },
    description: {
      es: 'Color predominante del Adviento (1.ª, 2.ª y 4.ª semana). Expresa el recogimiento interior, el deseo de conversión y la espera de un Rey que viene con humildad.',
      en: 'The primary color of Advent (1st, 2nd, and 4th weeks). It expresses inner recollection, conversion of heart, and expectation of a humble King.',
    },
  },
  {
    id: 'rose',
    category: 'color',
    accentToken: 'var(--candle-rose)',
    title: { es: 'Rosa de Gaudete', en: 'Gaudete Rose' },
    subtitle: { es: '3.er Domingo · Alegría cercana', en: '3rd Sunday · Approaching Joy' },
    description: {
      es: 'Como el cielo al amanecer cuando la noche cede ante el alba, el morado se aclara en rosa el tercer domingo para anunciar que la llegada del Señor ya está muy cerca.',
      en: 'Like the sky at dawn when night yields to morning, violet lightens into rose on the third Sunday to announce that the Lord’s arrival is close at hand.',
    },
  },
  {
    id: 'white-gold',
    category: 'color',
    accentToken: 'var(--accent-gold)',
    title: { es: 'Blanco y Oro', en: 'White & Gold' },
    subtitle: { es: 'Cirio de Cristo · Nochebuena', en: 'Christ Candle · Christmas Eve' },
    description: {
      es: 'Reservados para la culminación en Navidad. Representan la pureza, la gloria divina y la Luz verdadera que disipa toda oscuridad.',
      en: 'Reserved for the culmination at Christmas. They signify purity, divine glory, and the true Light that scatters all darkness.',
    },
  },
  {
    id: 'evergreen-circle',
    category: 'symbol',
    accentToken: 'var(--evergreen)',
    title: { es: 'El círculo verde de la Corona', en: 'The Evergreen Circle' },
    subtitle: { es: 'Eternidad y esperanza viva', en: 'Eternity & Living Hope' },
    description: {
      es: 'La forma circular no tiene principio ni fin, evocando el amor eterno de Dios. Las ramas de pino o abeto permanecen verdes en invierno como signo de vida que no muere.',
      en: 'A circle has no beginning and no end, evoking God’s eternal love. Evergreen pine or fir boughs stay green through winter as a sign of undying life.',
    },
  },
  {
    id: 'jesse-tree',
    category: 'symbol',
    accentToken: 'var(--accent-gold-soft)',
    title: { es: 'El Árbol de Jesé', en: 'The Jesse Tree' },
    subtitle: { es: 'Isaías 11, 1 · Historia de la salvación', en: 'Isaiah 11:1 · Salvation History' },
    description: {
      es: 'Inspirado en la profecía «brotará un retoño del tronco de Jesé», recorre día a día con símbolos bíblicos la genealogía espiritual de Jesús desde la Creación hasta Belén.',
      en: 'Inspired by the prophecy “a shoot will come up from the stump of Jesse,” it traces Jesus’ spiritual lineage day by day from Creation to Bethlehem using biblical symbols.',
    },
  },
  {
    id: 'empty-manger',
    category: 'symbol',
    accentToken: 'var(--candle-rose)',
    title: { es: 'El pesebre en espera', en: 'The Waiting Manger' },
    subtitle: { es: 'Tradición de San Francisco de Asís', en: 'Tradition of St. Francis of Assisi' },
    description: {
      es: 'Preparar el nacimiento dejando la cuna vacía hasta el 24 de diciembre educa visualmente a niños y adultos: todavía estamos esperando a quien da sentido a la fiesta.',
      en: 'Setting up the nativity scene with an empty manger until December 24 visually teaches both children and adults: we are still waiting for the One who gives the feast its meaning.',
    },
  },
] as const;
