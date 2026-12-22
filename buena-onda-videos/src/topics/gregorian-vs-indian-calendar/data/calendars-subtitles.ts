export type CalendarSpeaker = "Maestro Jorge" | "Khajan";

export type CalendarCaption = {
  readonly startMs: number;
  readonly endMs: number;
  readonly speaker: CalendarSpeaker;
  readonly es: string;
  readonly en: string;
};

/**
 * Bilingual Spanish + English subtitles synced to
 * `public/gregorian-vs-indian-calendar/clean-conversation.mp4` (326.20s, 30fps, original 1.0x speed).
 */
export const CALENDARS_CAPTIONS: readonly CalendarCaption[] = [
  // Block 0: Intro & Hook (0:00 - 1:05)
  { startMs: 0, endMs: 1350, speaker: "Maestro Jorge", es: "¡Hola a todos!", en: "Hi everyone!" },
  { startMs: 1450, endMs: 4400, speaker: "Maestro Jorge", es: "El año 2026 está por terminar,", en: "The year 2026 is coming to an end," },
  { startMs: 4500, endMs: 7850, speaker: "Maestro Jorge", es: "y es un buen momento para reflexionar", en: "and it's a great moment to reflect" },
  { startMs: 7950, endMs: 10000, speaker: "Maestro Jorge", es: "sobre cómo medimos el tiempo.", en: "on how we measure time." },
  { startMs: 10100, endMs: 14550, speaker: "Maestro Jorge", es: "Hoy usamos el calendario gregoriano en casi todo el mundo,", en: "Today we use the Gregorian calendar almost everywhere," },
  { startMs: 14650, endMs: 16650, speaker: "Maestro Jorge", es: "pero no es el único.", en: "but it's not the only one." },
  { startMs: 16750, endMs: 18050, speaker: "Khajan", es: "¡Exacto, Maestro!", en: "Exactly, Maestro!" },
  { startMs: 18120, endMs: 22100, speaker: "Khajan", es: "Aquí estamos cerrando el año con el calendario gregoriano,", en: "Here we're closing the year with the Gregorian calendar," },
  { startMs: 22200, endMs: 25900, speaker: "Khajan", es: "pero en la India nuestro año tradicional", en: "but in India our traditional year" },
  { startMs: 26000, endMs: 27500, speaker: "Khajan", es: "no empieza en enero...", en: "doesn't start in January..." },
  { startMs: 27600, endMs: 29700, speaker: "Khajan", es: "empieza entre marzo y abril.", en: "it starts between March and April." },
  { startMs: 29800, endMs: 33200, speaker: "Khajan", es: "Y lo más interesante es cómo vivimos con dos calendarios:", en: "And the most interesting part is living with two calendars:" },
  { startMs: 33220, endMs: 38750, speaker: "Khajan", es: "usamos el gregoriano para todo el trabajo diario,", en: "we use the Gregorian one for all daily work," },
  { startMs: 38850, endMs: 42600, speaker: "Khajan", es: "pero nuestro calendario tradicional, el Panchang,", en: "while our traditional calendar, the Panchang," },
  { startMs: 42700, endMs: 45650, speaker: "Khajan", es: "se usa principalmente para dos cosas:", en: "is mainly used for two things:" },
  { startMs: 45720, endMs: 50000, speaker: "Khajan", es: "encontrar momentos propicios, como las bodas,", en: "finding auspicious timings, like weddings," },
  { startMs: 50020, endMs: 53100, speaker: "Khajan", es: "y celebrar nuestros festivales.", en: "and celebrating our festivals." },
  { startMs: 53200, endMs: 54950, speaker: "Maestro Jorge", es: "¡Qué fascinante, Khajan!", en: "How fascinating, Khajan!" },
  { startMs: 55020, endMs: 58800, speaker: "Maestro Jorge", es: "Para entender esta diferencia, primero vamos a ver", en: "To understand this difference, first let's see" },
  { startMs: 58850, endMs: 61150, speaker: "Maestro Jorge", es: "de dónde viene el calendario gregoriano,", en: "where the Gregorian calendar comes from," },
  { startMs: 61200, endMs: 64050, speaker: "Maestro Jorge", es: "y después tú nos explicas el Panchang.", en: "and then you explain the Panchang to us." },
  { startMs: 64150, endMs: 65050, speaker: "Khajan", es: "Me parece bien.", en: "Sounds great." },

  // Block 1: Gregorian Calendar — 1582 & Solar Cycle (1:05 - 1:48)
  { startMs: 65100, endMs: 68650, speaker: "Maestro Jorge", es: "¿Sabías que cada vez que miras la fecha de hoy,", en: "Did you know that every time you check today's date," },
  { startMs: 68750, endMs: 72400, speaker: "Maestro Jorge", es: "estás usando un sistema diseñado en 1582", en: "you're using a system designed in 1582" },
  { startMs: 72420, endMs: 75650, speaker: "Maestro Jorge", es: "y lleno de mitología romana?", en: "and full of Roman mythology?" },
  { startMs: 75750, endMs: 78050, speaker: "Maestro Jorge", es: "Se llama calendario gregoriano", en: "It's called the Gregorian calendar" },
  { startMs: 78120, endMs: 81700, speaker: "Maestro Jorge", es: "por el papa católico Gregorio XIII,", en: "after Catholic Pope Gregory XIII," },
  { startMs: 81780, endMs: 84950, speaker: "Maestro Jorge", es: "quien lo instauró en 1582.", en: "who established it in 1582." },
  { startMs: 85050, endMs: 86750, speaker: "Maestro Jorge", es: "Sigue el ciclo solar:", en: "It follows the solar cycle:" },
  { startMs: 86850, endMs: 89550, speaker: "Maestro Jorge", es: "divide el año en 12 meses,", en: "it divides the year into 12 months," },
  { startMs: 89700, endMs: 91550, speaker: "Maestro Jorge", es: "semanas de 7 días,", en: "7-day weeks," },
  { startMs: 91680, endMs: 96450, speaker: "Maestro Jorge", es: "y 365 días por ciclo solar,", en: "and 365 days per solar cycle," },
  { startMs: 96550, endMs: 101500, speaker: "Maestro Jorge", es: "más un año bisiesto de 366 días", en: "plus a leap year of 366 days" },
  { startMs: 101650, endMs: 103450, speaker: "Maestro Jorge", es: "cada cuatro años", en: "every four years" },
  { startMs: 103550, endMs: 107400, speaker: "Maestro Jorge", es: "para mantener una gran precisión con el Sol.", en: "to keep high precision with the Sun." },

  // Block 2: Roman Month Names (1:48 - 2:27)
  { startMs: 107500, endMs: 112050, speaker: "Khajan", es: "Entonces, ¿puedes explicarnos qué significan", en: "So can you explain what the names" },
  { startMs: 112150, endMs: 113850, speaker: "Khajan", es: "los nombres de los meses?", en: "of the months mean?" },
  { startMs: 114050, endMs: 119950, speaker: "Maestro Jorge", es: "Sí, tanto los meses como los días vienen de la tradición latina.", en: "Yes, both the months and days come from Latin tradition." },
  { startMs: 120050, endMs: 124100, speaker: "Maestro Jorge", es: "Por ejemplo, enero viene del dios romano Jano,", en: "For example, January comes from the Roman god Janus," },
  { startMs: 124200, endMs: 125950, speaker: "Maestro Jorge", es: "el dios de dos caras", en: "the two-faced god" },
  { startMs: 126050, endMs: 128150, speaker: "Maestro Jorge", es: "que miraba al pasado y al futuro,", en: "who looked to the past and the future," },
  { startMs: 128250, endMs: 130250, speaker: "Maestro Jorge", es: "simbolizando el comienzo.", en: "symbolizing new beginnings." },
  { startMs: 130350, endMs: 134100, speaker: "Maestro Jorge", es: "Abril viene del verbo «abrir»,", en: "April comes from the verb 'to open' (abrir)," },
  { startMs: 134200, endMs: 136400, speaker: "Maestro Jorge", es: "por las flores de la primavera.", en: "for the blooming flowers of spring." },
  { startMs: 136500, endMs: 142550, speaker: "Maestro Jorge", es: "Y de septiembre a diciembre conservan los números del antiguo calendario romano de 10 meses:", en: "And September through December keep the numbers of the old 10-month Roman calendar:" },
  { startMs: 142700, endMs: 146050, speaker: "Maestro Jorge", es: "séptimo, octavo, noveno, décimo.", en: "seventh, eighth, ninth, tenth." },

  // Block 3: Days of the Week (2:27 - 3:09)
  { startMs: 146180, endMs: 151550, speaker: "Khajan", es: "Muy bien. Me parece muy interesante el mes de enero", en: "Very nice. I find the month of January really interesting" },
  { startMs: 151650, endMs: 154550, speaker: "Khajan", es: "y su símbolo, porque tiene dos caras.", en: "and its symbol, because it has two faces." },
  { startMs: 154650, endMs: 156250, speaker: "Khajan", es: "Y ahora,", en: "And now," },
  { startMs: 156350, endMs: 160200, speaker: "Khajan", es: "¿qué significan los días que usamos a diario?", en: "what do the days we use every day mean?" },
  { startMs: 160350, endMs: 162700, speaker: "Maestro Jorge", es: "Los días también tienen su historia.", en: "The days also have their own story." },
  { startMs: 162800, endMs: 165900, speaker: "Maestro Jorge", es: "Lunes es el día de la Luna,", en: "Monday (Lunes) is the day of the Moon," },
  { startMs: 166020, endMs: 167900, speaker: "Maestro Jorge", es: "martes de Marte,", en: "Tuesday (Martes) of Mars," },
  { startMs: 168000, endMs: 170180, speaker: "Maestro Jorge", es: "miércoles de Mercurio,", en: "Wednesday (Miércoles) of Mercury," },
  { startMs: 170280, endMs: 171950, speaker: "Maestro Jorge", es: "jueves de Júpiter,", en: "Thursday (Jueves) of Jupiter," },
  { startMs: 172050, endMs: 173750, speaker: "Maestro Jorge", es: "viernes de Venus.", en: "Friday (Viernes) of Venus." },
  { startMs: 173850, endMs: 177000, speaker: "Maestro Jorge", es: "Mientras que el sábado viene del sabat judío,", en: "While Saturday (Sábado) comes from the Jewish Sabbath," },
  { startMs: 177100, endMs: 181750, speaker: "Maestro Jorge", es: "y el domingo significa el Día del Señor, Dominus Dei.", en: "and Sunday (Domingo) means the Lord's Day, Dominus Dei." },
  { startMs: 182150, endMs: 184650, speaker: "Maestro Jorge", es: "Así funciona nuestro calendario solar.", en: "That's how our solar calendar works." },
  { startMs: 184750, endMs: 189000, speaker: "Maestro Jorge", es: "Pero ahora, Khajan, cuéntanos: ¿cómo funciona el Panchang en la India?", en: "Now Khajan, tell us: how does the Panchang work in India?" },

  // Block 4: Bharat's Panchang & Chaitra New Year (3:09 - 3:50)
  { startMs: 189120, endMs: 190150, speaker: "Khajan", es: "Por supuesto.", en: "Of course." },
  { startMs: 190280, endMs: 195450, speaker: "Khajan", es: "A diferencia del calendario gregoriano, que sigue solo el Sol,", en: "Unlike the Gregorian calendar, which follows only the Sun," },
  { startMs: 195580, endMs: 201250, speaker: "Khajan", es: "el Panchang, nuestro calendario tradicional, sincroniza", en: "the Panchang, our traditional calendar, synchronizes" },
  { startMs: 201400, endMs: 204200, speaker: "Khajan", es: "la Luna y el Sol al mismo tiempo.", en: "the Moon and the Sun at the same time." },
  { startMs: 204320, endMs: 208100, speaker: "Khajan", es: "En Bharat —palabra que usamos para nuestro país—", en: "In Bharat—the word we use for our country—" },
  { startMs: 208250, endMs: 212750, speaker: "Khajan", es: "el año tradicional empieza en el mes de Chaitra,", en: "the traditional year starts in the month of Chaitra," },
  { startMs: 212850, endMs: 214720, speaker: "Khajan", es: "entre marzo y abril,", en: "between March and April," },
  { startMs: 214820, endMs: 219550, speaker: "Khajan", es: "justo con la primavera, con celebraciones y festivales", en: "right with spring, with celebrations and festivals" },
  { startMs: 219650, endMs: 224700, speaker: "Khajan", es: "como Gudi Padwa, Ugadi o Navratri en diferentes partes del país.", en: "like Gudi Padwa, Ugadi, or Navratri across different parts of the country." },
  { startMs: 224800, endMs: 226200, speaker: "Maestro Jorge", es: "Es muy interesante.", en: "That's very interesting." },
  { startMs: 226280, endMs: 229350, speaker: "Maestro Jorge", es: "Pero explícame: ¿cómo son los calendarios de tu país?", en: "Explain to me: what are the calendars in your country like?" },

  // Block 5: Vikram & Shak Samvat + Lunisolar Math & Adhik Maas (3:50 - 4:28)
  { startMs: 229480, endMs: 236050, speaker: "Khajan", es: "Sí, tenemos dos tipos de calendario: Vikram Samvat y Shak Samvat.", en: "Yes, we have two calendar eras: Vikram Samvat and Shak Samvat." },
  { startMs: 236150, endMs: 239600, speaker: "Khajan", es: "El Panchang es un calendario lunisolar.", en: "The Panchang is a lunisolar calendar." },
  { startMs: 239700, endMs: 242500, speaker: "Khajan", es: "Cada mes sigue el ciclo de la Luna:", en: "Each month follows the cycle of the Moon:" },
  { startMs: 242600, endMs: 247200, speaker: "Khajan", es: "unos 29 días y medio, con 15 días de luna creciente", en: "about 29.5 days, with 15 days of waxing moon" },
  { startMs: 247300, endMs: 251800, speaker: "Khajan", es: "y 15 días de luna menguante,", en: "and 15 days of waning moon," },
  { startMs: 251950, endMs: 256200, speaker: "Khajan", es: "y suma más o menos 354 días al año.", en: "adding up to roughly 354 days a year." },
  { startMs: 256300, endMs: 261550, speaker: "Khajan", es: "Para que no se desfase de las estaciones del Sol,", en: "So it doesn't drift out of sync with the solar seasons," },
  { startMs: 261650, endMs: 267250, speaker: "Khajan", es: "cada 2 o 3 años agregamos un mes extra llamado Adhik Maas.", en: "every 2–3 years we add an extra leap month called Adhik Maas." },

  // Block 6: 12 Months, Constellations & Diwali (4:28 - 5:05)
  { startMs: 267350, endMs: 271500, speaker: "Maestro Jorge", es: "¿Este calendario tiene los mismos meses que el calendario gregoriano?", en: "Does this calendar have the same months as the Gregorian calendar?" },
  { startMs: 271620, endMs: 273800, speaker: "Khajan", es: "A veces sí y a veces no.", en: "Sometimes yes, and sometimes no." },
  { startMs: 273900, endMs: 277500, speaker: "Khajan", es: "Tiene 12 meses, desde Chaitra hasta Phalgun,", en: "It has 12 months, from Chaitra to Phalgun," },
  { startMs: 277600, endMs: 281900, speaker: "Khajan", es: "y a veces 13 cuando es Adhik Maas.", en: "and sometimes 13 when it's Adhik Maas." },
  { startMs: 282000, endMs: 284500, speaker: "Khajan", es: "Y cada mes lleva el nombre de una constelación", en: "And each month is named after a constellation (Nakshatra)" },
  { startMs: 284600, endMs: 287700, speaker: "Khajan", es: "donde aparece la Luna llena.", en: "where the Full Moon appears." },
  { startMs: 287820, endMs: 291250, speaker: "Khajan", es: "Por ejemplo, la celebración de Diwali que conocemos", en: "For example, the celebration of Diwali that we know" },
  { startMs: 291350, endMs: 296700, speaker: "Khajan", es: "no va a ser en la misma fecha del calendario gregoriano.", en: "won't fall on the same Gregorian calendar date." },
  { startMs: 296820, endMs: 299050, speaker: "Maestro Jorge", es: "Sí, yo había creído que era solo una fecha determinada,", en: "Yes, I had thought it was always on one fixed date," },
  { startMs: 299120, endMs: 304500, speaker: "Maestro Jorge", es: "pero ahora me doy cuenta de que cambia cada año.", en: "but now I realize it changes every year." },

  // Block 7: Closing & CTA (5:05 - 5:26)
  { startMs: 304600, endMs: 307700, speaker: "Maestro Jorge", es: "Al final, tanto en México como en Bharat,", en: "In the end, in both Mexico and Bharat," },
  { startMs: 307820, endMs: 313850, speaker: "Maestro Jorge", es: "mirar al cielo ha sido nuestra forma de organizar la vida y celebrar lo que más nos importa.", en: "looking up at the sky has been our way of organizing life and celebrating what matters most." },
  { startMs: 313950, endMs: 316300, speaker: "Khajan", es: "Cuéntanos en los comentarios:", en: "Tell us in the comments:" },
  { startMs: 316350, endMs: 321400, speaker: "Khajan", es: "¿qué tradición de Año Nuevo celebras tú?", en: "which New Year tradition do you celebrate?" },
  { startMs: 321520, endMs: 325100, speaker: "Maestro Jorge", es: "Si les gustó este video, síganos en Buena Onda.", en: "If you enjoyed this video, follow us on Buena Onda." },
  { startMs: 325180, endMs: 326150, speaker: "Maestro Jorge", es: "¡Hasta luego!", en: "See you soon!" },
];
