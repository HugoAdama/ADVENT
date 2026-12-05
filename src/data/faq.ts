import type { FaqItem } from '@domain/types';

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'dates',
    question: {
      es: '¿Cuándo empieza exactamente el Adviento cada año?',
      en: 'When exactly does Advent begin each year?',
    },
    answer: {
      es: 'Comienza el cuarto domingo antes del 25 de diciembre, es decir, el domingo más cercano a la fiesta de San Andrés (30 de noviembre). Por eso siempre cae entre el 27 de noviembre y el 3 de diciembre, y termina la tarde del 24 de diciembre.',
      en: 'It begins on the fourth Sunday before December 25—the Sunday closest to St. Andrew’s Day (November 30). That means it always falls between November 27 and December 3, and concludes on the evening of December 24.',
    },
  },
  {
    id: 'length',
    question: {
      es: '¿Por qué el Adviento dura cuatro semanas?',
      en: 'Why does Advent last four weeks?',
    },
    answer: {
      es: 'Las cuatro semanas evocan simbólicamente los miles de años de espera de la humanidad antes de la llegada del Mesías y nos dan un ritmo gradual —esperanza, paz, alegría y amor— para preparar el corazón sin prisas.',
      en: 'The four weeks symbolically evoke humanity’s long expectation before the coming of the Messiah and offer a unhurried rhythm—hope, peace, joy, and love—to prepare the heart.',
    },
  },
  {
    id: 'pink-candle',
    question: {
      es: '¿Por qué la tercera vela es de color rosa y no morada?',
      en: 'Why is the third candle rose-pink instead of purple?',
    },
    answer: {
      es: 'Porque el tercer domingo es el «Domingo de Gaudete» (del latín «alegraos»). El color rosa suaviza la sobriedad del morado para expresar alegría serena: ya pasamos la mitad del camino y la Navidad está muy cerca.',
      en: 'Because the third Sunday is “Gaudete Sunday” (Latin for “rejoice”). Rose softens the sobriety of purple to express serene joy: we are past the halfway point and Christmas is very near.',
    },
  },
  {
    id: 'lent-diff',
    question: {
      es: '¿En qué se diferencia el Adviento de la Cuaresma si ambos usan morado?',
      en: 'How does Advent differ from Lent if both use purple?',
    },
    answer: {
      es: 'Aunque ambos son tiempos de preparación y conversión, la Cuaresma tiene un carácter marcadamente penitencial y de ayuno hacia la Pasión y Pascua; el Adviento, en cambio, es un tiempo de espera gozosa, sobriedad luminosa y esperanza expectante.',
      en: 'While both are seasons of preparation and renewal, Lent has a strongly penitential character of fasting leading to the Passion and Easter; Advent, by contrast, is a season of joyful expectation, luminous simplicity, and watchful hope.',
    },
  },
  {
    id: 'wreath-home',
    question: {
      es: '¿Puedo tener una Corona de Adviento en casa aunque no sea experto en liturgia?',
      en: 'Can I keep an Advent Wreath at home even if I am new to the liturgy?',
    },
    answer: {
      es: '¡Por supuesto! La Corona de Adviento nació precisamente en el ámbito familiar y educativo en el siglo XIX (con Johann Hinrich Wichern) antes de extenderse a las iglesias. Solo necesitas cuatro velas, un momento de pausa cada domingo y el deseo sincero de orar.',
      en: 'Absolutely! The Advent Wreath actually began in a family and educational setting in the 19th century (with Johann Hinrich Wichern) before spreading to churches. All you need are four candles, a pause each Sunday, and a sincere desire to pray.',
    },
  },
  {
    id: 'maranatha',
    question: {
      es: '¿Qué significa la palabra «Maranatha» que se repite tanto en Adviento?',
      en: 'What does the word “Maranatha” mean, which is often repeated in Advent?',
    },
    answer: {
      es: 'Es una antigua invocación aramea de los primeros cristianos (1 Cor 16, 22; Ap 22, 20). Según cómo se divida, significa «¡Ven, Señor nuestro!» (súplica de espera) o «Nuestro Señor ha venido» (certeza de fe): ambas resumen a la perfección el espíritu del Adviento.',
      en: 'It is an ancient Aramaic invocation of the earliest Christians (1 Cor 16:22; Rev 22:20). Depending on how it is divided, it means either “Come, O Lord!” (a plea of longing) or “Our Lord has come” (a confession of faith)—together capturing the entire spirit of Advent.',
    },
  },
] as const;
