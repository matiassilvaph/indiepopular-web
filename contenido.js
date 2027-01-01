/* =========================================================
   CONTENIDO DE LA WEB — editá solo este archivo
   Para sumar una nota: copiá un bloque { ... } de NOTAS,
   pegalo ARRIBA de todo (la primera es la portada).
   imagen: ruta a una foto propia en img/ o "" para usar una placa de color.
   placa: dato corto y grande para la placa (fecha, lugar) cuando no hay foto.
   placaDetalle: 3 a 5 líneas cortas separadas por \\n (artistas, lugar).
   ========================================================= */

const CONFIG = {
  instagram: "https://www.instagram.com/indiepopular/",
  youtube: "https://www.youtube.com/@indiepopular",
  email: "indiepopular@gmail.com"
};

/* categoria: "Noticias" | "Descubrir" | "Entrevistas" | "Cobertura" | "Agenda" */
const NOTAS = [
  {
    id: "nico-rojas-raye-ep-2026",
    categoria: "Descubrir",
    fecha: "2026-12-31",
    titulo: "Nico Rojas: Raye, un EP de guitarras, melodías y atmósfera producido por Santi Vanic",
    placa: "EP",
    placaDetalle: "Nico Rojas · Raye\nGuitarras y atmósfera en cuatro canciones\nSalió el 21 de mayo de 2026\nProducción: Santi Vanic",
    bajada: "Raye, el EP de cuatro canciones de Nico Rojas, salió el 21 de mayo. Lo grabó, mezcló y produjo Santi Vanic, tecladista de Los Síntomas y Los Peligros.",
    imagen: "img/noticias/nico-rojas-raye-tapa.jpg",
    credito: "Tapa de Raye. Arte: @angelpadula1.",
    encuadre: "center 40%",
    autor: "Indie Popular",
    cuerpo: [
      "Nico Rojas (@nicorrojas) publicó en 2026 Raye, un EP de cuatro canciones que salió en todas las plataformas el 21 de mayo.",
      "Raye se arma entre guitarras, melodías y armonías que construyen una atmósfera propia, con un pulso rítmico que remite a las canciones más electrónicas de Gustavo Cerati. Las cuatro canciones funcionan como un recorrido corto y continuo, de «Laberinto» a «Sin escalas», y los títulos acompañan esa idea de movimiento. Es un EP para escuchar de principio a fin, sin cortes.",
      "El título juega con el sentido rioplatense de «raye»: una manía, un berretín, una pasión. Al presentarlo, Nico lo definió así: «Todos tenemos (o sería bueno que tengamos) alguno».",
      "Las canciones son «Laberinto», «Una temporada», «Camellos» y «Sin escalas». Ninguna llega a los cuatro minutos, y el EP entero dura menos de un cuarto de hora.",
      "Lo grabó, mezcló y produjo Santi Vanic (@santivanic), tecladista de Los Síntomas y de Los Peligros, en su estudio Link Studio (@linkstudio.ar). El mastering volvió a estar a cargo de Lucho Molina (@luchovietman) en Vietman Producciones (@vietmanproducciones).",
      "La tapa es obra de Ángel Padula (@angelpadula1): un retrato hecho con puntos, con un sombrero rodeado por un anillo como el de Saturno y el nombre del disco escrito con el cordón.",
      "Raye se puede escuchar en Spotify y en las demás plataformas."
    ],
    fuentes: [
      { nombre: "Spotify: Raye, de Nico Rojas", url: "https://open.spotify.com/album/6UjGdHRsNdlyvz17HIhFGp" },
      { nombre: "Instagram de Nico Rojas", url: "https://www.instagram.com/nicorrojas/" }
    ]
  },
  {
    id: "las-ligas-menores-el-disco-suplente-grabado-en-un-dia-curiosidad",
    categoria: "Descubrir",
    fecha: "2027-01-01",
    titulo: "Las Ligas Menores: el EP debut que grabaron en un solo día en la casa de Tom Quintans",
    placa: "Curiosidad",
    placaDetalle: "Las Ligas Menores\n30/12/2011: grabaron su primer EP\nEn el estudio casero de Tom Quintans\nEl nombre, por una canción de Pavement",
    bajada: "El 30 de diciembre de 2011, Las Ligas Menores grabó en la casa de Tom Quintans las seis canciones de El disco suplente. Salió gratis por Laptra.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Hace quince años, el 30 de diciembre de 2011, Las Ligas Menores grabó en un solo día su primer EP, El disco suplente. Lo hicieron en el estudio casero de Tom Quintans, de Bestia Bebé, y salieron seis canciones.",
      "La banda tocaba en bares de Buenos Aires desde agosto de ese año. La formación original era María «Luli» Zamtlejfer, Pablo Kemper, Micaela García, Anabella Cartolano y Nina Carrara. El nombre se inspiró en una canción de Pavement y, según contaron a Indie Hoy, le ganó a una larga lista de opciones.",
      "Las canciones quedaron como salieron ese día, sin retoques posteriores, y las masterizó José María D'Agostino. El título del EP alude a lo repentino de todo el proceso. La tapa es una foto del sobrino de Anabella frente a edificios de Mar del Plata, sacada con una cámara Diana de Lomography.",
      "El disco suplente salió el 1 de febrero de 2012 como descarga gratuita en la web de Discos Laptra, el sello platense que había sumado a la banda a comienzos de ese año. Dura poco más de quince minutos e incluye «Accidente», «El baile de Elvis», «Buscando», «De la mano», «Movimiento» y «Crecer».",
      "Después llegaron Las Ligas Menores (2014), el EP Ni una canción (2016) y Fuego artificial (2018). En 2017 tocaron en Coachella y en 2019 ganaron un Premio Gardel al mejor diseño de portada."
    ],
    fuentes: [
      { nombre: "Indie Hoy: Las Ligas Menores y los 10 años de El disco suplente (7/2/2022)", url: "https://indiehoy.com/noticias/las-ligas-menores-y-los-10-anos-de-el-disco-suplente-su-primer-ep" },
      { nombre: "Indie Hoy: entrevista a Las Ligas Menores (5/5/2015)", url: "https://indiehoy.com/entrevistas/entrevista-a-las-ligas-menores/" }
    ]
  },
  {
    id: "recitales-2027-argentina-calendario-mes-por-mes-indie-alternativo",
    categoria: "Agenda",
    fecha: "2026-12-30",
    titulo: "Recitales 2027 en Argentina: el calendario indie y alternativo, mes por mes",
    placa: "Agenda 2027",
    placaDetalle: "Recitales 2027\nEnero a mayo, mes por mes\nFestivales, sideshows y visitas\nTodo en nuestra agenda",
    bajada: "De Levitation en enero a Beth Gibbons en mayo: los recitales y festivales de la escena indie y alternativa ya confirmados para 2027.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Para arrancar el año, reunimos los recitales y festivales de la escena indie y alternativa que ya están confirmados para la primera mitad de 2027. Cada fecha está en nuestra agenda, que se va actualizando.",
      "Enero. El Camping Bariloche empieza el 7 y tiene a Santiago Motorizado con Javiera Mena el 21. En Buenos Aires, el Festival Levitation llega el 20 a Ciudad Cultural Konex con Melvins, Osees, Boris, Frankie and the Witch Fingers y Winona Riders.",
      "Febrero. Cosquín Rock el 6 y 7 en Santa María de Punilla. Wild Nothing toca en Niceto el 11, con Boy With Apple y Este Verano No Fui A La Playa, y al otro día arranca Mar del Pop en Mar del Plata. Chelsea Wolfe va a Vorterix el 19 y Foo Fighters a River el 25.",
      "Marzo. Placebo toca en el Malvinas Argentinas el 3, y Cabaret Voltaire y Juana Molina el 4. Lollapalooza es del 12 al 14 en el Hipódromo de San Isidro, con sideshows de Geese, The Avalanches, Lola Young y Boy Harsher. Peter Hook & The Light (13), Gang of Four (16) y Kasabian (23) completan el mes, junto con U2 y Beck en River desde el 23.",
      "Abril. Jungle (1), Pixies (4), Patrick Watson (6) y Rodrigo Amarante con banda completa en Deseo (8). Del 16 al 18 es el Quilmes Rock, con Viva Elástico, Él Mató a un Policía Motorizado y Bandalos Chinos, y el 22 toca Bratty en Niceto.",
      "Mayo. Ed Maverick abre el mes en C Art Media el 2. En el mismo lugar tocan Tove Lo el 26 y Beth Gibbons el 27."
    ],
    fuentes: [
      { nombre: "El Destape: recitales internacionales en Argentina 2027, mes por mes (28/12/2026)", url: "https://www.eldestapeweb.com/cultura/recitales-internacionales-argentina-2027-fechas-confirmadas-artista-artista-mes-mes-20261228080025" },
      { nombre: "Agenda de Indie Popular", url: "https://indiepopular.com/#agenda" }
    ]
  },
  {
    id: "discos-argentinos-que-cumplen-10-anos-en-2027",
    categoria: "Descubrir",
    fecha: "2026-12-30",
    titulo: "Seis discos argentinos que cumplen 10 años en 2027",
    placa: "Aniversarios",
    placaDetalle: "Discos argentinos de 2017\nÉl Mató · Juana Molina\nLos Espíritus · Usted Señálemelo\nAcorazado Potemkin · Los Besos",
    bajada: "De La síntesis O'Konor a Halo: seis discos argentinos de 2017 que cumplen diez años en 2027.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "2027 marca diez años de una tanda de discos argentinos que quedaron entre lo más destacado de 2017. Estos son seis de ellos.",
      "Él Mató a un Policía Motorizado, La síntesis O'Konor. Salió por Discos Laptra y quedó primero en la lista de los mejores discos de 2017 de Indie Hoy. Fue un giro hacia un sonido más pop en la banda de La Plata.",
      "Juana Molina, Halo. Lo editó el sello belga Crammed Discs y quedó segundo en esa misma lista.",
      "Los Espíritus, Agua ardiente. Fue su tercer disco y los llevó a un público más grande, con giras por España y Centroamérica.",
      "Usted Señálemelo, II. Su segundo disco, en el puesto 9 de la lista de Indie Hoy.",
      "Acorazado Potemkin y Los Besos. Labios de río, del trío Acorazado Potemkin, sucedió a Remolino (2014) y se grabó con Manza. Helados verdes, de Los Besos, también entró en el top 15 de Indie Hoy."
    ],
    fuentes: [
      { nombre: "Indie Hoy: los 50 mejores discos del 2017 (25/12/2017)", url: "https://indiehoy.com/listas/los-50-mejores-discos-del-2017" },
      { nombre: "Río Negro: lo mejor del rock argentino de 2017 (22/12/2017)", url: "https://www.rionegro.com.ar/?p=825216" }
    ]
  },
  {
    id: "patti-smith-cumple-80-anos-efemeride",
    categoria: "Descubrir",
    fecha: "2026-12-28",
    titulo: "Patti Smith cumple 80 años: de Horses a Just Kids",
    placa: "Efeméride",
    placaDetalle: "Patti Smith cumple 80 años\nNació el 30/12/1946 en Chicago\nHorses (1975), su debut\nJust Kids, National Book Award 2010",
    bajada: "Patti Smith nació el 30 de diciembre de 1946 en Chicago. Repasamos su debut Horses, «Because the Night» y su obra como escritora.",
    imagen: "img/noticias/patti-smith-80-anos.jpg",
    credito: "Patti Smith en vivo. Foto: Instagram de Patti Smith (@thisispattismith).",
    encuadre: "center 30%",
    autor: "Indie Popular",
    cuerpo: [
      "Patti Smith cumple 80 años el miércoles 30 de diciembre. Nació en 1946 en Chicago, Illinois, y es una de las figuras que unieron la poesía con el rock de Nueva York de mediados de los setenta.",
      "Su primer disco, Horses, salió en 1975 con producción de John Cale. En 2025 cumplió 50 años y tuvo una reedición con temas inéditos y remasterizaciones.",
      "Su canción más conocida, «Because the Night», la escribió junto a Bruce Springsteen y fue el single de Easter, de 1978.",
      "Su obra como escritora pesa tanto como sus discos. Just Kids (2010), sus memorias sobre su juventud y su relación con el fotógrafo Robert Mapplethorpe, ganó el National Book Award de no ficción ese año. Después publicó M Train (2015), Year of the Monkey (2019) y Bread of Angels (2025).",
      "En 2007 entró al Salón de la Fama del Rock and Roll."
    ],
    fuentes: [
      { nombre: "Biography.com: Patti Smith", url: "https://www.biography.com/musicians/patti-smith" },
      { nombre: "Wikipedia: Patti Smith", url: "https://en.wikipedia.org/wiki/Patti_Smith" },
      { nombre: "NBC Bay Area: Patti Smith gana el National Book Award (2010)", url: "https://www.nbcbayarea.com/entertainment/music/NATL-Rocker-Patti-Smith-Wins-National-Book-Award-108906609.html" }
    ]
  },
  {
    id: "bandalos-chinos-origen-del-nombre-curiosidad",
    categoria: "Descubrir",
    fecha: "2026-12-28",
    titulo: "Bandalos Chinos: el nombre que salió de un error en un cartel",
    placa: "Curiosidad",
    placaDetalle: "Bandalos Chinos\nBéccar, 2009\nUn sonidista los presentó como «los chicos»\nY en el cartel quedó «Banda Los Chinos»",
    bajada: "En 2009, un sonidista los llamó «los chicos» y en el cartel salieron como «Banda Los Chinos». De ese error viene el nombre de Bandalos Chinos.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Bandalos Chinos se formó en 2009 en Béccar, en la zona norte del Gran Buenos Aires. Goyo Degano e Iñaki Colombo se conocían del colegio en San Fernando y tocaban juntos desde los 14 años.",
      "El nombre salió de un error en uno de sus primeros shows ese mismo año. El sonidista los presentó como «los chicos», alguien escuchó «los chinos» y en el cartel del evento quedaron anunciados como «Banda Los Chinos». Con el tiempo, las palabras se juntaron y quedó Bandalos Chinos.",
      "Hoy la banda la forman Goyo Degano, Iñaki y Salvador Colombo, Tomás y Matías Verduga y Nicolás Rodríguez del Pozo.",
      "Su discografía de estudio va de Bandalos Chinos (2012) a Vándalos (2025), pasando por BACH (2018), Paranoia Pop (2020) y El Big Blue (2022). BACH tuvo dos nominaciones en los Latin Grammy de 2019, una de ellas a Mejor Álbum de Música Alternativa."
    ],
    fuentes: [
      { nombre: "Ámbito: el curioso origen del nombre de Bandalos Chinos (19/2/2025)", url: "https://www.ambito.com/espectaculos/bandalos-chinos-el-curioso-origen-del-nombre-la-banda-que-marca-al-festival-buena-vibra-2025-n6114375" },
      { nombre: "Wikipedia: Bandalos Chinos", url: "https://en.wikipedia.org/wiki/Bandalos_Chinos" }
    ]
  },
  {
    id: "bestia-bebe-c-art-media-diciembre-2026-como-estuvo",
    categoria: "Noticias",
    fecha: "2026-12-23",
    titulo: "Bestia Bebé presentó Yendo rápido a ningún lugar en C Art Media: «Tremenda noche inmortal»",
    placa: "Bestia Bebé",
    placaDetalle: "Domingo 20 de diciembre · C Art Media\nPresentación de Yendo rápido a ningún lugar\nCinco invitados en el escenario\n«Tremenda noche inmortal»",
    bajada: "La banda presentó Yendo rápido a ningún lugar el domingo 20 en C Art Media y subió a cinco invitados al escenario.",
    imagen: "img/noticias/bestia-bebe-c-art-media-diciembre-2026-vivo.jpg",
    credito: "Bestia Bebé en C Art Media, 20/12/2026. Foto: Instagram de Bestia Bebé.",
    encuadre: "center 20%",
    autor: "Indie Popular",
    cuerpo: [
      "Bestia Bebé tocó el domingo 20 de diciembre en C Art Media, en Chacarita, donde presentó Yendo rápido a ningún lugar, su sexto disco. El sábado 26 vuelve a tocar en Matienzo, en un festival para ayudar a su amigo Mariano Neko.",
      "«Tremenda noche inmortal el domingo pasado en el C!», escribió la banda en sus redes al compartir las fotos del show. «Muchas gracias por venir y enloquecer junto a la Bestia Bebé».",
      "En la misma publicación agradeció a los invitados que subieron a tocar con ellos: @bouivilche, @floatincoffin, @ninasuarezb, @nicolandaok y @el_gran_simulador.",
      "Las fotos que acompañan esta nota son de la cuenta oficial de la banda."
    ],
    fuentes: [
      { nombre: "Instagram de Bestia Bebé", url: "https://www.instagram.com/bestiabebe/" },
      { nombre: "No Son Horas: Bestia Bebé lleva Yendo Rápido a Ningún Lugar a C Art Media", url: "https://nosonhoras.com.ar/bestia-bebe-c-art-media-diciembre-2026/" }
    ]
  },
  {
    id: "tobogan-andaluz-viaje-de-luz-completo-la-plata-caba-2026",
    categoria: "Noticias",
    fecha: "2026-12-16",
    titulo: "Tobogán Andaluz toca Viaje de Luz completo: 26/12 en La Plata y 30/12 en CABA",
    placa: "Viaje de Luz",
    placaDetalle: "Tobogán Andaluz toca Viaje de Luz completo\nSábado 26/12 · Pura Vida, La Plata\nMiércoles 30/12 · La Tangente, CABA\nInvitados: Rara",
    bajada: "Tobogán Andaluz toca entero Viaje de Luz, su disco de 2012, el 26/12 en Pura Vida (La Plata) y el 30/12 en La Tangente. Hay 200 entradas por show.",
    imagen: "img/noticias/tobogan-andaluz-nosoyhoax.jpg",
    credito: "Tobogán Andaluz. Foto: @nosoyhoax.",
    encuadre: "center 25%",
    galeria: ["img/noticias/tobogan-andaluz-viaje-de-luz-afiche.jpg", "img/noticias/tobogan-andaluz-viaje-de-luz-tapa.jpg"],
    creditoGaleria: "Afiche oficial de los dos conciertos y tapa de Viaje de Luz (2012).",
    autor: "Indie Popular",
    cuerpo: [
      "Tobogán Andaluz va a tocar íntegramente Viaje de Luz, su disco de 2012, de principio a fin y en vivo. Son dos conciertos: el sábado 26 de diciembre en Pura Vida (@puravidalaplata2008), en La Plata, y el miércoles 30 de diciembre en La Tangente (@la.tangente), en la Ciudad de Buenos Aires.",
      "«Un álbum que forma parte de nuestra historia y que merece una celebración a la altura», escribió la banda al anunciarlos. Además del disco completo, el show incluye algunas de las canciones de siempre, como un recorrido por distintos momentos del grupo.",
      "Las dos noches tienen como invitados a Rara (@rar__a), grupo de La Plata.",
      "Hay solo 200 entradas por show. Para La Plata quedan las últimas y se piden por mensaje privado a la banda. Para CABA se compran desde el link de la biografía de @tobogan_andaluz: el show 1 está agotado y el show 2 está a la venta."
    ],
    fuentes: [
      { nombre: "Instagram de Tobogán Andaluz: anuncio de los conciertos de Viaje de Luz", url: "https://www.instagram.com/tobogan_andaluz/" }
    ]
  },
  {
    id: "primavera-sound-buenos-aires-2026-cobertura",
    categoria: "Noticias",
    fecha: "2026-12-10",
    titulo: "Primavera Sound Buenos Aires 2026: así fueron los dos días en el Club Ciudad",
    placa: "Primavera Sound",
    placaDetalle: "Sábado 28 y domingo 29 de noviembre\nClub Ciudad, Núñez\nGorillaz · The Strokes\nJaime Sin Tierra · Fin del Mundo\nFotos: Indie Popular",
    bajada: "Indie Popular cubrió las dos jornadas del festival: el regreso de Jaime Sin Tierra, Fin del Mundo, Gorillaz con Trueno y Bizarrap, Santiago Motorizado y el cierre de The Strokes, con su lista completa.",
    imagen: "img/noticias/primavera-2026-fin-del-mundo.jpg",
    encuadre: "center 40%",
    credito: "Fin del Mundo en el Primavera Sound, domingo 29 de noviembre. Foto: Matías Silva / Indie Popular.",
    galeria: ["img/noticias/primavera-2026-fin-del-mundo-2.jpg", "img/noticias/primavera-2026-jaime-sin-tierra.jpg", "img/noticias/primavera-2026-jaime-sin-tierra-2.jpg"],
    creditoGaleria: "Fin del Mundo y Jaime Sin Tierra en el Primavera Sound Buenos Aires 2026. Fotos: Matías Silva / Indie Popular.",
    autor: "Indie Popular",
    cuerpo: [
      "El Primavera Sound Buenos Aires 2026 se hizo el sábado 28 y el domingo 29 de noviembre en el Club Ciudad de Buenos Aires, en Núñez, con tres escenarios y Gorillaz y The Strokes como cabezas de cartel. Indie Popular estuvo las dos jornadas: estas son las fotos de Matías Silva y lo que pasó en cada día.",
      "Sábado 28. Jaime Sin Tierra, cuyo regreso fue uno de los anuncios del cartel, tocó a las 19 en el escenario Barcelona. Ese día tocaron, entre otros, El Nota, Marilina Bertoldi (con Juliana Gattas como invitada), CMAT y Yung Lean.",
      "Gorillaz cerró la jornada: salió a las 21:25 al escenario principal y tuvo como invitados a Bizarrap, que tocó los teclados en una versión breve de «Orange County», y a Trueno, que participa de «The Manifesto» en The Mountain. Fue la primera vez que la banda presentó en el país canciones de ese disco. Hubo un bloque de Demon Days, con «DARE», «Dirty Harry» y «Feel Good Inc.», y el cierre fue con «Clint Eastwood».",
      "Domingo 29. Fin del Mundo, el cuarteto de post-rock y shoegaze, llegó al festival después de su cuarta gira por Europa. Santiago Motorizado salió al escenario Heineken poco antes de las 17, abrió con «Soy rebelde», de Jeanette, y tuvo como invitado al escritor Fabián Casas en la guitarra eléctrica de «Mil derrotas». Ese día también tocaron Juana Molina y Courtney Barnett.",
      "The Strokes cerró el festival en el escenario Primavera con 19 canciones. La lista, registrada por Indie Popular en el show: «Last Nite», «The Adults Are Talking», «Juicebox», «Lonely in the Future», «Hard to Explain», «Automatic Stop», «New York City Cops», «Going Shopping», «Reptilia», «Someday», «Under Control», «Dine N' Dash», «Take It or Leave It», «Tyrants of the Mellow Moon», «Heart in a Cage», «Going to Babble On» y «You Only Live Once». En los bises sonaron «Ode to the Mets» y, para cerrar, «Selfless».",
      "Cinco de esas canciones son de Is This It: «Last Nite», «Hard to Explain», «New York City Cops», «Someday» y «Take It or Leave It». «New York City Cops» es la que quedó afuera de la edición estadounidense del disco.",
      "Lo próximo de Santiago es con Él Mató a un Policía Motorizado: el 15 y el 16 de diciembre en C Art Media y el 19 en el Hipódromo de La Plata, a las 21."
    ],
    fuentes: [
      { nombre: "Time Out Buenos Aires: guía del festival", url: "https://www.timeout.com/es/buenos-aires/primavera-sound-buenos-aires-2026-musica" },
      { nombre: "Billboard Argentina", url: "https://billboard.ar/shows/gorillaz-bizarrap-y-trueno-protagonistas-de-la-primera-jornada-de-primavera-sound-buenos-aires/" },
      { nombre: "Ámbito", url: "https://www.ambito.com/espectaculos/primavera-sound-buenos-aires-una-primera-jornada-lujo-grandes-shows-y-el-universo-gorillaz-n6350472" },
      { nombre: "La Gaceta", url: "https://www.lagaceta.com.ar/nota/1164827/espectaculos/gorillaz-sorprendio-primavera-sound-mezcla-inesperada-junto-bizarrap-trueno.html" },
      { nombre: "La Nación", url: "https://www.lanacion.com.ar/espectaculos/personajes/primavera-sound-2026-una-tarde-de-calor-protagonismo-femenino-y-la-expectativa-por-the-strokes-nid29112026/" },
      { nombre: "Rolling Stone en Español", url: "https://es.rollingstone.com/arg-primavera-sound-buenos-aires-dia-ii-algo-nuevo-bajo-el-sol-esperando-a-the-strokes/" }
    ]
  },
  {
    id: "bestia-bebe-festival-lo-quiero-mucho-a-ese-muchacho-matienzo-2026",
    categoria: "Agenda",
    fecha: "2026-12-23",
    titulo: "Bestia Bebé toca este sábado en Matienzo en un festival para ayudar a Mariano Neko",
    placa: "Lo quiero mucho a ese muchacho",
    placaDetalle: "Bestia Bebé · Ex-Colorado · Chocrones\nSábado 26 de diciembre · 21 h\nClub Cultural Matienzo\nEntradas: $10.000",
    bajada: "El festival «Lo quiero mucho a ese muchacho» es el sábado 26 a las 21 en Matienzo, con Ex-Colorado y Chocrones. Entradas a $10.000.",
    imagen: "img/noticias/bestia-bebe-festival-matienzo-2026.jpg",
    credito: "Bestia Bebé. Fotos: @charlieriobueno y @norber.ayala.",
    encuadre: "center 25%",
    autor: "Indie Popular",
    cuerpo: [
      "Seis días después de su show en C Art Media, Bestia Bebé vuelve a tocar: el sábado 26 de diciembre a las 21 encabeza el festival «Lo quiero mucho a ese muchacho» en el Club Cultural Matienzo (Juan B. Justo 2959), para ayudar a su amigo Mariano Neko.",
      "Completan la fecha Ex-Colorado y Chocrones.",
      "Las entradas cuestan $10.000 y se compran en la página de Matienzo."
    ],
    fuentes: [
      { nombre: "El Tesoro: Festival Lo quiero mucho a ese muchacho (Instagram)", url: "https://www.instagram.com/eltesororevista/" },
      { nombre: "Instagram de Bestia Bebé", url: "https://www.instagram.com/bestiabebe/" }
    ]
  },
  {
    id: "bestia-bebe-c-art-media-domingo-20-diciembre-2026-entradas",
    categoria: "Noticias",
    fecha: "2026-12-16",
    titulo: "Bestia Bebé toca este domingo en C Art Media: horario, entradas y cómo llega",
    placa: "Bestia Bebé",
    placaDetalle: "Yendo Rápido a Ningún Lugar\nDomingo 20 de diciembre · 19 h\nC Art Media, Chacarita\nPrimeras tandas agotadas",
    bajada: "Bestia Bebé toca el domingo 20 a las 19 en C Art Media. Las dos primeras tandas de entradas ya se agotaron y quedan las de $30.000.",
    imagen: "img/noticias/bestia-bebe-yendo-rapido-tapa.jpg",
    credito: "Tapa de Yendo Rápido a Ningún Lugar (Primavera Labels / Laptra, 2026). Imagen: Instagram oficial de Bestia Bebé.",
    galeria: ["img/noticias/bestia-bebe-afiche-c-art-media-2026.jpg"],
    creditoGaleria: "Afiche del show en C Art Media. Diseño: @juandelvalencia_.",
    autor: "Indie Popular",
    cuerpo: [
      "Bestia Bebé toca este domingo 20 de diciembre a las 19 en el Complejo C Art Media (Av. Corrientes 6271, Chacarita). Es la presentación porteña de Yendo Rápido a Ningún Lugar, su sexto disco de estudio, que salió el 15 de mayo por Primavera Labels y Discos Laptra. Según la banda, el show es apto para todo público.",
      "Las entradas se venden por Passline. Según la boletería, al miércoles 16 ya estaban agotadas las dos primeras tandas (la general de $25.000 y la promoción de dos entradas por $40.000); quedan la general a $30.000 y la promoción de dos por $50.000, más cargos de servicio. La página no anuncia bandas invitadas.",
      "El disco tiene diez canciones y lo produjo Felipe Quintans, hermano de Tom, en el estudio Resto del Mundo. En una entrevista con DOD Magazine, Tom contó que hasta este disco grababa las maquetas con el teléfono, y que con una computadora nueva empezó a sumar samples, baterías y teclados. También dijo que el título funciona como una invitación a disfrutar el día a día. En una de las canciones canta Diego Ibáñez, de Carolina Durante, que grabó sus voces en un solo día.",
      "La banda llega después de un año con mucho movimiento afuera: entre mayo y junio hizo una gira por España que incluyó el Primavera Sound de Barcelona y el de Oporto, y ya está confirmada en el SanSan Festival 2027 de Benicàssim, del 25 al 27 de marzo, junto a Él Mató a un Policía Motorizado."
    ],
    fuentes: [
      { nombre: "Instagram oficial de Bestia Bebé", url: "https://www.instagram.com/bestiabebe/" },
      { nombre: "Passline: Bestia Bebé presenta Yendo Rápido a Ningún Lugar", url: "https://passline.com/eventos/bestia-bebe-presenta-yendo-rapido-a-ningun-lugar-569793" },
      { nombre: "Discos Laptra: Bestia Bebé despide el año en C Art Media", url: "https://laptra.substack.com/p/bestia-bebe-despide-el-ano-en-el" },
      { nombre: "No Son Horas: Bestia Bebé lleva Yendo Rápido a Ningún Lugar a C Art Media", url: "https://nosonhoras.com.ar/bestia-bebe-c-art-media-diciembre-2026/" },
      { nombre: "DOD Magazine: entrevista a Bestia Bebé (18/05/2026)", url: "https://www.dodmagazine.es/entrevista-bestia-bebe-2026/" },
      { nombre: "Indie Popular: Él Mató y Bestia Bebé en el SanSan Festival 2027", url: "https://indiepopular.com/notas/el-mato-bestia-bebe-sansan-festival-benicassim-2027/" }
    ]
  },
  {
    id: "el-mato-hipodromo-la-plata-show-95-2026",
    categoria: "Noticias",
    fecha: "2026-12-10",
    titulo: "Él Mató a un Policía Motorizado toca por 95.ª vez en La Plata: el sábado 19 en el Hipódromo",
    placa: "Él Mató en La Plata",
    placaDetalle: "Sábado 19 de diciembre, 21 h\nHipódromo de La Plata\nCiclo Noches Capitales\nSu show 95 en la ciudad",
    bajada: "La banda repasó sus 94 shows en La Plata, desde el CC Estación Provincial en 2003 hasta el cumpleaños de la ciudad, antes de tocar el 19 en el Hipódromo.",
    imagen: "img/noticias/el-mato-la-plata-2026.jpg",
    encuadre: "center 35%",
    credito: "Él Mató a un Policía Motorizado. Foto: Instagram oficial de la banda.",
    autor: "Indie Popular",
    cuerpo: [
      "Él Mató a un Policía Motorizado toca el sábado 19 de diciembre a las 21 en el Hipódromo de La Plata, dentro del ciclo Noches Capitales. Según contó la propia banda en sus redes, va a ser su show número 95 en la ciudad.",
      "La primera vez fue el 21 de noviembre de 2003 en el Centro Cultural Estación Provincial. Ocho días después, el 29 de noviembre, tocaron en el playón de la parte de atrás de la Municipalidad, junto a Telephone y Sin Futuro.",
      "El año pasado volvieron a ese edificio, pero del otro lado: tocaron frente a la Municipalidad en el cumpleaños de La Plata, para más de 100 mil personas, según la banda.",
      "Antes de La Plata, Él Mató tiene dos fechas en C Art Media, en Chacarita, el martes 15 y el miércoles 16 de diciembre."
    ],
    fuentes: [
      { nombre: "Instagram oficial de Él Mató a un Policía Motorizado", url: "https://www.instagram.com/elmatoaunpoliciamotorizado/" }
    ]
  },
  {
    id: "agenda-fin-de-semana-25-26-27-diciembre-2026",
    categoria: "Agenda",
    fecha: "2026-12-25",
    titulo: "Agenda del fin de semana: Bestia Bebé en Matienzo, Tobogán Andaluz, Las Ligas Menores y Boom Boom Kid",
    placa: "Agenda del finde",
    placaDetalle: "Viernes 25: Boom Boom Kid en Groove\nSábado 26: Bestia Bebé en Matienzo\nSábado 26: Tobogán Andaluz en La Plata\nDomingo 27: Estelares en La Trastienda",
    bajada: "Del viernes 25 al domingo 27: Boom Boom Kid en Groove, el festival de Bestia Bebé en Matienzo, Tobogán Andaluz en La Plata y una fecha en San Miguel.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Viernes 25. Boom Boom Kid toca su show de Navidad en Groove (Av. Santa Fe 4389, Palermo), a las 19 según el afiche de la sala. A la misma hora, Devanea estrena IVISCERAL, su cuarto disco, en su canal de YouTube.",
      "Sábado 26. Bestia Bebé encabeza el festival «Lo quiero mucho a ese muchacho» en el Club Cultural Matienzo (Juan B. Justo 2959), a las 21, para ayudar a su amigo Mariano Neko; tocan también Ex-Colorado y Chocrones. En La Plata, Tobogán Andaluz toca entero Viaje de Luz en Pura Vida, con Rara como invitada.",
      "Sábado 26, también. Las Ligas Menores tocan en el Festival Pardo, en Humboldt (Niceto Vega 5510), y Barbi Recanati comparte fecha con Paula Trama en Niceto Club, las dos a las 21. A las 19, Cursi No Muere, Portland y Losa Radiante se presentan en La Cultura del Barrio, en Villa Crespo, y a las 20 Juan Carlos Baglietto y Lito Vitale tocan en el Auditorio Belgrano.",
      "Domingo 27. Estelares toca a las 21 en La Trastienda (Balcarce 460).",
      "En San Miguel y alrededores. El sábado 26 a las 21 tocan Los Peligros, Japón y Christian Vaca, y musicaliza La Amistad Sonora. La entrada cuesta $5.000 y la dirección se pide por mensaje."
    ],
    fuentes: [
      { nombre: "Indie Hoy: agenda de recitales del fin de semana (23/12/2026)", url: "https://indiehoy.com/recitales/agenda-recitales-este-fin-de-semana-buenos-aires/" },
      { nombre: "Instagram de Bestia Bebé", url: "https://www.instagram.com/bestiabebe/" },
      { nombre: "Instagram de Tobogán Andaluz", url: "https://www.instagram.com/tobogan_andaluz/" }
    ]
  },
  {
    id: "107-faunos-discografia-ordenada-segun-indie-popular",
    categoria: "Descubrir",
    fecha: "2026-12-25",
    titulo: "107 Faunos: sus seis discos ordenados, según Indie Popular",
    placa: "Discografía",
    placaDetalle: "107 Faunos\nSeis discos de estudio, de 2008 a 2024\nDe Laptra a Primavera Labels\nEl orden, según Indie Popular",
    bajada: "De 107 Faunos (2008) a Vandalismo comparado (2024): los seis discos de estudio de la banda platense, ordenados según Indie Popular.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "107 Faunos se formó en La Plata en 2006 y hoy la integran Javier y Félix Sisti Ripoll, Mora Sánchez Viamonte, Juan Pablo Bava y Felipe Quintans. Este es nuestro orden de sus seis discos de estudio: es una elección de Indie Popular, no un ranking de ventas ni de reproducciones.",
      "1. Últimos días del tren fantasma (2014). Salió por Discos Laptra y tiene «Por ir a comprar», la canción que después versionaron Los Planetas.",
      "2. El ataque suave (2020). Se publicó primero en digital; la edición europea y el vinilo los sacó Primavera Labels.",
      "3. Madura el dulce fruto (2018). El CD lo editó Laptra.",
      "4. 107 Faunos (2008). El debut, también por Discos Laptra, el sello que la banda comparte con Él Mató a un Policía Motorizado y Bestia Bebé.",
      "5. Creo que te amo (2010). El disco se adaptó como musical y se proyectó en el BAFICI de 2011.",
      "6. Vandalismo comparado (2024). El más reciente, con la participación de J, de Los Planetas. Ese mismo año, 107 Faunos abrió los shows de Pavement en Argentina."
    ],
    fuentes: [
      { nombre: "Wikipedia: 107 Faunos", url: "https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/107_Faunos" },
      { nombre: "Rock.com.ar: 107 Faunos", url: "https://rock.com.ar/artistas/107-faunos" }
    ]
  },
  {
    id: "rolling-stone-argentina-10-mejores-discos-argentinos-2026",
    categoria: "Noticias",
    fecha: "2026-12-23",
    titulo: "Rolling Stone Argentina eligió los 10 mejores discos argentinos de 2026",
    placa: "Lo mejor de 2026",
    placaDetalle: "Rolling Stone Argentina\n1. BOM · 2. Trueno · 3. Dillom\n4. Feli Colina · 5. Camionero\nUsted Señalemelo, 7.º",
    bajada: "BOM, de Lali y Miranda!, encabeza la lista. Trueno, Dillom, Feli Colina y Camionero completan los cinco primeros puestos.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Rolling Stone Argentina publicó el 18 de diciembre su lista de los 10 mejores discos argentinos de 2026. El primer puesto es para BOM, el disco que Lali y Miranda! grabaron juntos: nació como EP y terminó con diez canciones de electro-pop con house y synth-pop.",
      "Segundo quedó TURR4ZO, el cuarto álbum de Trueno, que a principios de mes también había entrado en la lista de los 100 mejores discos del año de Rolling Stone de Estados Unidos. Tercero, La nueva violencia, de Dillom, y cuarto, La otra mejilla, de Feli Colina, producido junto a Nan Q.",
      "En el quinto puesto está Pruebas de contacto, el tercer disco de Camionero. Más abajo aparecen Hijo del país, de Broke Carrey (6.º); Términos & condiciones, de Usted Señalemelo (7.º); Ictus, de Orión XL (8.º); La favorita de Dios, de Zé Pequeña (9.º), y la edición en vinilo de En vivo Tandil 2016, del Indio Solari y los Fundamentalistas del Aire Acondicionado (10.º).",
      "Camionero tocó el sábado 19 en Ferro, y Usted Señalemelo será uno de los teloneros de Foo Fighters en River, el 25 de febrero."
    ],
    fuentes: [
      { nombre: "Rolling Stone Argentina: los 10 mejores discos argentinos de 2026 (18/12/2026)", url: "https://es.rollingstone.com/arg-los-10-mejores-discos-argentinos-de-2026/" }
    ]
  },
  {
    id: "run-the-jewels-3-cumple-10-anos-efemeride",
    categoria: "Descubrir",
    fecha: "2026-12-23",
    titulo: "Run the Jewels 3 cumple 10 años: el disco que llegó tres semanas antes, en Nochebuena",
    placa: "Efeméride",
    placaDetalle: "Run the Jewels 3\n24 de diciembre de 2016\nDescarga gratis, tres semanas antes\n10 años",
    bajada: "El 24 de diciembre de 2016, Killer Mike y El-P liberaron gratis RTJ3 en su web. La fecha anunciada era el 13 de enero de 2017.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "El 24 de diciembre de 2016, a la noche, Run the Jewels subió su tercer disco a su página web como descarga gratuita. La salida estaba anunciada para el 13 de enero de 2017: el dúo de Killer Mike y El-P lo adelantó tres semanas y lo dejó como regalo de Navidad. La edición en CD y vinilo salió en la fecha original.",
      "El disco tiene 14 canciones, todas producidas por El-P, y lo editaron ellos mismos, a través de su sello Run the Jewels, Inc. con RBC Records. Antes habían salido tres adelantos: «Talk to Me», «2100», con Boots, y «Legend Has It».",
      "Entre los invitados están Danny Brown, Trina, Joi, Tunde Adebimpe, de TV on the Radio, y el saxofonista Kamasi Washington. Zack de la Rocha, de Rage Against the Machine, canta en «Kill Your Masters», aunque no figura en los créditos.",
      "En Estados Unidos, RTJ3 llegó al puesto 13 del Billboard 200 y al primero de la lista de álbumes de R&B y hip-hop."
    ],
    fuentes: [
      { nombre: "Wikipedia: Run the Jewels 3", url: "https://en.wikipedia.org/wiki/Run_the_Jewels_3" },
      { nombre: "The Line of Best Fit: Run the Jewels drop RTJ3 three weeks early (25/12/2016)", url: "https://thelineofbestfit.com/news/latest-news/its-a-christmas-miracle-run-the-jewels-drop-rtj3-three-weeks-early" },
      { nombre: "Hypebeast: Run the Jewels releasing RTJ3 early (12/2016)", url: "https://hypebeast.com/2016/12/run-the-jewels-rtj3" }
    ]
  },
  {
    id: "las-sombras-cosas-que-no-sabias",
    categoria: "Descubrir",
    fecha: "2026-12-23",
    titulo: "Cinco cosas que no sabías de Las Sombras",
    placa: "Cosas que no sabías",
    placaDetalle: "Las Sombras\nDe La Pampa a Buenos Aires\nCrudo, grabado en vivo con Mario Breuer\nTocaron un disco antes de que saliera",
    bajada: "De La Pampa a la lista de Rolling Stone de EE. UU.: un disco grabado en vivo con Mario Breuer y otro que tocaron en Niceto antes de editarlo.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "1. Son de La Pampa. Manuel Fernández Pérez, Julián «Lulo» Pico, Mauro López y Nicolás Lippoli armaron la banda allá y después se instalaron en Buenos Aires. Ellos mismos dicen que la energía en el escenario es lo que los define como pampeanos.",
      "2. Su segundo disco se grabó en vivo. Crudo (2018) se registró tocando juntos en el estudio, con Mario Breuer como productor. Breuer los había visto en el festival Music Wins, y el consejo que les dejó fue «fomentar la autocrítica».",
      "3. Tocaron un disco entero antes de que existiera. En 2019 presentaron en vivo las canciones de El club de los nostálgicos en Niceto, cuando el disco todavía no había salido. Ese show se subió a YouTube durante la pandemia, y el disco, demorado por la segunda cuarentena, salió en 2022 con producción de Norman McLoughlin.",
      "4. En cuarentena grababan todos los sábados, con la meta de tener un demo nuevo por semana. En esos meses también filmaron un mediometraje, El precio de la canción, en Niceto y en Exiles Records.",
      "5. Rolling Stone de Estados Unidos los llamó «la nueva vanguardia del rock argentino». La banda contó que el título la tomó por sorpresa. En marzo de 2027 tocan en Lollapalooza Argentina, el viernes 12."
    ],
    fuentes: [
      { nombre: "Rolling Stone (EE. UU.): Las Sombras Are the New Vanguard of Argentine Rock", url: "https://www.rollingstone.com/music/music-features/las-sombras-argentina-interview-1109499/" },
      { nombre: "Indie Hoy: entrevista a Las Sombras (9/8/2022)", url: "https://indiehoy.com/entrevistas/las-sombras-nuestra-energia-arriba-del-escenario-es-lo-que-nos-define-como-pampeanos" }
    ]
  },
  {
    id: "mar-del-pop-2027-brewhouse-puerto-mar-del-plata",
    categoria: "Noticias",
    fecha: "2026-12-21",
    titulo: "Mar del Pop 2027 anunció su grilla: Wild Nothing, Boy With Apple, Buenos Vampiros y Leo García",
    placa: "Mar del Pop 2027",
    placaDetalle: "12 y 13 de febrero de 2027\nBrewhouse Puerto, Mar del Plata\nWild Nothing · Boy With Apple · Buenos Vampiros · Leo García\nEntradas: CultuTickets",
    bajada: "Mar del Pop vuelve el 12 y 13 de febrero de 2027 a Brewhouse Puerto, en Mar del Plata, con Wild Nothing, Boy With Apple, Buenos Vampiros y Leo García.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Mar del Pop anunció la grilla de su edición 16, que se hace el viernes 12 y el sábado 13 de febrero de 2027 en Brewhouse Puerto, en Mar del Plata. Los invitados internacionales son Wild Nothing y Boy With Apple. La grilla todavía no está dividida por día.",
      "Completan el lineup Buenos Vampiros, Carca, Miss Lupe, Marttein, Marchitorial, El Nota, Leo García, Juana Rozas, La Grecia, Loquero, Lisa María, Nina Suárez, Audioperú, Ze Pequeña, Este Verano No Fui A La Playa, Ubika, Pezcuis, Bautibit, Gilda Manson, Las Mala Chiken, Dinorah y María Torpe, más los sets de DJ Romina Lee y DJ Rorro.",
      "Las entradas se venden por CultuTickets. La primera tanda se agotó y ya está a la venta la segunda. El domingo 14 hay un sideshow gratis en Club TRI para quienes tengan entrada del festival, con Tomates en Verano y dos bandas sorpresa.",
      "El festival lo organizan Casa del Puente Discos y Brewhouse Puerto. Antes de Mar del Plata, Wild Nothing, Boy With Apple y Este Verano No Fui A La Playa tocan juntos el jueves 11 de febrero en Niceto Club."
    ],
    fuentes: [
      { nombre: "Indie Hoy: Mar del Pop 2027 anuncia su lineup", url: "https://indiehoy.com/recitales/mar-del-pop-2027-anuncia-su-lineup/" },
      { nombre: "La Capital de Mar del Plata: Mar del Pop 2027", url: "https://www.lacapitalmdp.com/invitados-internacionales-figuras-nacionales-y-referentes-locales-en-mar-del-pop-2027/" },
      { nombre: "CultuTickets", url: "https://cultutickets.com/MARDELPOP-2027-EARLY-BIRD/" }
    ]
  },
  {
    id: "lanzamientos-de-la-semana-21-diciembre-2026",
    categoria: "Noticias",
    fecha: "2026-12-21",
    titulo: "Lanzamientos de la semana: Phoebe Bridgers, Koino Yokan, Nenagenix y Zenón Pereyra",
    placa: "Lanzamientos",
    placaDetalle: "Phoebe Bridgers · Lost Demos\nKoino Yokan · Todo está pasando ahora\nNenagenix · Correr con tijeras\nZenón Pereyra · Me hago cargo\nLa Chancha Muda · A la luz del candil",
    bajada: "Los discos y canciones de la semana: las demos de Phoebe Bridgers, el cuarto disco de Koino Yokan y la vuelta de Nenagenix.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Phoebe Bridgers, Lost Demos. El miércoles 16 subió a las plataformas 47 grabaciones (unos 57 minutos) con versiones tempranas, descartes y arreglos alternativos de las canciones de Lost Weekend, su tercer disco solista. Las demos aparecieron primero en pendrives que el público encontró en su show del 10 de diciembre en Berlín, en una gira en la que los teléfonos quedan guardados en bolsas cerradas.",
      "Koino Yokan, Todo está pasando ahora. Es su cuarto disco de estudio: un trabajo de pop con influencias del rock de los setenta y los ochenta, con varias colaboraciones.",
      "Nenagenix, «Correr con tijeras». La banda volvió con su primera canción nueva en tres años: un tema de casi seis minutos, con un sonido más abierto que el de sus discos anteriores.",
      "Zenón Pereyra, «Me hago cargo». Es el segundo adelanto de su cuarto disco, que sale en 2027: rock con ecos de los dos mil.",
      "La Chancha Muda, A la luz del candil. Un disco en vivo y acústico que repasa canciones de toda su carrera, grabado en shows de julio y octubre de 2026.",
      "Y lo que viene: el viernes 25, a las 19, Devanea estrena IVISCERAL, su cuarto disco, en su canal de YouTube."
    ],
    fuentes: [
      { nombre: "NME: Phoebe Bridgers publica oficialmente Lost Demos", url: "https://www.nme.com/news/music/phoebe-bridgers-officially-releases-lost-demos-3979051" },
      { nombre: "El Destape: los lanzamientos musicales de la semana (18/12/2026)", url: "http://www.eldestapeweb.com/cultura/zenon-pereyra-koino-yokan-lanzamientos-musicales-escuchar-esta-semana-20261218090036" },
      { nombre: "Instagram de Devanea", url: "https://www.instagram.com/devaneaoficial/" }
    ]
  },
  {
    id: "el-mato-hipodromo-la-plata-noches-capitales-2026-como-estuvo",
    categoria: "Noticias",
    fecha: "2026-12-21",
    titulo: "Él Mató en el Hipódromo de La Plata: cómo estuvo el cierre de Noches Capitales",
    placa: "Cómo estuvo",
    placaDetalle: "Él Mató a un Policía Motorizado\nSábado 19 de diciembre · Hipódromo de La Plata\n25 canciones\nCierre de Noches Capitales 2026",
    bajada: "Él Mató cerró el año y el ciclo Noches Capitales en el Hipódromo de La Plata, con 25 canciones y dos temas navideños en la lista.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Él Mató a un Policía Motorizado tocó el sábado 19 de diciembre en el Hipódromo de La Plata (44 y 115), en su ciudad. Fue su último show del año y la décima y última fecha de Noches Capitales 2026. Abrieron Mora y los Metegoles y Kid Marki.",
      "Según la lista que publicó Vive La Plata, tocaron 25 canciones. Arrancaron con «Provincia de Buenos Aires» y «Chica rutera» y, como en C Art Media, repasaron el EP Un millón de euros: «Amigo piedra», «Un millón de euros», «El rey de la TV» y «Vienen bajando».",
      "La fecha navideña se notó en la lista: sonaron «Navidad de reserva», del EP de 2005, y «El héroe de la Navidad». También pasaron «La cobra», «La noche eterna», «Diamante roto», «Más o menos bien», «Terrorismo», «Medalla de oro», «Sábado», «El tesoro», «Yoni B», «Excalibur», «El mundo extraño», «Ahora imagino», «Lenguas de fuego» y «El magnetismo».",
      "El cierre fue con «Fuego», «Chica de oro» y «Mi próximo movimiento». Con La Plata, la banda terminó una serie de tres shows de fin de año que empezó el 15 y el 16 en C Art Media."
    ],
    fuentes: [
      { nombre: "Vive La Plata: Él Mató cerró Noches Capitales 2026 en el Hipódromo (20/12/2026)", url: "https://vivelaplata.com.ar/el-mato-a-un-policia-motorizado-cerro-noches-capitales-2026-con-un-show-en-el-hipodromo-de-la-plata/" },
      { nombre: "El Día: Él Mató le pone el broche final a Noches Capitales 2026", url: "https://www.eldia.com/espectaculos/el-mato-a-un-policia-motorizado-le-pone-el-broche-final-a-noches-capitales-2026-espectaculos_1797627644" }
    ]
  },
  {
    id: "discos-argentinos-que-cumplieron-20-anos-en-2026",
    categoria: "Descubrir",
    fecha: "2026-12-21",
    titulo: "Cuatro discos argentinos que cumplieron 20 años en 2026",
    placa: "20 años",
    placaDetalle: "Gustavo Cerati · Ahí vamos\nLos Natas · El hombre montaña\nÉl Mató · Un millón de euros\nLa Renga · Truenotierra",
    bajada: "Cerati, Los Natas, Él Mató y La Renga: cuatro discos de 2006 que llegaron a los 20 años este año.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Gustavo Cerati, Ahí vamos (4 de abril de 2006). Lo produjo con Tweety González, lo grabó en Buenos Aires a fines de 2005 y marcó su vuelta a las guitarras. Ganó el Latin Grammy al mejor álbum vocal de rock solista, y «Crimen» se llevó el de mejor canción de rock. El título sale de una frase que Cerati repetía durante las sesiones. Para los 20 años tuvo una reedición remasterizada.",
      "Los Natas, El hombre montaña (8 de agosto de 2006). La banda lo grabó y mezcló en Abasto Studio, con la producción de Billy Anderson, y lo editó Small Stone. Tiene once temas, entre ellos «El bolsero», «Humo negro del Vaticano» y «El ciervo».",
      "Él Mató a un Policía Motorizado, Un millón de euros (2006). Es el EP del medio de la trilogía que la banda armó entre 2005 y 2008, con «Chica rutera», «Amigo piedra», «El rey de la TV italiana» y «Lenguas de fuego en el cielo». En diciembre lo tocaron completo en C Art Media, y en 2016 tuvo su disco homenaje, Chicas ruteras.",
      "La Renga, Truenotierra (diciembre de 2006). Un disco doble que la banda editó con su propio sello, La Renga Discos, con canciones como «Ruta 40», «El monstruo que crece», «Montaña roja» y «Neuronas abrazadas»."
    ],
    fuentes: [
      { nombre: "Wikipedia: Ahí vamos", url: "https://en.wikipedia.org/wiki/Ah%C3%AD_vamos" },
      { nombre: "La Tercera: los 20 años de Ahí vamos se celebran con reedición", url: "https://www.latercera.com/culto/noticia/gustavo-cerati-y-el-regreso-a-las-guitarras-los-20-anos-de-ahi-vamos-se-celebran-con-reedicion/" },
      { nombre: "Small Stone (Bandcamp): El hombre montaña", url: "https://smallstone.bandcamp.com/album/el-hombre-montana" },
      { nombre: "Wikipedia: Los Natas", url: "https://en.wikipedia.org/wiki/Los_Natas" },
      { nombre: "Wikipedia: Él Mató a un Policía Motorizado", url: "https://en.wikipedia.org/wiki/%C3%89l_Mat%C3%B3_a_un_Polic%C3%ADa_Motorizado" },
      { nombre: "Capital 24: la trilogía de EP de Él Mató", url: "https://capital24.com.ar/contenido/16483/el-mato-vuelve-a-casa-y-el-ultimo-coro-es-platense" },
      { nombre: "Rock.com.ar: Truenotierra", url: "https://rock.com.ar/discos/truenotierra-la-renga/" },
      { nombre: "Discogs: Truenotierra (La Renga Discos, 2006)", url: "https://www.discogs.com/release/4390318-La-Renga-Truenotierra" }
    ]
  },
  {
    id: "agenda-fin-de-semana-18-19-20-diciembre-2026",
    categoria: "Agenda",
    fecha: "2026-12-18",
    titulo: "Agenda del finde: Él Mató en La Plata, Bestia Bebé, Saramalacara y la escena de San Miguel",
    placa: "Agenda del finde",
    placaDetalle: "Vie 18: Saramalacara · Raíces · SIX Bar\nSáb 19: Él Mató en La Plata · Sara Hebe · ILA\nDom 20: Bestia Bebé en C Art Media",
    bajada: "Los recitales recomendados del viernes 18 al domingo 20 de diciembre, con Él Mató en La Plata, Bestia Bebé y tres fechas en San Miguel.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Viernes 18 de diciembre. Saramalacara cierra el Mataderos World Tour con La ejecución pública, a las 21 h en el Estadio Obras Sanitarias (Av. del Libertador 7395). También tocan Zoe Gotusso en el Teatro Coliseo y Los Totora en la Ciudad Cultural Konex.",
      "Sábado 19 de diciembre. Él Mató a un Policía Motorizado toca a las 21 h en el Hipódromo de La Plata, en el ciclo Noches Capitales: es la última de sus tres fechas de fin de año. En Niceto Club, Sara Hebe presenta Negocionismo a las 20 h (+18), y en Niceto Humboldt toca Hojas por el Barrio. Camionero se presenta en el microestadio de Ferro y Six Sex, en C Art Media.",
      "Domingo 20 de diciembre. Bestia Bebé presenta Yendo Rápido a Ningún Lugar a las 19 h en C Art Media (Av. Corrientes 6271). Es apto para todo público.",
      "En San Miguel y alrededores. El viernes 18 hay dos fechas: Jóvenes Pordioseros toca a las 21 h en SIX Bar, y el Centro Cultural Raíces (Sarmiento 1810) hace su cierre de año con Undiezenresaca, tributo a Divididos, y Devanea, también a las 21 h. El sábado 19, Candombeatles (con Willy Pérez y Gustavo Suárez) y Fernando Suárez tocan a las 21 h en ILA (Muñoz 1479), con entrada libre y a la gorra.",
      "Los horarios son los que informaron los artistas, las salas y la agenda de Que La Pases Lindo. Para las fechas sin hora, conviene confirmarla con cada sala. Todas las fechas están en nuestra agenda de recitales."
    ],
    fuentes: [
      { nombre: "Que La Pases Lindo: recitales de diciembre 2026 en Buenos Aires", url: "https://entradas.quelapaseslindo.com.ar/recitales-diciembre-buenos-aires/" },
      { nombre: "El Destape: Él Mató en C Art Media y la fecha de La Plata", url: "http://www.eldestapeweb.com/cultura/mato-policia-motorizado-hizo-delirar-c-art-media-colmado-clasicos-pogo-celebracion-especial-20261217153233" },
      { nombre: "Instagram del Centro Cultural Raíces", url: "https://www.instagram.com/raices_centro_cultural/" },
      { nombre: "Instagram de ILA", url: "https://www.instagram.com/ilaresto/" }
    ]
  },
  {
    id: "el-mato-c-art-media-diciembre-2026-como-estuvo",
    categoria: "Noticias",
    fecha: "2026-12-18",
    titulo: "Él Mató en C Art Media: cómo estuvo el show con Un millón de euros completo",
    placa: "Cómo estuvo",
    placaDetalle: "Él Mató a un Policía Motorizado\nMartes 15 de diciembre · C Art Media\nUn millón de euros, completo\nSigue el sábado 19 en La Plata",
    bajada: "Él Mató llenó C Art Media el martes 15 y tocó completo Un millón de euros, el EP de 2006, en un show de una hora y media.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Él Mató a un Policía Motorizado hizo el martes 15 de diciembre la primera de sus dos noches de cierre de año en C Art Media (Av. Corrientes 6271), con la sala llena. El miércoles 16 repitió en el mismo lugar. Según la crónica de El Destape, el show del martes duró alrededor de una hora y media.",
      "La celebración especial fue Un millón de euros, el EP que la banda editó en 2006: lo tocaron completo, con las canciones intercaladas entre otros temas del repertorio. Abrieron con «Provincia de Buenos Aires» y pasaron por «Chica rutera», «Amigo piedra», «Un millón de euros», «El rey de la TV italiana» y «Vienen bajando», hasta cerrar el tramo del EP con «Lenguas de fuego en el cielo». También sonaron «Más o menos bien» y «El tesoro».",
      "En las pantallas hubo formas geométricas, colores saturados e imágenes abstractas, mezcladas con tomas del escenario editadas en vivo, en la línea de la puesta que la banda usó en el Movistar Arena.",
      "No es la primera vez que ese EP tiene su celebración: en 2016, por sus diez años, el programa #Fan de Radio Colmena publicó Chicas ruteras, un disco homenaje con versiones de Marina Fages & Poseidotica, Las Ligas Menores y Riel, entre otros.",
      "El cierre de año sigue este sábado 19 a las 21 h en el Hipódromo de La Plata, dentro del ciclo Noches Capitales."
    ],
    fuentes: [
      { nombre: "El Destape: Él Mató hizo delirar a un C Art Media colmado (17/12/2026)", url: "http://www.eldestapeweb.com/cultura/mato-policia-motorizado-hizo-delirar-c-art-media-colmado-clasicos-pogo-celebracion-especial-20261217153233" },
      { nombre: "FM La Boca: Él Mató despide el año con dos noches en C Art Media", url: "https://fmlaboca.com.ar/el-mato-despide-el-ano-con-dos-noches-en-c-art-media/" },
      { nombre: "Indie Hoy: el disco homenaje a Un millón de euros (2016)", url: "https://indiehoy.com/noticias/escucha-disco-homenaje-millon-euros-mato/" }
    ]
  },
  {
    id: "bestia-bebe-origen-del-nombre-curiosidad",
    categoria: "Descubrir",
    fecha: "2026-12-18",
    titulo: "Bestia Bebé: quién inventó el nombre de la banda",
    placa: "Curiosidad",
    placaDetalle: "Bestia Bebé\nAntes fue Tom y la Bestia Bebé\nEl nombre lo armó Javier, de 107 Faunos\nEl domingo 20 tocan en C Art Media",
    bajada: "El nombre de Bestia Bebé no lo eligió Tom Quintans: lo armó Javier, de 107 Faunos. Antes, el proyecto se llamaba Tom y la Bestia Bebé.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Antes de ser una banda, Bestia Bebé fue un proyecto de Tom Quintans, que durante años había sido baterista de Go-Neko!. Primero salió con el nombre Tom y la Bestia Bebé: según contó él mismo a Indie Hoy en 2014, con ese nombre tocó unas cuatro veces en dos años, casi siempre con amigos o con su hermano.",
      "La combinación de las dos palabras tampoco fue idea suya. «La conjunción de esas dos palabras la inventó Javier de los 107 Faunos», explicó Tom en esa entrevista. Cuando quiso tener una banda de verdad, sacó su nombre del medio y quedó Bestia Bebé.",
      "Antes de la banda, Quintans había hecho un disco solista casero, Fin de semana de muerte (2009), y un split con el guitarrista de Él Mató a un Policía Motorizado. El primer disco de Bestia Bebé, con el nombre de la banda como título, salió en junio de 2013 por Laptra, el colectivo que Tom manejaba junto a Chango, de Él Mató, y Gato, de 107 Faunos.",
      "Bestia Bebé presenta Yendo Rápido a Ningún Lugar este domingo 20 de diciembre a las 19 h en C Art Media."
    ],
    fuentes: [
      { nombre: "Indie Hoy: entrevista a Bestia Bebé (9/4/2014)", url: "https://indiehoy.com/entrevistas/entrevista-a-bestia-bebe" },
      { nombre: "Página/12, suplemento NO: Bestia Bebé (24/10/2013)", url: "https://www.pagina12.com.ar/diario/suplementos/no/12-6678-2013-10-24.html" }
    ]
  },
  {
    id: "rodrigo-amarante-full-band-deseo-buenos-aires-2027",
    categoria: "Agenda",
    fecha: "2026-12-16",
    titulo: "Rodrigo Amarante toca con banda completa el 8 de abril en Deseo",
    placa: "Deseo",
    placaDetalle: "Rodrigo Amarante full band\n8 de abril de 2027 · 20 h\nDeseo, Av. Chorroarín 1040\nEntradas: Enigma Tickets",
    bajada: "Rodrigo Amarante vuelve a Buenos Aires con banda completa: toca el 8 de abril de 2027 a las 20 en Deseo. Entradas en Enigma Tickets.",
    imagen: "img/noticias/rodrigo-amarante-deseo-2027-afiche.jpg",
    credito: "Afiche oficial del show. Deseo.",
    encuadre: "center 30%",
    galeria: ["img/noticias/rodrigo-amarante.jpg", "img/noticias/rodrigo-amarante-b-leza-veramarmelo.jpg"],
    creditoGaleria: "Rodrigo Amarante. Fotos: Instagram del artista y @veramarmelo (en vivo en B.Leza Clube).",
    autor: "Indie Popular",
    cuerpo: [
      "Rodrigo Amarante toca con banda completa el 8 de abril de 2027 en Deseo (Av. Chorroarín 1040). El show empieza a las 20 y las entradas se venden por Enigma Tickets, con el link en el Instagram de la sala, @deseobsas.",
      "Deseo lo presenta como «una voz que cruza idiomas, géneros y fronteras»: del rock de Los Hermanos y el proyecto Little Joy a una obra solista con canciones como «Irene», «Maná», «Hourglass» y «Tuyo». Según la sala, es un show que recorre todos sus temas más conocidos.",
      "El afiche oficial presenta el show bajo el título «Nem sempre»."
    ],
    fuentes: [
      { nombre: "Instagram de Deseo: Rodrigo Amarante full band", url: "https://www.instagram.com/deseobsas/" },
      { nombre: "Instagram de Rodrigo Amarante", url: "https://www.instagram.com/_rodrigo_amarante/" }
    ]
  },
  {
    id: "boom-boom-kid-groove-navidad-25-diciembre-2026",
    categoria: "Agenda",
    fecha: "2026-12-16",
    titulo: "Boom Boom Kid vuelve a Groove para su clásico show de Navidad",
    placa: "Groove",
    placaDetalle: "Boom Boom Kid\nViernes 25 de diciembre · 19 h\nGroove, Av. Santa Fe 4389, Palermo\nAnticipadas: $20.000 en Passline",
    bajada: "Como cada 25 de diciembre, Boom Boom Kid toca en Groove (Av. Santa Fe 4389, Palermo). Viernes 25 a las 19; anticipadas a $20.000 en Passline.",
    imagen: "img/noticias/boom-boom-kid-vivo.jpg",
    credito: "Boom Boom Kid. Foto: Instagram de Boom Boom Kid.",
    encuadre: "center 25%",
    galeria: ["img/noticias/boom-boom-kid-groove-2026-afiche.jpg"],
    creditoGaleria: "Afiche: Groove (@palermogroove).",
    autor: "Indie Popular",
    cuerpo: [
      "Boom Boom Kid repite su cita de Navidad en Groove. El show es el viernes 25 de diciembre a las 19, en Av. Santa Fe 4389, Palermo.",
      "«Como cada 25 de diciembre, Boom Boom Kid nos reúne para festejar, bailar y seguir celebrando la Navidad con música», anunció la sala, que lo presenta como el clásico de Navidad de Groove.",
      "Las entradas se venden en Passline. Según el afiche, las anticipadas cuestan $20.000.",
      "Carlos Rodríguez, el Carlito, llega a esta fecha después de una gira de noviembre por Europa, con shows en el Reino Unido, Suecia, Dinamarca, Francia, España y Austria, algunos con banda y otros en formato acústico."
    ],
    fuentes: [
      { nombre: "Instagram de Groove: Boom Boom Kid el 25 de diciembre", url: "https://www.instagram.com/palermogroove/" },
      { nombre: "Instagram de Boom Boom Kid: gira por Europa", url: "https://www.instagram.com/boomboomkidoficial/" }
    ]
  },
  {
    id: "ed-maverick-c-art-media-buenos-aires-2027",
    categoria: "Agenda",
    fecha: "2026-12-16",
    titulo: "Ed Maverick toca el 2 de mayo de 2027 en C Art Media con la gira de Sin agua es ruta yerma",
    placa: "C Art Media",
    placaDetalle: "Ed Maverick\nDomingo 2 de mayo de 2027\nC Art Media, Buenos Aires\nEntradas en Passline",
    bajada: "El músico mexicano presenta Sin agua es ruta yerma el domingo 2 de mayo de 2027 en C Art Media. Las entradas ya están a la venta en Passline.",
    imagen: "img/noticias/ed-maverick-indie-folks.jpg",
    credito: "Ed Maverick. Foto: Indie Folks.",
    galeria: ["img/noticias/ed-maverick-c-art-media-2027-afiche.jpg", "img/noticias/ed-maverick-retrato.jpg"],
    creditoGaleria: "Afiche oficial (Indie Folks). Retrato: Instagram de Ed Maverick.",
    autor: "Indie Popular",
    cuerpo: [
      "Ed Maverick vuelve a la Argentina: toca el domingo 2 de mayo de 2027 en C Art Media, en Buenos Aires. La fecha la presenta la productora Indie Folks y es parte de la gira de Sin agua es ruta yerma, su disco nuevo.",
      "Las entradas salieron a la venta el martes 15 de diciembre a las 12 por Passline. Con tarjetas Visa del Banco Galicia hay seis cuotas sin interés.",
      "Sin agua es ruta yerma es un disco doble de 20 canciones, dividido en dos volúmenes de diez. Ed Maverick lo produjo y lo grabó en su estudio de Delicias, Chihuahua, y tocó buena parte de los instrumentos. La mezcla es de Jens Jungkurth, el mastering de Dave Kutch y los arreglos de cuerdas de Juan Andrés Vergara. Participan Little Jesus («Sahuaro»), niño viejo («me inundo») y Seb Rodríguez («haciendo tanto»).",
      "Buenos Aires es una de las paradas latinoamericanas de la gira, que en 2027 recorre México, Sudamérica y Estados Unidos."
    ],
    fuentes: [
      { nombre: "Instagram de Indie Folks: anuncio de Ed Maverick en C Art Media", url: "https://www.instagram.com/indiefolks/" },
      { nombre: "Indie Hoy: Ed Maverick en Argentina, fecha, lugar y entradas", url: "https://indiehoy.com/recitales/ed-maverick-en-argentina-fecha-lugar-y-entradas/" },
      { nombre: "Karlobag: el disco doble Sin agua es ruta yerma", url: "https://karlobag.eu/en/music/ed-maverick-and-his-double-album-sin-agua-es-ruta-yerma-20-tracks-blending-psych-3ztbz/" },
      { nombre: "Crónica: Ed Maverick anuncia el SAERY Tour 2027", url: "https://www.cronica.com.mx/tendencias/2026/12/14/ed-maverick-anuncia-el-saery-tour-2027-fechas-en-mexico-latinoamerica-y-estados-unidos/" }
    ]
  },
  {
    id: "tavella-reset-disco-resena-san-miguel-2026",
    categoria: "Descubrir",
    fecha: "2026-12-16",
    titulo: "Reset, de Tavella: doce canciones hechas en San Miguel",
    placa: "Reseña",
    placaDetalle: "Tavella: Reset\n12 canciones inéditas · 40 minutos\nSalió el 30 de junio de 2026\nBatería: Santiago Zeta",
    bajada: "Pablo Tavella, músico de San Miguel, publicó Reset: 12 canciones inéditas en 40 minutos, con Santiago Zeta en batería y tapa hecha por su hija.",
    imagen: "img/noticias/tavella-reset-tapa.jpg",
    credito: "Tapa de Reset (2026). Arte: la hija de Pablo Tavella.",
    galeria: ["img/noticias/tavella-pablo.jpg"],
    creditoGaleria: "Pablo Tavella. Foto: Instagram del artista.",
    autor: "Indie Popular",
    cuerpo: [
      "TAVELLA es el proyecto de indie rock de Pablo Tavella, que compone, canta y toca la guitarra. Es uno de los músicos de San Miguel que vale la pena escuchar, y Reset, su disco de 2026, es una buena puerta de entrada.",
      "El álbum salió el 30 de junio en todas las plataformas. Son 12 canciones inéditas que suman 40 minutos. La batería es de Santiago Zeta (@santiagofernandezmusica), a quien Tavella llama su «eterno colaborador», y la tapa la hizo su hija: una vieja computadora encendida con la palabra «reset…» en pantalla, rodeada de afiches y casetes.",
      "Son canciones pegadizas, de guitarra al frente, que mezclan historias y realidad. El recorrido arranca con «Alimento» y «Avenida litoral», pasa por la canción que le da nombre al disco y sigue con «Espacio temporal», «Circular», «Fantasmas», «Feria», «Dejá», «Paraíso», «Remolinos» y «Entonces», hasta cerrar con «Volver».",
      "Reset se suma a una discografía larga. Nautas en el aire es de 2008, y en los últimos años Tavella también publicó Gaitaloop Once, Juguete, Barbarie y Viajar. En vivo se lo vio en salas como Mondo Bizarro y en el Club Lucille.",
      "Reset se puede escuchar en Spotify (open.spotify.com/album/4skfEvoQSbBl56toRxwP0M) y en el resto de las plataformas, con todos los enlaces en linkfly.to/50914bvV1LP y en el Instagram del artista, @pablotavellamusica."
    ],
    fuentes: [
      { nombre: "Reset en Spotify", url: "https://open.spotify.com/album/4skfEvoQSbBl56toRxwP0M" },
      { nombre: "Reset en Apple Music (30/6/2026, 12 canciones, 40 min)", url: "https://music.apple.com/us/album/reset/6786023088" },
      { nombre: "TAVELLA: enlaces a plataformas", url: "https://linkfly.to/50914bvV1LP" },
      { nombre: "Instagram de Pablo Tavella", url: "https://www.instagram.com/pablotavellamusica/" }
    ]
  },
  {
    id: "el-billy-violencia-domestica-disco-nuevo-2026",
    categoria: "Noticias",
    fecha: "2026-12-16",
    titulo: "El Billy publicó Violencia Doméstica, su nuevo disco",
    placa: "Disco nuevo",
    placaDetalle: "El Billy: Violencia Doméstica\nDisponible desde el 26 de noviembre\nGrabado entre 2023 y 2025\nEn diciembre, en vivo con banda completa",
    bajada: "El Billy publicó Violencia Doméstica el 26 de noviembre. Lo grabó entre 2023 y 2025 y en diciembre lo toca en vivo con banda completa.",
    imagen: "img/noticias/el-billy-violencia-domestica.jpg",
    credito: "El Billy. Foto: Instagram de El Billy.",
    encuadre: "center 15%",
    galeria: ["img/noticias/el-billy-violencia-domestica-tapa.jpg", "img/noticias/el-billy-vivo-el-portal.jpg"],
    creditoGaleria: "Tapa: arte de @saint.mic. En vivo en el Ciclo Amo Ami, El Portal (8/9/2026). Foto: @vivobuenosaires.",
    autor: "Indie Popular",
    cuerpo: [
      "El Billy publicó Violencia Doméstica, su nuevo álbum, el 26 de noviembre. El disco está en las plataformas de streaming; entre sus canciones están «Violencia Doméstica», «Romance», «Toda la tarde», «Bandeja y TV» y «Pase lo que pase».",
      "Según contó el músico, el álbum se grabó entre 2023 y 2025 en los estudios Rec 505 (@estudiorec505) y Scar Crash (@estudioscarcrash), con la participación de @fricisqui, @fela_0117, @t.pojaghi y Frambu. El arte de tapa es de @saint.mic y la distribución, de @sepsilence.",
      "«Es un honor ser parte de la escena actual, hay tantos buenos estrenos de amigos y amigas todos los días», escribió al presentarlo.",
      "El Billy anunció que en diciembre toca estas canciones y otras en vivo, con banda completa. Las fechas se publican en su Instagram, @elbilly__. En septiembre había tocado en el Ciclo Amo Ami, en El Portal; ese show está completo en el canal de YouTube de Vivo Buenos Aires."
    ],
    fuentes: [
      { nombre: "Instagram de El Billy: lanzamiento de Violencia Doméstica", url: "https://www.instagram.com/elbilly__/" },
      { nombre: "Instagram de Vivo Buenos Aires: El Billy en el Ciclo Amo Ami", url: "https://www.instagram.com/vivobuenosaires/" }
    ]
  },
  {
    id: "devanea-ivisceral-cuarto-disco-estreno-25-diciembre-2026",
    categoria: "Noticias",
    fecha: "2026-12-16",
    titulo: "Devanea estrena IVISCERAL, su cuarto disco, el 25 de diciembre en YouTube",
    placa: "Disco nuevo",
    placaDetalle: "Devanea: IVISCERAL\nCuarto disco de estudio\nEstreno: viernes 25 de diciembre, 19 h\nEn su canal de YouTube",
    bajada: "Devanea estrena su cuarto disco de estudio el 25 de diciembre a las 19 en YouTube. Antes, toca este viernes 18 en Raíces, San Miguel.",
    imagen: "img/noticias/devanea-estudio-aguila-magnetica.jpg",
    credito: "Devanea en Estudio Águila Magnética. Foto: Instagram de la banda.",
    encuadre: "center 20%",
    galeria: ["img/noticias/devanea-ivisceral-arte.jpg", "img/noticias/devanea-grabacion-voz.jpg"],
    creditoGaleria: "Imagen del estreno: YouTube de Devanea. Foto en estudio: Instagram de la banda.",
    autor: "Indie Popular",
    cuerpo: [
      "Devanea publica IVISCERAL, su cuarto disco de estudio, el viernes 25 de diciembre. El álbum completo se estrena a las 19 en el canal de YouTube de la banda, donde el estreno ya está programado y se puede activar la notificación.",
      "La banda lo presentó como «un nuevo álbum nacido desde nuestras entrañas musicales» y como «el cuarto capítulo de una historia que seguimos escribiendo con la misma pasión de siempre».",
      "Las fotos que acompañan esta nota las publicó la banda durante una de sus sesiones en Estudio Águila Magnética.",
      "Antes del estreno, Devanea toca este viernes 18 de diciembre en el cierre de año del Centro Cultural Raíces (Sarmiento 1810, San Miguel), junto a Undiezenresaca. Empieza a las 21 y hay entradas físicas y en puerta."
    ],
    fuentes: [
      { nombre: "Instagram de Devanea: anuncio de IVISCERAL", url: "https://www.instagram.com/devaneaoficial/" },
      { nombre: "Instagram de Estudio Águila Magnética", url: "https://www.instagram.com/estudioaguilamagnetica/" }
    ]
  },
  {
    id: "undiezenresaca-devanea-centro-cultural-raices-san-miguel-2026",
    categoria: "Agenda",
    fecha: "2026-12-16",
    titulo: "Undiezenresaca y Devanea cierran el año en el Centro Cultural Raíces, San Miguel",
    placa: "En San Miguel",
    placaDetalle: "Undiezenresaca + Devanea\nViernes 18 de diciembre · 21 h\nCentro Cultural Raíces, Sarmiento 1810\nEntradas físicas y en puerta",
    bajada: "Undiezenresaca, tributo a Divididos, y Devanea tocan el viernes 18 a las 21 en el Centro Cultural Raíces (Sarmiento 1810, San Miguel).",
    imagen: "img/noticias/undiezenresaca-raices.jpg",
    credito: "Undiezenresaca. Foto: Instagram de la banda.",
    galeria: ["img/noticias/raices-cierre-de-ano-flyer.jpg"],
    creditoGaleria: "Flyer: @estebxndiaz.",
    autor: "Indie Popular",
    cuerpo: [
      "El Centro Cultural Raíces (Sarmiento 1810, San Miguel) hace su cierre de año el viernes 18 de diciembre con Undiezenresaca y Devanea. La música empieza a las 21.",
      "Undiezenresaca hace un tributo a Divididos. Devanea completa la noche.",
      "Hay entradas físicas a la venta y también se consiguen en la puerta.",
      "Es otra de las fechas de la escena de San Miguel para este fin de semana. Si tocás en la zona y tenés una fecha, escribinos y la sumamos a la agenda."
    ],
    fuentes: [
      { nombre: "Instagram del Centro Cultural Raíces", url: "https://www.instagram.com/raices_centro_cultural/" },
      { nombre: "Instagram de Undiezenresaca", url: "https://www.instagram.com/undiezenresaca_/" },
      { nombre: "Instagram de Devanea", url: "https://www.instagram.com/devaneaoficial/" }
    ]
  },
  {
    id: "candombeatles-fernando-suarez-ila-san-miguel-2026",
    categoria: "Agenda",
    fecha: "2026-12-16",
    titulo: "Candombeatles y Fernando Suárez tocan el sábado 19 en ILA, San Miguel",
    placa: "En San Miguel",
    placaDetalle: "Candombeatles + Fernando Suárez\nSábado 19 de diciembre · 21 h\nILA, Muñoz 1479, San Miguel\nEntrada libre, a la gorra",
    bajada: "Candombeatles, con Willy Pérez y Gustavo Suárez, y Fernando Suárez tocan el sábado 19 a las 21 en ILA (Muñoz 1479, San Miguel). Entrada libre.",
    imagen: "img/noticias/gustavo-suarez-ila.jpg",
    credito: "Gustavo Suárez. Foto: gentileza.",
    encuadre: "center 15%",
    galeria: ["img/noticias/candombeatles-ila-afiche.jpg"],
    creditoGaleria: "Afiche: ILA (@ilaresto).",
    autor: "Indie Popular",
    cuerpo: [
      "Candombeatles y Fernando Suárez comparten fecha el sábado 19 de diciembre en ILA (Muñoz 1479, San Miguel). La música empieza a las 21 y la entrada es libre, a la gorra.",
      "Según el anuncio de ILA, Candombeatles se presenta con Willy Pérez y Gustavo Suárez, y la noche se completa con Fernando Suárez.",
      "Es una de las fechas de la escena de San Miguel que se pueden ver este fin de semana. Si tocás en la zona y tenés una fecha, escribinos y la sumamos a la agenda."
    ],
    fuentes: [
      { nombre: "Instagram de ILA: anuncio del sábado 19 de diciembre", url: "https://www.instagram.com/ilaresto/" }
    ]
  },
  {
    id: "juana-molina-la-trastienda-buenos-aires-2027",
    categoria: "Noticias",
    fecha: "2026-12-16",
    titulo: "Juana Molina vuelve a La Trastienda: 4 y 5 de marzo de 2027 con DOGA",
    placa: "La Trastienda",
    placaDetalle: "Juana Molina\nJueves 4 y viernes 5 de marzo de 2027\nLa Trastienda, San Telmo · 21 h\nRepasa DOGA",
    bajada: "Juana Molina toca el 4 y el 5 de marzo de 2027 en La Trastienda, donde repasa DOGA. Entradas desde $45.000 en Passline y latrastienda.com.",
    imagen: "img/noticias/juana-molina-kexp.jpg",
    credito: "Juana Molina. Foto: @kexp.",
    galeria: ["img/noticias/juana-molina-la-trastienda-2027-afiche.jpg"],
    creditoGaleria: "Afiche oficial: La Trastienda.",
    autor: "Indie Popular",
    cuerpo: [
      "Juana Molina toca el jueves 4 y el viernes 5 de marzo de 2027 en La Trastienda (Balcarce 460, San Telmo). Las puertas abren a las 19.30 y el show empieza a las 21. La sala anunció las dos fechas como un repaso de DOGA, su último disco.",
      "Las entradas se venden en latrastienda.com y en Passline, con tres cuotas sin interés con tarjetas ICBC. Según Passline, van de $45.000 (general de campo, en planta baja) a $70.000 (sillones preferenciales del entrepiso); las mesas de visión reducida ya están agotadas.",
      "DOGA, el octavo disco de estudio de Molina, salió el 5 de noviembre de 2025 por Sonamos, el sello que ella cofundó en 2021. Tiene diez canciones y una oculta, y lo produjeron Molina, Emilio Haro y Mario Agustín de Jesús González. Se grabó entre 2020 y 2025 en su estudio de General Pacheco, en Sonorámica (Traslasierra, Córdoba) y en Hotel2Tango (Montreal). El primer adelanto fue «Siestas ahí».",
      "Molina tocó el domingo 29 de noviembre en el escenario Heineken del Primavera Sound Buenos Aires, en el Club Ciudad."
    ],
    fuentes: [
      { nombre: "Passline: Juana Molina en vivo en La Trastienda", url: "https://www.passline.com/eventos-ficha-dvm/juana-molina-en-vivo-en-la-trastienda-587282" },
      { nombre: "Instagram de La Trastienda: anuncio de Juana Molina", url: "https://www.instagram.com/latrastiendaoficial/" },
      { nombre: "Wikipedia: Doga (álbum)", url: "https://en.wikipedia.org/wiki/Doga_(album)" }
    ]
  },
  {
    id: "wild-nothing-niceto-club-buenos-aires-2027",
    categoria: "Noticias",
    fecha: "2026-12-16",
    titulo: "Wild Nothing en Niceto Club: jueves 11 de febrero de 2027",
    placa: "Wild Nothing en Niceto",
    placaDetalle: "Jueves 11 de febrero de 2027\nNiceto Club, Palermo\nCon Boy With Apple y Este Verano No Fui A La Playa\nTambién: Mar del Plata, sábado 13",
    bajada: "Wild Nothing toca el jueves 11 de febrero de 2027 en Niceto Club y el sábado 13 en Brewhouse Puerto, Mar del Plata. Entradas por Venti.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Wild Nothing, el proyecto de Jack Tatum, toca el jueves 11 de febrero de 2027 en Niceto Club, en Palermo. Abren Boy With Apple y Este Verano No Fui A La Playa. Las entradas ya están a la venta por Venti y el show es para mayores de 18. Los precios todavía no se informaron.",
      "Dos días después, el sábado 13 de febrero, tiene fecha en Brewhouse Puerto, en Mar del Plata, según la agenda de su agencia de booking, Ground Control Touring. Es parte de Mar del Pop 2027, el festival que se hace el 12 y 13 de febrero en ese lugar.",
      "Las fechas argentinas son parte de una gira por Latinoamérica que arranca el 7 de febrero en Ciudad de México y sigue por Lima (10 de febrero), Santiago de Chile (16) y São Paulo (18)."
    ],
    fuentes: [
      { nombre: "Ground Control Touring", url: "https://groundcontroltouring.com/artists/wild-nothing" },
      { nombre: "Indie Hoy", url: "https://indiehoy.com/recitales/wild-nothing-en-argentina-fecha-lugar-y-entradas/" },
      { nombre: "No Son Horas", url: "https://nosonhoras.com.ar/wild-nothing-buenos-aires-boy-with-apple-2027/" },
      { nombre: "La Capital de Mar del Plata: Mar del Pop 2027", url: "https://www.lacapitalmdp.com/invitados-internacionales-figuras-nacionales-y-referentes-locales-en-mar-del-pop-2027/" },
      { nombre: "Lo Que Va", url: "https://loqueva.com/wild-nothing-boy-with-apple-y-este-verano-no-fui-a-la-playa-se-presentan-en-febrero-en-niceto-club/" }
    ]
  },
  {
    id: "guns-n-roses-live-like-a-suicide-40-anos",
    categoria: "Descubrir",
    fecha: "2026-12-16",
    titulo: "Guns N' Roses: Live ?!*@ Like a Suicide, su primer disco, cumple 40 años",
    placa: "40 años",
    placaDetalle: "Guns N' Roses\nLive ?!*@ Like a Suicide\n16 de diciembre de 1986\n¿Cuál es tu canción favorita?",
    bajada: "El primer EP de Guns N' Roses salió el 16 de diciembre de 1986. Parecía un disco en vivo, pero se grabó en un estudio de Hollywood.",
    imagen: "img/noticias/gnr-live-like-a-suicide.jpg",
    credito: "Tapa de Live ?!*@ Like a Suicide (Uzi Suicide, 1986), el primer disco de Guns N' Roses.",
    autor: "Indie Popular",
    cuerpo: [
      "Live ?!*@ Like a Suicide, el primer disco de Guns N' Roses, salió el 16 de diciembre de 1986, siete meses antes de Appetite for Destruction. Es un EP de cuatro canciones, editado en vinilo y casete con el sello Uzi Suicide, un nombre inventado por la banda: detrás de la edición estaba Geffen, la compañía que ya los había contratado.",
      "Tiene dos temas propios, «Reckless Life» y «Move to the City», y dos versiones: «Nice Boys», de los australianos Rose Tattoo, y «Mama Kin», de Aerosmith. «Reckless Life» venía de Hollywood Rose, el grupo anterior de Axl Rose, y Slash es quien grita la presentación antes de que arranque.",
      "Aunque el título y el sonido lo presentan como un registro en vivo, las canciones se grabaron en Pasha Studios, en Hollywood, en octubre de 1986, y el público se agregó después. Según Louder, el baterista Steven Adler contó que los técnicos de Geffen le dijeron que grabar un show real salía demasiado caro.",
      "El dato poco conocido: según la misma fuente, el dinero de las ventas del EP pagó el primer viaje de la banda al Reino Unido, en 1987, con shows en el Marquee de Londres. En 1988, las cuatro canciones volvieron a editarse como primera mitad de G N' R Lies."
    ],
    fuentes: [
      { nombre: "uDiscover Music: Live ?!*@ Like a Suicide", url: "https://www.udiscovermusic.com/stories/rediscover-live-like-a-suicide/" },
      { nombre: "Louder: datos sobre Live ?!*@ Like a Suicide", url: "https://www.loudersound.com/features/guns-n-roses-live-like-a-suicide-facts" },
      { nombre: "Wikipedia: lista de discos de 1986", url: "https://en.wikipedia.org/wiki/List_of_1986_albums" }
    ]
  },
  {
    id: "genesis-wind-and-wuthering-50-anos",
    categoria: "Descubrir",
    fecha: "2026-12-16",
    titulo: "Genesis: Wind & Wuthering cumple 50 años",
    placa: "50 años",
    placaDetalle: "Genesis\nWind & Wuthering\n17 de diciembre de 1976\nEl último con Steve Hackett",
    bajada: "El octavo disco de Genesis salió el 17 de diciembre de 1976. Fue el último de estudio con Steve Hackett y el primero grabado fuera de Inglaterra.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Wind & Wuthering, de Genesis, salió el 17 de diciembre de 1976 en el Reino Unido, por Charisma. Fue el segundo disco de la banda sin Peter Gabriel, con Phil Collins como cantante, y el último de estudio con el guitarrista Steve Hackett, que se fue después de la gira de 1977. Llegó al puesto 7 en Inglaterra y al 26 en Estados Unidos.",
      "Lo produjeron David Hentschel y el grupo. Las bases se grabaron en doce días en Relight Studios, en Hilvarenbeek (Países Bajos), la primera vez que Genesis grababa fuera del Reino Unido; las sobregrabaciones y la mezcla se hicieron en Trident Studios, en Londres.",
      "Las canciones que lo definen son «One for the Vine», de más de diez minutos, que a Tony Banks le llevó cerca de un año terminar; «Your Own Special Way», de Mike Rutherford, el simple que se convirtió en el primer tema de la banda con Collins en la voz en entrar a los rankings estadounidenses; y «Afterglow», que cierra el disco.",
      "El dato poco conocido: el título viene en parte de Cumbres borrascosas (Wuthering Heights), la novela de Emily Brontë. Los nombres de las dos piezas instrumentales encadenadas, «Unquiet Slumbers for the Sleepers...» y «...In That Quiet Earth», salen de la última frase del libro."
    ],
    fuentes: [
      { nombre: "Wikipedia: Wind & Wuthering", url: "https://en.wikipedia.org/wiki/Wind_%26_Wuthering" },
      { nombre: "Ultimate Classic Rock: Genesis y la salida de Steve Hackett", url: "https://ultimateclassicrock.com/genesis-wind-wuthering-album/" }
    ]
  },
  {
    id: "soul-asylum-teatro-vorterix-2027",
    categoria: "Noticias",
    fecha: "2026-12-15",
    titulo: "Soul Asylum vuelve a la Argentina: Teatro Vorterix, 17 de junio de 2027",
    placa: "Soul Asylum en Vorterix",
    placaDetalle: "Jueves 17 de junio de 2027\nTeatro Vorterix, Colegiales\nEntradas: All Access",
    bajada: "La banda de Dave Pirner toca el jueves 17 de junio de 2027 en el Teatro Vorterix. Las entradas se venden por All Access.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Soul Asylum toca el jueves 17 de junio de 2027 en el Teatro Vorterix, en Av. Federico Lacroze 3455, Colegiales. El show lo presenta Rock City y las entradas se venden por All Access. La hora y los precios todavía no se informaron.",
      "La fecha es parte de una gira por Sudamérica que incluye Santiago de Chile el 15 de junio, en el Metrónomo, y São Paulo el 19 de junio, en el Cine Joia.",
      "La banda se formó en Minneapolis en 1981 y la lidera Dave Pirner. Su disco más conocido es Grave Dancers Union (1992), con «Runaway Train», que ganó el Grammy a mejor canción de rock en 1994. El último disco de estudio es Slowly But Shirley (2024).",
      "Según Billboard Argentina, Soul Asylum tocó en el país en 1994, en Vélez como banda soporte de INXS, y en 2018 en el Teatro Gran Rivadavia."
    ],
    fuentes: [
      { nombre: "Billboard Argentina", url: "https://billboard.ar/shows/soul-asylum-confirmo-su-llegada-al-teatro-vorterix/" },
      { nombre: "Indie Hoy", url: "https://indiehoy.com/recitales/soul-asylum-en-argentina-fecha-lugar-y-entradas/" },
      { nombre: "All Access (Teatro Vorterix)", url: "https://www.allaccess.com.ar/venue/teatro-vorterix" }
    ]
  },
  {
    id: "el-mato-bestia-bebe-sansan-festival-benicassim-2027",
    categoria: "Noticias",
    fecha: "2026-12-14",
    titulo: "Él Mató y Bestia Bebé tocan el viernes 26 de marzo en el SanSan Festival 2027 de Benicàssim",
    placa: "Él Mató y Bestia Bebé en España",
    placaDetalle: "SanSan Festival 2027\nViernes 26 de marzo\nBenicàssim, Castellón\nEntradas de día: desde el 17/12",
    bajada: "Las dos bandas de Laptra tocan el viernes 26 de marzo de 2027 en el SanSan Festival de Benicàssim, España. Las entradas de día salen el 17 de diciembre.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Él Mató a un Policía Motorizado y Bestia Bebé forman parte del cartel del SanSan Festival 2027, que se hace el 25, 26 y 27 de marzo en el Recinto de Festivales de Benicàssim, en Castellón, España. Según el cartel por días que publicó el festival el 16 de diciembre, las dos bandas tocan el viernes 26 de marzo.",
      "Ese viernes también están Lori Meyers, Sexy Zebras, Shego, Pipiolas, Vera Fauna y El Zar, entre otros. El jueves 25 encabezan Shinova, Alcalá Norte, Sidonie y ZAHARAVE, y el sábado 27, Vetusta Morla, Iván Ferreiro y La Pegatina.",
      "Los abonos para los tres días se venden en la web oficial del festival. Según Que.es, parten de 69 euros con gastos incluidos; según Crazyminds, ese primer tramo ya se agotó y el abono general cuesta 79 euros. Las entradas por día salen a la venta el jueves 17 de diciembre a las 12 (hora de España) en la misma web; el precio todavía no se informó.",
      "Antes del viaje, Él Mató toca el 15 y el 16 de diciembre en C Art Media, el 19 en el Hipódromo de La Plata y el 17 de abril de 2027 en el Quilmes Rock. Bestia Bebé presenta Yendo Rápido a Ningún Lugar el domingo 20 de diciembre en C Art Media."
    ],
    fuentes: [
      { nombre: "Jenesaispop", url: "https://jenesaispop.com/2026/12/13/535081/sansan-2027-historia-indie-espanol-cartel/" },
      { nombre: "Que.es", url: "https://www.que.es/2026/12/13/sansan-festival-2027-cartel-indie/" },
      { nombre: "Crazyminds", url: "https://crazyminds.es/festivales/sansan-festival" },
      { nombre: "Castellón Plaza (cartel por días)", url: "https://castellonplaza.com/castellonplaza/cultura748/desde-shinova-y-lori-meyers-hasta-vetusta-morla-el-sansan-festival-desvela-su-cartel-por-dias" },
      { nombre: "Jenesaispop (cartel por días)", url: "https://jenesaispop.com/2026/12/16/535386/sansan-cartel-por-dias/" }
    ]
  },
  {
    id: "lanzamientos-de-la-semana-14-diciembre-2026",
    categoria: "Noticias",
    fecha: "2026-12-14",
    titulo: "Lanzamientos de la semana: Justice, Panda Bear, Warpaint, Saramalacara y más",
    placa: "Lanzamientos",
    placaDetalle: "Justice · GTA VI: Original Score\nPanda Bear · pb band live 25\nWarpaint · Artifact\nSaramalacara · backstage / nosotros dos\nYesan · Arañado",
    bajada: "Lo que salió entre el 7 y el 13 de diciembre: la música de Justice para GTA VI, dos discos en vivo y lo nuevo de Saramalacara.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Estos son los discos y canciones de la escena indie y alternativa que salieron entre el lunes 7 y el domingo 13 de diciembre, la mayoría el viernes 11. Fue una semana con más ediciones en vivo que discos de estudio. Tampoco esta vez encontramos lanzamientos de San Miguel ni de la zona noroeste: si tocás por acá y sacaste algo, escribinos.",
      "Justice, Grand Theft Auto VI: Original Score: el dúo francés de Gaspard Augé y Xavier de Rosnay compuso la música incidental del juego de Rockstar. La edición física reúne 30 temas en CD doble y vinilo triple, y la digital suma pistas extra. Incluye «Pusher», con Gesaffelstein, y «Flower in a Hurricane», la canción del tráiler de lanzamiento.",
      "Panda Bear, pb band live 25 at power station: Noah Lennox grabó con su banda en vivo, en el estudio Power Station de Nueva York, al final de su gira por Estados Unidos. Son 17 canciones de toda su carrera, con Tim Koh en bajo, Rivka Ravede en sampler, Maria Reis en teclados y percusión y Tomé Silva en batería. Lo editó Domino Documents.",
      "Warpaint, Artifact: la banda de Los Ángeles publicó por Rough Trade un disco en vivo con 16 canciones registradas en sus giras de 2022 a 2024. Sale en plataformas y en vinilo doble.",
      "Saramalacara, «backstage» y «nosotros dos»: dos canciones nuevas que se suman al universo de Mataderos, su segundo disco, producidas con Evar y Dayvan. Llegan una semana antes de su show del viernes 18 en el Estadio Obras, con el que cierra la gira del disco.",
      "Yesan, Arañado: primer disco solista, con once canciones y edición propia. Tiene como invitados a Dano, Bhavi, Andy Vilanova, Juicy Bae y Chita, y en «Pie de plomo» toca el exbaterista de Carajo.",
      "Bicicletas3000, «Los imanes»: un simple de rock con electrónica, producido por Balam, que adelanta su próximo disco."
    ],
    fuentes: [
      { nombre: "Gamingbolt: Justice y la banda sonora de GTA VI", url: "https://gamingbolt.com/?p=655920" },
      { nombre: "Music Times: sale la música de Justice para GTA VI (11/12/2026)", url: "https://www.musictimes.com/articles/113537/20261211/justices-gta-vi-score-arrives-weeknd-djo-more-music-original-preview.htm" },
      { nombre: "Clash: Panda Bear anuncia pb band live 25 at power station", url: "https://www.clashmusic.com/news/panda-bear-announces-pb-band-live-25-at-power-station/" },
      { nombre: "Pause & Play: lanzamientos del 11 de diciembre de 2026", url: "https://www.pauseandplay.com/new-releases-dec-11-2026/" },
      { nombre: "Indie Rocks: discos nuevos del 4 al 11 de diciembre", url: "https://www.indierocks.mx/musica/noticias/nuevos-discos-del-4-al-11-de-diciembre/" },
      { nombre: "MDZ: los lanzamientos destacados de la semana (13/12/2026)", url: "https://www.mdzol.com/mdz-show/2026/12/13/soledad-gauchito-club-saramalacara-y-mas-los-lanzamientos-musicales-destacados-de-la-semana-2001311.html" },
      { nombre: "El Destape: lanzamientos para escuchar esta semana (11/12/2026)", url: "https://www.eldestapeweb.com/cultura/caligaris-dosis-cruda-lanzamientos-musicales-escuchar-esta-semana-20261211103522" }
    ]
  },
  {
    id: "dillom-estadio-malvinas-argentinas-2026-como-estuvo",
    categoria: "Noticias",
    fecha: "2026-12-14",
    titulo: "Dillom en el Malvinas Argentinas: dos noches, La nueva violencia entera y Miranda! con Lali",
    placa: "Malvinas Argentinas",
    placaDetalle: "Dillom\nSábado 12 y domingo 13 de diciembre\nEstadio Abierto Malvinas Argentinas\nInvitados: Lali, Miranda! y Noduermo",
    bajada: "Dillom tocó el 12 y el 13 en el Malvinas Argentinas: 24 canciones el sábado, Lali y Miranda! como invitados y un tema de Babasónicos el domingo.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Dillom cerró el año con dos shows en el Estadio Abierto Malvinas Argentinas (Gutenberg 350, La Paternal), el sábado 12 y el domingo 13 de diciembre, dentro de La gira violenta. Las dos fechas estaban anunciadas en otra sede y se trasladaron a La Paternal.",
      "Según setlist.fm, el sábado empezó a las 22.20 y terminó a la medianoche; tocó 24 canciones, dos de ellas en el bis. Abrió con «La nueva violencia», «Vedette», «Superdiversión» y «Mick Jagger», y repasó La nueva violencia, su último disco, junto con temas anteriores como «Piso 13», «Coyote», «Reality» y «Muñecas».",
      "En la parte central aparecieron los invitados. En «Gente común» subieron Lali y Miranda! (Juliana Gattas y Ale Sergi), y Lali y Juliana se quedaron para «Minas». En «Fashion» participó Noduermo. El bis fue «Rojo profundo» y una versión extendida de «Buenos tiempos».",
      "El domingo arrancó a las 21.30 y terminó a las 23.20, con un repertorio casi igual. La diferencia principal fue una versión de «Pendejo», de Babasónicos, entre «Nadie coge gratis» y «Ciudad de la paz». Noduermo volvió a cantar en «Fashion».",
      "La crónica de El Bondi describe una puesta con estética de televisión antigua, con un panel que simulaba un techo y visuales en la pantalla central, y nombra como coristas a Juana Rozas y Babeblade."
    ],
    fuentes: [
      { nombre: "setlist.fm: Dillom en el Estadio Abierto Malvinas Argentinas (12/12/2026)", url: "https://www.setlist.fm/setlist/dillom/2026/estadio-abierto-malvinas-argentinas-buenos-aires-argentina-637f5ad3.html" },
      { nombre: "setlist.fm: Dillom en el Estadio Abierto Malvinas Argentinas (13/12/2026)", url: "https://www.setlist.fm/setlist/dillom/2026/estadio-abierto-malvinas-argentinas-buenos-aires-argentina-1b7f41b8.html" },
      { nombre: "El Bondi: Dillom en el Estadio Malvinas Argentinas", url: "https://elbondi.com/dillom-estadio-malvinas-argentinas-la-nueva-violencia-23025" },
      { nombre: "Diario Época: Dillom con Lali y Miranda! como invitados", url: "https://www.diarioepoca.com/1397602-dillom-hizo-explotar-el-malvinas-con-lali-y-miranda-como-invitados" },
      { nombre: "El Economista: Dillom cambia de sede", url: "https://eleconomista.com.ar/actualidad/dillom-cambio-sede-toca-estadio-abierto-malvinas-argentinas-12-13-diciembre-n100251" }
    ]
  },
  {
    id: "metacritic-mejores-discos-2026-ranking",
    categoria: "Descubrir",
    fecha: "2026-12-14",
    titulo: "Metacritic: los ocho discos nuevos de 2026 con 90 puntos o más",
    placa: "Ranking",
    placaDetalle: "Metacritic · discos nuevos 2026\n1. Shovel Dance Collective (95)\n2. Richard Thompson (92)\n3. Phoebe Bridgers (91)\n4 a 8. Tinashe, underscores y más (90)",
    bajada: "El promedio de críticas de Metacritic al 12 de diciembre: Shovel Dance Collective primero, Richard Thompson segundo y Phoebe Bridgers tercera.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Metacritic ordena los discos del año según el promedio ponderado de las reseñas publicadas por medios especializados. Esta lista toma su ranking de 2026 tal como figuraba el 12 de diciembre y deja afuera reediciones, cajas, ediciones especiales y grabaciones en vivo, que ocupan varios de los primeros puestos. También quedó afuera Gravest Gravy, de The Cramps (90), porque es material de archivo: la banda terminó en 2009.",
      "1. Shovel Dance Collective, Everything in Readiness (95 puntos): el disco de estudio nuevo mejor calificado del año. Salió el 23 de octubre.",
      "2. Richard Thompson, Hippies, Thugs and Heroes (92): el guitarrista y compositor británico lo publicó el 16 de octubre.",
      "3. Phoebe Bridgers, Lost Weekend (91): salió el 14 de agosto.",
      "4. Tinashe, Popstar (90): publicado el 25 de septiembre. Es también el disco que Pitchfork eligió primero en su lista de los mejores de 2026.",
      "5. Setting, Setting (90): editado el 24 de abril.",
      "6. Wynonna, The Hard Truth (90): salió el 2 de octubre.",
      "7. Billy Strings, So Much for Goodbyes (90): publicado el 28 de agosto.",
      "8. underscores, U (90): editado el 20 de marzo; quedó segundo en la lista de Pitchfork. Los cinco discos con 90 puntos están empatados y aparecen en el orden en que los muestra Metacritic. Justo debajo, con 89, quedaron Tinariwen, Charlie Parr, Wendy Eisenberg, Marisa Anderson y The Olivia Tremor Control, entre otros."
    ],
    fuentes: [
      { nombre: "Metacritic: mejores discos de 2026 por Metascore (consultado el 12/12/2026)", url: "https://www.metacritic.com/browse/music/?releaseYearMin=2026&releaseYearMax=2026" },
      { nombre: "Indie Popular: el top 10 de Pitchfork 2026", url: "https://indiepopular.com/notas/pitchfork-mejores-discos-2026-top-10/" }
    ]
  },
  {
    id: "rock-en-baradero-2027-fechas-preventa",
    categoria: "Noticias",
    fecha: "2026-12-11",
    titulo: "Rock en Baradero 2027: grilla con No Te Va Gustar, Molotov, Attaque 77 y Eruca Sativa",
    placa: "Rock en Baradero 2027",
    placaDetalle: "Viernes 26 y sábado 27 de marzo de 2027\nAnfiteatro Municipal de Baradero\nNo Te Va Gustar · Molotov · Attaque 77 · Rata Blanca\nEntradas: Passline",
    bajada: "Rock en Baradero anunció la grilla de su edición 2027, el 26 y 27 de marzo en el Anfiteatro Municipal: No Te Va Gustar, Molotov, Attaque 77 y más.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Rock en Baradero confirmó su 12.ª edición: será el viernes 26 y el sábado 27 de marzo de 2027, el fin de semana largo de Semana Santa, en el Anfiteatro Municipal de Baradero, en la provincia de Buenos Aires. La preventa empezó hoy, viernes 11 de diciembre, a las 12, por Passline, con cupo limitado.",
      "Actualización del 23 de diciembre: el festival anunció la grilla completa. Tocan No Te Va Gustar, Molotov, Las Pastillas del Abuelo, Attaque 77, Rata Blanca, Guasones, El Plan de la Mariposa, Turf, Kapanga, Autos Robados, 2 Minutos, Natas, Eruca Sativa, CTM (Claudio Tano Marciello), La H No Murió, Camionero, Bersuit Vergarabat, Cielo Razzo, Los Pérez García, Silvestre y La Naranja, BB Asul, Koino Yokan, Winona Riders, Ryan, La Cumparsita 72, La Mono, La Grecia, Ilan Amores, Under Rail y Nuestro Romance. Todavía no se informó qué bandas tocan cada día. La venta general ya está abierta por Passline y, según el flyer oficial, el festival se transmite por Disney+.",
      "La organización anticipó más de 30 bandas en dos días, sin escenarios simultáneos. La preventa se puede pagar con todos los medios de pago y tiene una promoción de 12 cuotas sin interés de $20.000 con Banco Provincia. Todavía no se informó el precio de la entrada general.",
      "En la edición 2026 tocaron, entre otros, Babasónicos, La Vela Puerca, Rata Blanca, Las Pelotas, Él Mató a un Policía Motorizado, Peces Raros, Catupecu Machu y Marilina Bertoldi. Según Billboard Argentina y MDZ, fueron más de 25.000 personas y las entradas se agotaron."
    ],
    fuentes: [
      { nombre: "Billboard Argentina", url: "https://billboard.ar/shows/rock-en-baradero-confirmo-su-edicion-2027-26-y-27-de-marzo/" },
      { nombre: "MDZ", url: "https://www.mdzol.com/mdz-show/2026/12/11/rock-en-baradero-confirmo-su-edicion-2027-fechas-precios-y-como-conseguir-las-entradas-2001588.html" },
      { nombre: "Ámbito", url: "https://www.ambito.com/espectaculos/rock-baradero-anuncia-su-edicion-2027-como-y-donde-comprar-las-entradas-el-festival-n6354902" },
      { nombre: "Rock en Baradero (comunicado vía CZ Comunicación): line up 2027", url: "https://czcomunicacion.com/comunicados/rock-en-baradero-confirma-el-line-up-2027" },
      { nombre: "Indie Hoy: Rock en Baradero 2027 anuncia su lineup", url: "https://indiehoy.com/recitales/rock-en-baradero-2027-anuncia-su-lineup-molotov-eruca-sativa-winona-riders-camionero-y-mas/" }
    ]
  },
  {
    id: "agenda-fin-de-semana-11-12-13-diciembre-2026",
    categoria: "Agenda",
    fecha: "2026-12-11",
    titulo: "Agenda del finde: Dillom, Bandalos Chinos, Divididos, Árbol y Fin del Mundo",
    placa: "Agenda del finde",
    placaDetalle: "Vie 11: Divididos · Richard Coleman · pablopablo\nSáb 12: Dillom · Árbol · Fin del Mundo\nDom 13: Bandalos Chinos · Dillom · Festival Plasma\nLun 14: Slayer + Kreator",
    bajada: "Los recitales recomendados del viernes 11 al domingo 13 de diciembre en Buenos Aires. Dillom cambió de sede: toca en el Estadio Malvinas Argentinas.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Viernes 11 de diciembre. Divididos toca a las 20 h en El Teatro Flores (Av. Rivadavia 7800). A la misma hora, Richard Coleman & El Trans-Siberian Express se presentan en Niceto Club (Niceto Vega 5510) y pablopablo hace su show de piano y voz en el Teatro Margarita Xirgu (Chacabuco 875). En el CC Matienzo (Juan B. Justo 2959), desde las 20 h, comparten fecha Tigre Ulli, Rojo Venecia y Polgar 3. Para la noche larga, el Rave3000, con Arca a la cabeza, ocupa el Club Ciudad de Buenos Aires desde las 18 h.",
      "Sábado 12 de diciembre. Dillom hace la primera de sus dos noches de LNV Club, con las que presenta La Nueva Violencia. Los shows pasaron del predio de Ferro al Estadio Abierto Malvinas Argentinas (Gutenberg 350, La Paternal); las entradas compradas para la sede original siguen valiendo. Árbol toca a las 20 h en la Ciudad Cultural Konex (Sarmiento 3131) y Mimi Maura, a la misma hora, en Niceto Club. En La Tangente (Honduras 5317) hay doble función: Barco a las 20 h y Fin del Mundo a las 23.59.",
      "Domingo 13 de diciembre. Bandalos Chinos presenta Vándalos a las 21 h en C Art Media (Av. Corrientes 6271). Dillom repite en el Estadio Malvinas Argentinas, y en Niceto Club se hace el Festival Plasma, desde las 19.30.",
      "El lunes 14, Slayer, Kreator y Avernal tocan en el Movistar Arena, en la fecha que celebra los 40 años de Reign in Blood.",
      "Los horarios y direcciones son los informados por la agenda de Indie Hoy y por los organizadores; el horario de Dillom no coincide entre las fuentes, así que conviene confirmarlo con la productora. Todas las fechas, en nuestra agenda de recitales."
    ],
    fuentes: [
      { nombre: "Indie Hoy: agenda de recitales del fin de semana (10/12/2026)", url: "https://indiehoy.com/recitales/agenda-recitales-este-fin-de-semana-buenos-aires/" },
      { nombre: "El Economista: Dillom cambió de sede (07/12/2026)", url: "https://eleconomista.com.ar/actualidad/dillom-cambio-sede-toca-estadio-abierto-malvinas-argentinas-12-13-diciembre-n100251" },
      { nombre: "FM La Boca: Dillom traslada sus shows a Malvinas Argentinas", url: "https://fmlaboca.com.ar/dillom-traslada-sus-shows-del-12-y-13-de-diciembre-a-malvinas-argentinas/" },
      { nombre: "Indie Hoy: Bandalos Chinos en C Art Media", url: "https://indiehoy.com/?p=875502" }
    ]
  },
  {
    id: "shintaro-sakamoto-niceto-buenos-aires-2026-como-estuvo",
    categoria: "Noticias",
    fecha: "2026-12-11",
    titulo: "Shintaro Sakamoto en Niceto: 15 canciones y siete de Yoo-hoo",
    placa: "Niceto Club",
    placaDetalle: "Shintaro Sakamoto\nMartes 8 de diciembre\nNiceto Club, Palermo\n15 canciones · abrió con «Yoo-hoo»",
    bajada: "El músico japonés tocó el martes 8 en Niceto Club: abrió con «Yoo-hoo», sumó siete canciones de su último disco y cerró con «Don't Know What's Normal».",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Shintaro Sakamoto tocó el martes 8 de diciembre en Niceto Club (Niceto Vega 5510, Palermo). El músico japonés, que empezó su carrera al frente de Yura Yura Teikoku y después editó cinco discos solistas, llegó a Buenos Aires con Yoo-hoo, su último álbum, publicado el 23 de enero de 2026.",
      "Según la lista publicada en setlist.fm, tocó 15 canciones: 14 en el set principal y una en el bis. Abrió con «Yoo-hoo», el tema que da nombre al disco, y siguió con «Protect Your Brain» y «On the Other Side of Time».",
      "Del disco nuevo sonaron siete de sus diez canciones: además de esas tres, «Is There a Place for You There?», «Dear Grandpa», «Ghost Town» y «Numb». El resto del repertorio incluyó «You Can Be a Robot, Too», «Mask On Mask», «From the Dead» y «Disco Is».",
      "El set principal terminó con «Let's Dance Raw» y «You Just Decided», y el bis fue «Don't Know What's Normal». La lista no registra invitados ni versiones de otros artistas."
    ],
    fuentes: [
      { nombre: "setlist.fm: Shintaro Sakamoto en Niceto Club (08/12/2026)", url: "https://www.setlist.fm/setlist/shintaro-sakamoto/2026/niceto-club-buenos-aires-argentina-737a42f5.html" },
      { nombre: "Indie Hoy: Shintaro Sakamoto en Argentina", url: "https://indiehoy.com/agenda/shintaro-sakamoto-en-argentina/" },
      { nombre: "NiEW: anuncio de Yoo-hoo y lista de canciones", url: "https://niewmedia.com/en/news/2511shintarosakamoto/" },
      { nombre: "The Skinny: reseña de Yoo-hoo", url: "https://www.theskinny.co.uk/music/reviews/albums/shintaro-sakamoto-yoo-hoo" }
    ]
  },
  {
    id: "bandalos-chinos-origen-del-nombre-curiosidad",
    categoria: "Descubrir",
    fecha: "2026-12-11",
    titulo: "Bandalos Chinos: el nombre que nació de un error",
    placa: "Curiosidad",
    placaDetalle: "Bandalos Chinos\nBeccar, 2009\nUn sonidista dijo «los chicos»\nY quedó «Los Chinos»",
    bajada: "Un sonidista dijo «los chicos», en la grilla quedó «Banda Los Chinos» y de ahí salió Bandalos Chinos. Este domingo tocan en C Art Media.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Bandalos Chinos se formó en 2009 en Beccar, en la zona norte del Gran Buenos Aires. El nombre no fue una elección: salió de una confusión en una de sus primeras fechas, ese mismo año.",
      "Un sonidista se refirió a ellos como «los chicos», pero se entendió «los chinos», y así figuraron en la grilla: Banda Los Chinos. Con el tiempo, las palabras se juntaron y quedó Bandalos Chinos, con «b» en lugar de la «v» de vándalos.",
      "El juego ortográfico volvió en 2025 con Vándalos, su último disco, esta vez escrito correctamente. Goyo Degano, el cantante, contó que el título empezó como una broma, como jugar a ser otra banda, y que en algún momento pensaron en cambiar el nombre del grupo, pero lo descartaron porque hubiera sido «antimarketing».",
      "El grupo lo integran Goyo Degano, Salvador e Iñaki Colombo, Tomás y Matías Verduga y Nicolás Rodríguez del Pozo. Vándalos se grabó en los estudios COCO de Martínez, con producción de Fermín Ugarte.",
      "Bandalos Chinos toca este domingo 13 de diciembre a las 21 h en C Art Media (Av. Corrientes 6271), y el domingo 18 de abril de 2027 está en la grilla del Quilmes Rock."
    ],
    fuentes: [
      { nombre: "Rock.com.ar: biografía de Bandalos Chinos", url: "https://rock.com.ar/artistas/bandalos-chinos" },
      { nombre: "Ámbito: el curioso origen del nombre (19/02/2025)", url: "https://www.ambito.com/espectaculos/bandalos-chinos-el-curioso-origen-del-nombre-la-banda-que-marca-al-festival-buena-vibra-2025-n6114375" },
      { nombre: "Expreso: entrevista a Goyo Degano", url: "https://www.expreso.ec/entretenimiento/bandalos-chinos-ecuador-goyo-degano-vandalos-conciertos-quito-guayaquil-284108.html" },
      { nombre: "Crónica: Bandalos Chinos presenta Vándalos (25/07/2025)", url: "https://www.cronica.com.ar/elcanaldelamusica/lanzamientos/bandalos-chinos-presenta-vandalos-su-esperado-cuarto-album-20250725-0017.html" },
      { nombre: "Indie Hoy: Bandalos Chinos en C Art Media", url: "https://indiehoy.com/?p=875502" }
    ]
  },
  {
    id: "tove-lo-c-art-media-buenos-aires-2027",
    categoria: "Noticias",
    fecha: "2026-12-09",
    titulo: "Tove Lo vuelve a la Argentina: C Art Media, 26 de mayo de 2027",
    placa: "26 de mayo",
    placaDetalle: "Tove Lo\nMiércoles 26 de mayo de 2027\nC Art Media, Chacarita\nPresenta ESTRUS",
    bajada: "Tove Lo presenta ESTRUS, su sexto disco, el miércoles 26 de mayo de 2027 en C Art Media. Las entradas salen hoy a las 12 por Passline.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Tove Lo toca el miércoles 26 de mayo de 2027 en C Art Media (Chacarita). Viene a presentar ESTRUS, su sexto disco de estudio. Las entradas salen a la venta hoy, miércoles 9 de diciembre, a las 12, por Passline; con tarjetas Visa del Banco Galicia hay seis cuotas sin interés.",
      "ESTRUS salió el 18 de septiembre de 2026. La cantante lo había anunciado en mayo junto con el simple «I'm Your Girl Right?» y una gira mundial con el mismo nombre.",
      "Todavía no se informaron el horario ni los precios. Al día siguiente, el jueves 27 de mayo, en el mismo lugar toca Beth Gibbons."
    ],
    fuentes: [
      { nombre: "Ámbito: Tove Lo regresa a la Argentina", url: "https://ambito.com/espectaculos/tove-lo-regresa-la-argentina-como-y-donde-comprar-las-entradas-el-show-n6353665" },
      { nombre: "Exitoína (08/12/2026)", url: "https://exitoina.perfil.com/noticias/musica/tove-lo-concierto-argentina.phtml" },
      { nombre: "BroadwayWorld: salida de ESTRUS (18/09/2026)", url: "https://www.broadwayworld.com/article/Tove-Lo-Releases-Sixth-Studio-Album-ESTRUS-With-Focus-Track-20260918" },
      { nombre: "Stereogum: anuncio de ESTRUS", url: "https://stereogum.com/2498891/tove-lo-announces-new-album-estrus-hear-im-your-girl-right/music" }
    ]
  },
  {
    id: "queen-a-day-at-the-races-50-anos",
    categoria: "Descubrir",
    fecha: "2026-12-09",
    titulo: "Queen: A Day at the Races cumple 50 años",
    placa: "50 años",
    placaDetalle: "Queen · A Day at the Races\n10 de diciembre de 1976\nPrimer disco producido por la banda\nCon «Somebody to Love»",
    bajada: "El quinto disco de Queen salió el 10 de diciembre de 1976 y fue el primero que la banda produjo sola. Este jueves cumple 50 años.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "A Day at the Races, el quinto disco de estudio de Queen, salió el 10 de diciembre de 1976 por EMI en el Reino Unido y por Elektra en Estados Unidos. Este jueves cumple 50 años. Como su antecesor, A Night at the Opera, toma el título de una película de los hermanos Marx.",
      "Fue el primero que la banda produjo por su cuenta, sin Roy Thomas Baker, que había estado en los cuatro anteriores; el ingeniero principal fue Mike Stone. Se grabó entre julio y noviembre de 1976 en The Manor, en Oxfordshire, y en los estudios Sarm East y Wessex, en Londres. Llegó al número 1 en el Reino Unido, Japón y los Países Bajos, y al 5 del Billboard 200.",
      "Las canciones que lo definen: «Somebody to Love», el simple que lo adelantó el 12 de noviembre y llegó al puesto 2 en el Reino Unido; «Tie Your Mother Down», que abre el disco y que Brian May empezó a escribir en 1968, antes de que existiera Queen, y «Teo Torriatte (Let Us Cling Together)», con dos estribillos en japonés, un homenaje a sus seguidores de ese país, donde salió como simple.",
      "Un dato poco conocido: la introducción de «Tie Your Mother Down» usa un tono de Shepard, un efecto que parece subir sin fin, y ese mismo sonido vuelve al final de «Teo Torriatte», que cierra el disco. Además, Groucho Marx les mandó a la banda una nota escrita a mano para felicitarlos.",
      "¿Cuál es tu canción favorita de A Day at the Races?"
    ],
    fuentes: [
      { nombre: "Wikipedia (A Day at the Races)", url: "https://en.wikipedia.org/wiki/A_Day_at_the_Races_(album)" },
      { nombre: "uDiscover Music: la historia del disco", url: "https://www.udiscovermusic.com/behind-the-albums/queen-a-day-at-the-races/" }
    ]
  },
  {
    id: "discos-argentinos-que-cumplieron-30-anos-en-2026",
    categoria: "Descubrir",
    fecha: "2026-12-09",
    titulo: "Soda Stereo, Los Redondos, Charly García, La Renga, Los Piojos y Babasónicos: seis discos argentinos que cumplieron 30 años en 2026",
    placa: "30 años",
    placaDetalle: "Luzbelito · 3er arco\nComfort y música para volar\nDopádromo · Say No More\nDespedazado por mil partes\nDiscos de 1996",
    bajada: "Seis discos argentinos editados en 1996 que cumplieron 30 años este año: de Luzbelito a Say No More, ordenados por fecha de salida.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "1996 fue un año fuerte para el rock argentino. Estos son seis discos de ese año que cumplieron 30 años en 2026, ordenados por fecha de edición. Los datos de cada uno salen de las fuentes citadas al pie.",
      "Patricio Rey y sus Redonditos de Ricota, Luzbelito (1 de agosto de 1996). Salió por Del Cielito, el sello de la banda. Incluye versiones nuevas de «Blues de la libertad» y «Mariposa Pontiac», dos canciones que ya estaban en su primer demo, de 1982. Abre con «Luzbelito y las sirenas» y tiene a «Juguetes perdidos», uno de sus clásicos.",
      "Los Piojos, 3er arco (31 de agosto de 1996). El tercer disco de la banda se grabó y mezcló en junio y julio de ese año en Del Cielito Records, con producción de Alfredo Toth, y lo editó DBN. Tiene «Verano del '92», «El farolito» y «Todo pasa». Lo presentaron en el Teatro Arpegios y después en Obras y en el microestadio de Ferro.",
      "Soda Stereo, Comfort y música para volar (25 de septiembre de 1996). Siete de sus canciones son del MTV Unplugged grabado el 12 de marzo de 1996 en Miami; las otras cuatro son tomas de estudio que habían quedado afuera de Sueño Stereo. Andrea Echeverri canta en «En la ciudad de la furia». En la tapa se desvanece el «Un» de «Unplugged»: casi todo el show se tocó con instrumentos eléctricos.",
      "Babasónicos, Dopádromo (1996). El tercer disco de la banda salió por Sony Music y lo produjo el estadounidense Andrew Weiss. Se grabó en el invierno de 1996 en los estudios El Pie y se mezcló en Los Ángeles. «¡Viva Satana!» es un homenaje a la actriz Tura Satana; también están «El médium», «Perfume casino» y «Su ciervo».",
      "Charly García, Say No More (28 de noviembre de 1996). Lo produjo el propio Charly y lo editó Sony Music; se grabó en varias ciudades, entre ellas Buenos Aires, Nueva York y Madrid. Tiene «Cuchillos», dedicada a Mercedes Sosa, que aparece en el video; «Alguien en el mundo piensa en mí», el único simple, y «Necesito un gol», con Andrés Calamaro. El título sale de una frase de Help!, la película de los Beatles.",
      "La Renga, Despedazado por mil partes (diciembre de 1996). Salió por PolyGram, se grabó en los estudios Ión y fue el primer disco que produjo Ricardo Mollo. Tiene «La balada del diablo y la muerte», «El final es en donde partí» y «Hablando de la libertad», con la que la banda suele cerrar sus shows. CAPIF lo certificó cuatro veces platino.",
      "¿Cuál es tu favorito de los seis?"
    ],
    fuentes: [
      { nombre: "Tiempo Argentino: Luzbelito, 30 años", url: "https://www.tiempoar.com.ar/ta_article/luzbelito-los-redondos/" },
      { nombre: "Wikipedia (Luzbelito)", url: "https://en.wikipedia.org/wiki/Luzbelito" },
      { nombre: "Tiempo Argentino: 3er arco, 25 años", url: "https://www.tiempoar.com.ar/ta_article/a-25-anos-de-3er-arco-la-consagracion-definitiva-de-los-piojos/" },
      { nombre: "Wikipedia (3er arco)", url: "https://www.wikiwand.com/en/articles/3er_arco" },
      { nombre: "Wikipedia (Comfort y música para volar)", url: "https://en.wikipedia.org/wiki/Comfort_y_M%C3%BAsica_Para_Volar" },
      { nombre: "Wikipedia (Dopádromo)", url: "https://en.wikipedia.org/wiki/Dop%C3%A1dromo" },
      { nombre: "La Capital de Mar del Plata: Dopádromo, 25 años", url: "https://www.lacapitalmdp.com/se-cumplieron-25-anos-de-dopadromo-de-babasonicos/" },
      { nombre: "Wikipedia (Say No More)", url: "https://en.wikipedia.org/wiki/Say_No_More_(Charly_Garcia_album)" },
      { nombre: "La Capital de Mar del Plata: Say No More, 25 años", url: "https://www.lacapitalmdp.com/los-25-anos-de-say-no-more/" },
      { nombre: "La Izquierda Diario: Despedazado por mil partes, 20 años", url: "https://www.laizquierdadiario.com/A-20-anos-de-Despedazado-por-mil-partes-cuando-La-Renga-quiso-ser-libre" },
      { nombre: "Wikipedia (Despedazado por mil partes)", url: "https://en.wikipedia.org/wiki/Despedazado_por_Mil_Partes" }
    ]
  },
  {
    id: "lanzamientos-de-la-semana-7-diciembre-2026",
    categoria: "Noticias",
    fecha: "2026-12-07",
    titulo: "Lanzamientos de la semana: De La Rivera, Indio Solari, Morphine, King Gizzard y Amigovio",
    placa: "Lanzamientos",
    placaDetalle: "De La Rivera · Valor interior\nIndio Solari · Tandil 2016\nMorphine · Cocoon\nKing Gizzard · Entropy\nAmigovio · El deseo",
    bajada: "Los discos de la primera semana de diciembre: lo nuevo de De La Rivera, el vivo del Indio en Tandil y un álbum perdido de Morphine.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Estos son los discos de la escena indie y alternativa que salieron entre el lunes 30 de noviembre y el domingo 6 de diciembre, la mayoría el viernes 4. Esta semana no encontramos lanzamientos de San Miguel ni de la zona noroeste: si tocás por acá y sacaste algo, escribinos.",
      "De La Rivera, Valor interior: el dúo de Gastón Pérez Rivera y Tommy Rivera publicó su sexto disco. Son ocho canciones, con Rayos Láser, Sasha Nazar, Lula Bertoldi, Raly Barrionuevo y Enrique Aiello como invitados.",
      "Indio Solari y Los Fundamentalistas del Aire Acondicionado, Tandil 2016: el registro del recital del 12 de marzo de 2016 en el Hipódromo de Tandil salió el 4 de diciembre en vinilo triple, CD y plataformas digitales. Es la primera edición en vinilo de un show en vivo del Indio con su banda. Lo mezcló Axel Lang y lo masterizó Neil Pickles en Londres; el video completo se estrena el 19 de diciembre en su canal de YouTube.",
      "Morphine, Cocoon: el sello Partisan editó un disco que el trío de Boston había empezado a grabar con Paul Q. Kolderie y Sean Slade a fines de los noventa y dejó de lado antes de hacer The Night. Las cintas las recuperaron años después Kolderie y Sabine Hrechdakian, pareja de Mark Sandman, que murió en 1999. El saxofonista Dana Colley grabó partes nuevas en tres canciones.",
      "King Gizzard & The Lizard Wizard, Entropy: el disco 29 de los australianos es el compañero de Alien Metal, editado este año. Los dos salieron de las mismas sesiones, improvisadas sobre un sistema de sintetizadores modulares Eurorack, y Entropy va hacia la electrónica bailable.",
      "Amigovio, El deseo: segundo disco de la banda uruguaya que lidera Flavio Lira. Son nueve canciones de pop con sintetizadores."
    ],
    fuentes: [
      { nombre: "Indie Hoy: 6 discos nuevos para escuchar hoy (04/12/2026)", url: "https://indiehoy.com/?p=882788" },
      { nombre: "Opinando San Nicolás: Indio Solari, Tandil 2016 en vinilo", url: "https://www.opinandosannicolas.ar/2026/12/indio-solari-tandil-2016-vinilo-recital-mural-homenaje/" },
      { nombre: "Stereogum: Morphine anuncia Cocoon", url: "https://stereogum.com/2512392/morphine-announce-new-album-cocoon-featuring-recordings-mark-sandman-made-before-his-1999-death/" },
      { nombre: "Our Culture: discos del 4 de diciembre", url: "https://ourculturemag.com/4-albums-out-today-to-listen-to-slayyyter-king-gizzard-the-lizard-wizard-nowhere-else-to-be-and-more/" }
    ]
  },
  {
    id: "santiago-motorizado-deseo-buenos-aires-2026-como-estuvo",
    categoria: "Noticias",
    fecha: "2026-12-07",
    titulo: "Santiago Motorizado cerró El Retorno en Deseo: bandoneón, contrabajo e invitados",
    placa: "Santiago Motorizado",
    placaDetalle: "Viernes 4 de diciembre\nDeseo, Villa Ortúzar\nCierre de la gira de El Retorno\nCon Juana Rozas y Florian",
    bajada: "Santiago Motorizado despidió el viernes 4 en Deseo la gira de El Retorno, con Juana Rozas, Florian, Chechi de Marcos y un tango de «El tesoro».",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Santiago Motorizado cerró el viernes 4 de diciembre en Deseo (Av. Chorroarín 1040, Villa Ortúzar) la gira de El Retorno, su primer disco solista, editado en junio de 2025. Fue su último show del año en Buenos Aires como solista.",
      "Para esta fecha sumó bandoneón y contrabajo: según la crónica de Moviendo Cultura, tocaron Joaquín Benítez en bandoneón, Fede Maiocchi en contrabajo y Juanma Fagnano en piano. Juana Rozas subió para «Ridículo», Chechi de Marcos para «Mar de coral» y también participó Florian. La fotogalería de Nota al Pie confirma la presencia de Juana Rozas y de Florian.",
      "Además de «Google Maps», «Camino de piedras» y «Amor en el cine», hubo canciones de Él Mató a un Policía Motorizado: «Violencia», «El último sereno» y «El tesoro», que también sonó en versión de tango. Entre las demás estuvieron «Jazmín chino», «La juventud», «Muchacha de los ojos negros» y «Como dos extraños», hubo un pasaje breve de «Last Nite», de The Strokes, y el cierre fue con «You Are So Beautiful», con todos los músicos en el escenario.",
      "setlist.fm todavía no tiene el orden de las canciones ni la duración del show, y no hay datos oficiales de asistencia. Lo próximo es con Él Mató: el 15 y el 16 de diciembre en C Art Media y el 19 en las Noches Capitales del Hipódromo de La Plata. En enero, Santiago vuelve como solista al Camping Bariloche, el 21, con Javiera Mena."
    ],
    fuentes: [
      { nombre: "Moviendo Cultura: crónica del show en Deseo", url: "https://moviendocultura.com.ar/santiago-motorizado-despidio-el-ano-en-buenos-aires-en-deseo-club/" },
      { nombre: "Nota al Pie: fotogalería (06/12/2026)", url: "https://www.notaalpie.com.ar/2026/12/06/santiago-motorizado-en-deseo-el-ultimo-capitulo-de-el-retorno/" },
      { nombre: "Indie Hoy (agenda)", url: "https://indiehoy.com/?p=876752" },
      { nombre: "setlist.fm", url: "https://www.setlist.fm/setlist/santiago-motorizado/2026/deseo-buenos-aires-argentina-137ce975.html" }
    ]
  },
  {
    id: "eagles-hotel-california-50-anos",
    categoria: "Descubrir",
    fecha: "2026-12-07",
    titulo: "Eagles: Hotel California cumple 50 años",
    placa: "50 años",
    placaDetalle: "Eagles · Hotel California\n8 de diciembre de 1976\nProducción: Bill Szymczyk\nPrimer disco con Joe Walsh",
    bajada: "El quinto disco de Eagles salió el 8 de diciembre de 1976 por Asylum. Este martes cumple 50 años.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Hotel California, el quinto disco de estudio de Eagles, salió el 8 de diciembre de 1976 por Asylum Records y este martes cumple 50 años. Lo produjo Bill Szymczyk y es el primero con Joe Walsh en guitarra, que llegó en lugar de Bernie Leadon. También fue el último con el bajista Randy Meisner.",
      "Se grabó entre marzo y octubre de 1976, repartido entre Criteria Studios, en Miami, y Record Plant, en Los Ángeles. Llegó al número 1 del Billboard 200 en enero de 1977 y estuvo ocho semanas en ese puesto, no consecutivas. En la entrega de los Grammy de 1978 ganó grabación del año con «Hotel California».",
      "Las canciones que lo definen son las tres que salieron como simples: «New Kid in Town», editada el 7 de diciembre de 1976, un día antes que el disco; «Hotel California», en febrero de 1977, y «Life in the Fast Lane», en mayo. Las dos primeras llegaron al número 1 de Estados Unidos.",
      "Un dato poco conocido: mientras grababan en Criteria, en la sala de al lado estaba Black Sabbath haciendo Technical Ecstasy, y el ruido los obligó a frenar varias veces. La tapa es una foto del Beverly Hills Hotel tomada al atardecer desde una grúa, a unos 18 metros sobre Sunset Boulevard.",
      "¿Cuál es tu canción favorita de Hotel California?"
    ],
    fuentes: [
      { nombre: "Wikipedia (Hotel California)", url: "https://en.wikipedia.org/wiki/Hotel_California_(album)" },
      { nombre: "American Songwriter", url: "https://americansongwriter.com/on-this-day-in-1976-the-eagles-released-an-iconic-album-that-ushered-in-a-new-era-for-the-band" }
    ]
  },
  {
    id: "el-mato-a-un-policia-motorizado-origen-del-nombre-curiosidad",
    categoria: "Descubrir",
    fecha: "2026-12-07",
    titulo: "Él Mató a un Policía Motorizado: de dónde sale el nombre de la banda",
    placa: "Curiosidad",
    placaDetalle: "Él Mató a un Policía Motorizado\nLa Plata, 2003\nEl nombre sale de un subtítulo\nde la película R.O.T.O.R.",
    bajada: "El nombre de la banda de La Plata sale del subtítulo de R.O.T.O.R., una película de ciencia ficción de bajo presupuesto de fines de los ochenta.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "El nombre de Él Mató a un Policía Motorizado sale de un subtítulo en castellano de R.O.T.O.R., una película estadounidense de ciencia ficción de fines de los ochenta sobre un robot policía, que suele describirse como una copia de bajo presupuesto de The Terminator y RoboCop.",
      "Santiago Motorizado contó en una entrevista con Remezcla que la estaban viendo en una fiesta y que solo prestaron atención a esa línea cuando apareció en pantalla. Les gustó cómo sonaba y se quedaron con ella. Ante la pregunta del entrevistador, aclaró que la frase no sale de Duro de matar.",
      "La idea, según explicó el propio Santiago, era tener un nombre raro que se burlara de los nombres típicos de las bandas. La banda se formó en 2003 en La Plata y editó su primer disco en 2004. En la Argentina, la película es conocida sobre todo por ser el origen del nombre de la banda.",
      "Él Mató toca el 15 y el 16 de diciembre en C Art Media y el 19 en las Noches Capitales del Hipódromo de La Plata. En 2027 ya tiene fechas en el Teatro Caupolicán de Santiago de Chile (24 de abril) y en el Quilmes Rock (17 de abril)."
    ],
    fuentes: [
      { nombre: "Remezcla: entrevista a Santiago Motorizado", url: "https://remezcla.com/music/qa-santiago-motorizado-of-el-mato-a-un-policia-motorizado-on-la-plata-landing-a-record-deal-and-die-hard/" },
      { nombre: "Wikipedia (Él Mató a un Policía Motorizado)", url: "https://wikiwand.com/en/articles/%C3%89l_Mat%C3%B3_a_un_Polic%C3%ADa_Motorizado" },
      { nombre: "MDZ: los nombres de bandas menos pensados", url: "https://www.mdzol.com/sociedad/2023/4/5/los-nombres-de-bandas-de-rock-menos-pensados-327764.html" },
      { nombre: "Wikipedia (R.O.T.O.R.)", url: "https://www.wikiwand.com/en/R.O.T.O.R." }
    ]
  },
  {
    id: "trueno-turr4zo-rolling-stone-mejores-discos-2026",
    categoria: "Noticias",
    fecha: "2026-12-04",
    titulo: "Trueno: TURR4ZO, en el puesto 60 de los mejores discos de 2026 de Rolling Stone",
    placa: "Trueno",
    placaDetalle: "TURR4ZO\nPuesto 60 de 100\nMejores discos de 2026\nRolling Stone (EE. UU.)",
    bajada: "TURR4ZO, el cuarto disco de Trueno, quedó 60.º entre los 100 mejores álbumes de 2026 de Rolling Stone, publicados el 2 de diciembre.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "TURR4ZO, el cuarto disco de estudio de Trueno, está en el puesto 60 de la lista de los 100 mejores álbumes de 2026 de la revista Rolling Stone de Estados Unidos, publicada el miércoles 2 de diciembre. Según Indie Hoy, es el único disco argentino del ranking.",
      "El primer puesto quedó para Olivia Rodrigo, y Karol G, sexta, fue el único álbum en español dentro del top 10. TURR4ZO salió en abril de 2026 y tiene participaciones de María Becerra, Milo J y Andrés Calamaro, entre otros.",
      "Además del disco, en 2026 Trueno colaboró con Gorillaz en «The Manifesto» y subió como invitado a su show del 28 de noviembre en el Primavera Sound Buenos Aires. El 11 de abril de 2027 presenta el TURR4ZO World Tour en el Movistar Arena, con las entradas agotadas, y ya sumó una segunda fecha en el mismo estadio el 6 de abril."
    ],
    fuentes: [
      { nombre: "Indie Hoy", url: "https://indiehoy.com/noticias/trueno-fue-el-unico-argentino-en-el-ranking-de-los-mejores-discos-de-2026-de-rolling-stone/" },
      { nombre: "QConciertos", url: "https://qconciertos.es/trueno-coloca-turr4zo-en-el-ranking-de-los-mejores-discos-de-2026-de-rolling-stone-usa/" },
      { nombre: "El Informador", url: "https://www.informador.mx/entretenimiento/estos-son-los-mejores-discos-del-2026-segun-rolling-stone-asi-le-fue-a-la-musica-en-espanol-20261202-0057.html" },
      { nombre: "Rolling Stone: The 100 Best Albums of 2026", url: "https://www.rollingstone.com/music/music-lists/best-albums-of-2026-1235656512/" }
    ]
  },
  {
    id: "agenda-fin-de-semana-4-5-6-diciembre-2026",
    categoria: "Agenda",
    fecha: "2026-12-04",
    titulo: "Agenda del finde: Santiago Motorizado, Mi Amigo Invencible, El Kuelgue y Daniel Caesar",
    placa: "Agenda del finde",
    placaDetalle: "Vie 4: Santiago Motorizado · Mi Amigo Invencible\nSáb 5: Sonido Konex · Daniel Caesar · El Kuelgue\nDom 6: El Kuelgue · MissLupe\nLun 7: Sónico Libre en San Miguel",
    bajada: "Los recitales recomendados del viernes 4 al domingo 6 de diciembre en Buenos Aires, y el festival Sónico Libre en San Miguel.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Viernes 4 de diciembre. Santiago Motorizado cierra la gira de El Retorno, su primer disco solista, a las 21 h en Deseo (Av. Chorroarín 1040). A las 20 h, Mi Amigo Invencible toca en Niceto Club (Niceto Vega 5510). A las 21 h, en el Salón Pueyrredón (Av. Santa Fe 4560), hay fecha compartida de Fea, Kumbia Queers y Pequeño Bambi.",
      "Sábado 5 de diciembre. A las 19 h, el ciclo Sonido Konex reúne a Buenos Vampiros, Nina Suárez y Tomates en Verano en la Ciudad Cultural Konex (Sarmiento 3131). También a las 19 h, Daniel Caesar toca en el Estadio Obras Sanitarias. El Kuelgue hace la primera de sus dos noches en C Art Media (Av. Corrientes 6271) a las 20 h, y en Strummer (Godoy Cruz 1631) está el Festi Arkonte, con Los Totales, Javi Punga y Para No Morir, entre otros. Desde las 14 h, el Popfest de Radio Pop ocupa Parque Norte, con Conociendo Rusia, Turf y Juanes en la grilla. Para la noche: Rata Blanca en el Movistar Arena (21 h) y Militantes del Climax en Deseo (23 h).",
      "Domingo 6 de diciembre. El Kuelgue repite en C Art Media a las 20 h. A la misma hora, La Patrulla Espacial toca en Niceto Club y Carne, Comevidrio y Avenida Ansiedad comparten fecha en El Portal Teatro (Lavalle 3073). MissLupe cierra el finde en Deseo, a las 23.59.",
      "En San Miguel y alrededores: el lunes 7 de diciembre, desde las 19 h, el festival Sónico Libre celebra sus 10 años en el Centro Cultural Raíces, con La Acción del Viento, Losa Radiante, Proyecto Siberia, Errática, Christian Vaca, Vicky Ruggiero y Aky Heredia, cofundador de Indie Popular. La anticipada cuesta $7.000 y se consigue por mensaje directo a la cuenta del festival.",
      "Los horarios y direcciones son los informados por la agenda de Indie Hoy y por los organizadores. Todas las fechas, en nuestra agenda de recitales."
    ],
    fuentes: [
      { nombre: "Indie Hoy: agenda de recitales del fin de semana (03/12/2026)", url: "https://indiehoy.com/recitales/agenda-recitales-este-fin-de-semana-buenos-aires/" },
      { nombre: "Indie Hoy: Popfest en Parque Norte", url: "https://indiehoy.com/agenda/popfest-parque-norte/" },
      { nombre: "Indie Hoy: Santiago Motorizado en Deseo", url: "https://indiehoy.com/?p=876752" },
      { nombre: "Instagram de Sónico Libre", url: "https://www.instagram.com/sonico.libre/" }
    ]
  },
  {
    id: "american-football-c-art-media-buenos-aires-2026-como-estuvo",
    categoria: "Noticias",
    fecha: "2026-12-04",
    titulo: "American Football en C Art Media: 15 canciones, siete del disco nuevo y «Never Meant»",
    placa: "American Football",
    placaDetalle: "Miércoles 2 de diciembre\nC Art Media, Chacarita\n15 canciones · 1 h 20 min\nAbrió con «Man Overboard»",
    bajada: "American Football tocó el miércoles 2 de diciembre en C Art Media: una hora y 20 minutos, 15 canciones y siete temas de su cuarto disco.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "American Football tocó el miércoles 2 de diciembre en C Art Media (Av. Corrientes 6271, Chacarita), en su segunda visita a la Argentina: había debutado en el país en noviembre de 2023, en el mismo lugar. Esta vez llegó con American Football (LP4), su cuarto disco, editado el 1 de mayo de 2026 por Polyvinyl.",
      "Según setlist.fm, la banda salió a escena a las 21:10 y terminó a las 22:30: una hora y 20 minutos, con 15 canciones. Abrió con «Man Overboard», el tema que también abre el disco nuevo, y cerró con «Bad Moons», el primer adelanto de LP4.",
      "Siete de las 15 canciones fueron de LP4: además de las dos del principio y el final, sonaron «Blood On My Blood», «Wake Her Up», «The One With the Piano», «Patron Saint of Pale» y «No Feeling», la canción que en la versión de estudio canta con Brendan Yates, de Turnstile.",
      "Del primer disco, de 1999, tocaron «Honestly?», «Stay Home», «The One With the Wurlitzer» y «Never Meant», que llegó en el puesto 11 de la lista. Del resto de su catálogo sonaron «I Can't Feel You», «Uncomfortably Numb», «Home Is Where the Haunt Is» y «My Instincts Are the Enemy».",
      "setlist.fm no registra invitados, estrenos ni covers. Después de Buenos Aires, la gira sigue el sábado 5 de diciembre en Lima, en el Veltrac Music Festival."
    ],
    fuentes: [
      { nombre: "setlist.fm (setlist de American Football en C Art Media, 02/12/2026)", url: "https://www.setlist.fm/setlist/american-football/2026/c-complejo-art-media-buenos-aires-argentina-7b71da14.html" },
      { nombre: "setlist.fm (debut en C Art Media, 2023)", url: "https://www.setlist.fm/setlist/american-football/2023/c-complejo-art-media-buenos-aires-argentina-43a16b13.html" },
      { nombre: "Stereogum: anuncio de LP4", url: "https://stereogum.com/2490234/american-football-announce-lp4-hear-bad-moons/music" },
      { nombre: "Consequence: «No Feeling» con Brendan Yates", url: "https://concerts.consequence.net/articles/american-football-turnstile-brendan-yates-no-feeling" },
      { nombre: "Indie Hoy (agenda)", url: "https://indiehoy.com/agenda/american-football-argentina-2026/" }
    ]
  },
  {
    id: "the-black-keys-el-camino-15-anos",
    categoria: "Descubrir",
    fecha: "2026-12-04",
    titulo: "The Black Keys: El Camino cumple 15 años",
    placa: "15 años",
    placaDetalle: "The Black Keys · El Camino\n6 de diciembre de 2011\nProducción: Danger Mouse\n3 premios Grammy",
    bajada: "El disco de «Lonely Boy» y «Gold on the Ceiling» salió el 6 de diciembre de 2011 por Nonesuch. Este domingo cumple 15 años.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "El Camino, el séptimo disco de The Black Keys, salió el 6 de diciembre de 2011 por Nonesuch Records y este domingo cumple 15 años. Fue el primero de la banda que el sello editó en todo el mundo. Lo produjeron Danger Mouse y el propio dúo de Dan Auerbach y Patrick Carney.",
      "Lo grabaron entre marzo y mayo de 2011 en Easy Eye Sound, el estudio de Auerbach en Nashville. Tiene 11 canciones en menos de 39 minutos. En su primera semana vendió 206.000 copias en Estados Unidos y debutó en el puesto 2 del Billboard 200. En la entrega de 2013 ganó el Grammy al mejor disco de rock, y «Lonely Boy» se llevó los de mejor interpretación y mejor canción de rock.",
      "Las canciones que lo definen son sus cortes de difusión: «Lonely Boy», que salió el 26 de octubre de 2011 y abre el disco; «Gold on the Ceiling», «Dead and Gone» y «Little Black Submarines», que arranca acústica y termina en una descarga eléctrica.",
      "Un dato poco conocido: el título homenajea al Chevrolet El Camino, pero el auto de la tapa es otro. La foto muestra una camioneta Plymouth Voyager, parecida a la que la banda usaba para girar en sus comienzos. Para promocionar el disco, el dúo publicó un aviso clasificado que ofrecía su vieja camioneta de gira como si fuera un «El Camino 1994».",
      "¿Cuál es tu canción favorita de El Camino?"
    ],
    fuentes: [
      { nombre: "Nonesuch Records: anuncio de El Camino", url: "https://nonesuch.com/journal/the-black-keys-el-camino-out-december-6-nonesuch-album-produced-danger-mouse-the-black-keys-2011-10-11" },
      { nombre: "Wikipedia (El Camino)", url: "https://en.wikipedia.org/wiki/El_Camino_(The_Black_Keys_album)" },
      { nombre: "Spin (2011)", url: "https://spin.com/2011/11/black-keys-el-camino-nonesuch/" }
    ]
  },
  {
    id: "bestia-bebe-discos-de-peor-a-mejor",
    categoria: "Descubrir",
    fecha: "2026-12-04",
    titulo: "Bestia Bebé: sus discos de estudio ordenados de peor a mejor, según Indie Popular",
    placa: "De peor a mejor",
    placaDetalle: "Bestia Bebé\n6 discos de estudio\n2013 a 2026\nSegún Indie Popular",
    bajada: "Antes de su show del 20 de diciembre en C Art Media, ordenamos los seis discos de estudio de Bestia Bebé, de 2013 a 2026.",
    imagen: "img/noticias/bestia-bebe-debut.jpg",
    credito: "Tapa de Bestia Bebé (2013), el primer disco de la banda.",
    autor: "Indie Popular",
    cuerpo: [
      "Bestia Bebé presenta Yendo rápido a ningún lugar el domingo 20 de diciembre en C Art Media. La banda de Tom Quintans empezó en 2009 como Tom y la Bestia Bebé, un proyecto paralelo a Go-Neko!, donde él tocaba la batería, y se convirtió en banda en 2011. Estos son sus seis discos de estudio, ordenados de peor a mejor según Indie Popular. Los datos de cada uno salen de las fuentes citadas al pie.",
      "6. Las pruebas destructivas (2017). Nueve canciones en poco más de 25 minutos, grabadas en Resto del Mundo y Estudios Panda y producidas por Felipe Quintans, hermano de Tom, junto a la banda. Reúne temas inéditos y versiones nuevas de canciones que habían quedado afuera. Funciona más como un puente entre etapas que como un disco de punta a punta.",
      "5. Vamos a destruir (2023). El más pesado de la banda: guitarras con tono de heavy metal que hilan el disco y algunos pasajes de space rock. Incluye «El humo negro», que parte de una introducción que Tom tenía guardada desde hacía más de diez años. La banda lo presentó en España en enero de 2024.",
      "4. Jungla de metal 2 (2015). El segundo disco, editado por Laptra, tiene 12 canciones y abre con «Antártida Argentina». Suma pasajes acústicos y guitarras más brumosas, con rastros de post-punk. La tapa la dibujó Santiago Motorizado, de El Mató a un Policía Motorizado.",
      "3. Yendo rápido a ningún lugar (2026). El sexto, editado por Primavera Labels, tiene diez canciones. Tom grabó las bases con el teléfono durante años y después sumó samples, baterías y teclados con una computadora nueva; Felipe Quintans lo produjo. Diego Ibáñez, de Carolina Durante, canta en una de las canciones.",
      "2. Gracias por nada (2020). Once canciones grabadas en Resto del Mundo entre octubre de 2019 y enero de 2020, con producción de Felipe Quintans. Iba a salir en mayo de 2020 y la pandemia frenó los planes. Tiene a «Un documental sobre mí» y a «¿Qué clase de ciudad es esta?», con Santiago Motorizado y Mora Sánchez Viamonte, de 107 Faunos. Salió por Laptra, Sonido Muchacho en España y El Brillante en México.",
      "1. Bestia Bebé (2013). El debut, editado por Discos Laptra, ya salió con el nombre corto: el proyecto había dejado atrás el Tom y la Bestia Bebé. El fútbol es uno de sus ejes, y la tapa muestra un equipo amateur con camisetas amarillas. Es el que fijó el mapa de la banda: canciones sobre los amigos, el barrio de Boedo y el fútbol. ¿Cuál es el tuyo?"
    ],
    fuentes: [
      { nombre: "Rock.com.ar: biografía y discografía", url: "https://rock.com.ar/artistas/bestia-bebe" },
      { nombre: "Página/12, suplemento No (2013)", url: "https://www.pagina12.com.ar/diario/suplementos/no/12-6678-2013-10-24.html" },
      { nombre: "Página/12, Radar (2016)", url: "https://www.pagina12.com.ar/diario/suplementos/radar/9-11342-2016-03-13.html" },
      { nombre: "La Nación / Rolling Stone (2021)", url: "https://www.lanacion.com.ar/revista-rolling-stone/la-revancha-de-los-perdedores-tom-quintans-cuenta-la-creacion-de-su-banda-bestia-bebe-nid27012021/" },
      { nombre: "Indie Hoy: reseña de Jungla de metal 2 (2015)", url: "https://indiehoy.com/discos/bestia-bebe-jungla-de-metal-2/" },
      { nombre: "Indie Hoy: Las pruebas destructivas (2017)", url: "https://indiehoy.com/noticias/bestia-bebe-presenta-las-pruebas-destructivas-nuevo-disco-estudio" },
      { nombre: "Indie Hoy: Gracias por nada (2020)", url: "https://indiehoy.com/noticias/bestia-bebe-abraza-la-melancolia-en-su-nuevo-disco-gracias-por-nada" },
      { nombre: "La Capital: Vamos a destruir (2024)", url: "https://www.lacapital.com.ar/zoom/bestia-bebe-presenta-rosario-su-nuevo-disco-vamos-destruir-n10124594.html/amp" },
      { nombre: "DOD Magazine: entrevista (2026)", url: "https://www.dodmagazine.es/entrevista-bestia-bebe-2026/" }
    ]
  },
  {
    id: "quilmes-rock-2027-grilla-por-dia",
    categoria: "Noticias",
    fecha: "2026-12-02",
    titulo: "Quilmes Rock 2027 publicó la grilla por día: Él Mató toca el sábado 17 de abril",
    placa: "Quilmes Rock 2027",
    placaDetalle: "Vie 16: Divididos · Catupecu Machu\nSáb 17: Babasónicos · Él Mató\nDom 18: Los Fabulosos Cadillacs · Fito Páez\nPreventa: jueves 3/12, 10 h",
    bajada: "Él Mató a un Policía Motorizado toca el sábado 17 de abril, con Babasónicos. Entradas por día desde el jueves 3 de diciembre a las 10 por EnigmaTickets.",
    imagen: "img/noticias/quilmes-rock-2027-dia-2.jpg",
    credito: "Grilla oficial del sábado 17 de abril: Quilmes Rock / Popart Music.",
    autor: "Indie Popular",
    cuerpo: [
      "El Quilmes Rock 2027 dio a conocer el miércoles 2 de diciembre qué artistas tocan cada día. Él Mató a un Policía Motorizado estará el sábado 17 de abril, en la misma jornada que Babasónicos, Jet, Las Pelotas, Marilina Bertoldi, Mi Amigo Invencible y Virus. El festival se hace el 16, 17 y 18 de abril de 2027; el predio todavía no se anunció.",
      "Viernes 16: Divididos, Cordera de la Cabeza, Ratones Paranoicos, Catupecu Machu, 2 Minutos, Cruzando el Charco, Kapanga, La Mississippi y Turf, entre otros. Catupecu Machu es la novedad del anuncio.",
      "Sábado 17: Babasónicos, Jet, Las Pelotas, Él Mató a un Policía Motorizado, Camionero, Fricción, Marilina Bertoldi, Mi Amigo Invencible, Virus y El Último Rockero, entre otros.",
      "En la parte chica del cartel también hay nombres de la escena: Viva Elástico toca el viernes 16, y el sábado 17 están Alex Anwandter, Benito Cerati, Chechi de Marcos, Indios, Rey Mapache y Sunlid, según la grilla oficial.",
      "Domingo 18: Los Fabulosos Cadillacs, Fito Páez, Jorge Drexler, Los Auténticos Caligaris, Alejandro Lerner, Ángela Torres, Bandalos Chinos, Dante Spinetta, Kevin Johansen + The Nada, La Delio Valdez, Los Cafres y Los Tipitos, entre otros. Massacre y Celeste Carballo están confirmados, pero todavía sin día asignado, según La Nación.",
      "La tercera fase de preventa empieza el jueves 3 de diciembre a las 10 por EnigmaTickets y es la primera que incluye entradas por día. La entrada individual de campo cuesta $120.000, el abono de dos días $220.000 y el de tres días $315.000, más cargo por servicio. En el sector VIP con tribuna, los valores son $320.000, $600.000 y $810.000.",
      "Antes del Quilmes Rock, Él Mató cierra el año con dos noches en C Art Media, el 15 y el 16 de diciembre, y el sábado 19 en el Hipódromo de La Plata, dentro de Noches Capitales."
    ],
    fuentes: [
      { nombre: "Grilla oficial (Instagram de Quilmes Rock)", url: "https://www.instagram.com/quilmesrock/" },
      { nombre: "La Nación", url: "https://www.lanacion.com.ar/espectaculos/personajes/quilmes-rock-2027-la-grilla-dia-por-dia-los-regresos-mas-esperados-y-cuanto-cuestan-las-entradas-nid02122026/" },
      { nombre: "MDZ", url: "https://www.mdzol.com/mdz-show/2026/12/2/quilmes-rock-2027-revelo-su-grilla-dia-por-dia-cuando-tocan-divididos-jet-y-catupecu-machu-1999460.html" },
      { nombre: "Data Diario", url: "https://www.datadiario.com/datamusica/quilmes-rock-2027-anuncio-sus-bandas-y-artistas-por-dia-entradas-precios-y-las-fechas-del-festival-202612214300" }
    ]
  },
  {
    id: "lollapalooza-argentina-2027-sideshows",
    categoria: "Noticias",
    fecha: "2026-12-02",
    titulo: "Lollapalooza Argentina 2027 anunció sus sideshows: Geese, The Avalanches, Boy Harsher y más",
    placa: "Sideshows Lolla 2027",
    placaDetalle: "Geese · Vorterix · 11/3\nThe Avalanches · Vorterix · 15/3\nLola Young · C Art Media · 15/3\nBoy Harsher · Niceto · 16/3\nEntradas: All Access",
    bajada: "Siete shows del 10 al 16 de marzo de 2027 en Vorterix, Niceto y C Art Media. Venta general: jueves 3 de diciembre a las 13 por All Access.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Lollapalooza Argentina 2027 anunció el miércoles 2 de diciembre su primer volumen de sideshows: siete shows en Buenos Aires entre el 10 y el 16 de marzo, alrededor del festival, que se hace el 12, 13 y 14 de marzo en el Hipódromo de San Isidro. Las entradas se venden solo por All Access.",
      "Miércoles 10 de marzo: Mind Enterprises en Niceto Club y Midnight Generation en el Teatro Vorterix.",
      "Jueves 11 de marzo: Geese en el Teatro Vorterix.",
      "Lunes 15 de marzo: The Avalanches en el Teatro Vorterix y Lola Young en C Art Media.",
      "Martes 16 de marzo: Boy Harsher en Niceto Club y Leon Bridges en el Teatro Vorterix.",
      "La preventa para Lolla Fam y clientes de Santander Visa empezó el miércoles 2 de diciembre a las 13; la venta general abre el jueves 3 de diciembre a las 13, con todos los medios de pago. El festival adelantó que habrá más sideshows. En la grilla del Lollapalooza, Geese toca el sábado 13 y The Avalanches, Lola Young, Boy Harsher y Leon Bridges, el domingo 14."
    ],
    fuentes: [
      { nombre: "Billboard Argentina", url: "https://billboard.ar/shows/lollapalooza-argentina-2027-el-festival-anuncia-sus-primeros-sideshows/" },
      { nombre: "Filo.news", url: "https://www.filo.news/noticia/2026/12/02/una-fiesta-que-dura-mas-de-tres-dias-lollapalooza-argentina-anuncia-sus-primeros-sideshows-de-2027" },
      { nombre: "Indie Club", url: "https://indieclubargentina.com/lollapalooza-argentina-2027-confirmo-todos-sus-sideshows/" }
    ]
  },
  {
    id: "hojas-por-el-barrio-niceto-humboldt-2026",
    categoria: "Noticias",
    fecha: "2026-12-02",
    titulo: "Hojas por el Barrio presenta Aún que sea en Niceto Humboldt el 19 de diciembre",
    placa: "Hojas por el Barrio · Niceto",
    placaDetalle: "Sábado 19 de diciembre\nNiceto Humboldt, Palermo\nPresenta Aún que sea\nEntradas: Venti · +18",
    bajada: "La banda presenta su disco Aún que sea el sábado 19 de diciembre en Niceto Humboldt, Palermo. Entradas por Venti, para mayores de 18.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Hojas por el Barrio presentará su disco Aún que sea el sábado 19 de diciembre en Niceto Humboldt (Humboldt 1358, Palermo). El show lo anunció el sello Laptra en su newsletter del 1 de diciembre. Las entradas se venden por Venti y el evento es para mayores de 18 años. El horario y los precios todavía no se informaron.",
      "Aún que sea llegó siete años después de Zodíaco y Político, según la reseña que Laptra publicó en junio. La banda cumple 20 años de trayectoria y la integran Lucas Jaubet (voz), Franco Jaubet, Lautaro Pugliese, Fermín Huergo y Juan Francisco Obregoso, «Canki»; Huergo y Canki son la nueva dupla de guitarras. Entre las canciones del disco están «Sintonizar», «Vieja», «Banana», «Souvenir» y «Hojas secas», que lo cierra.",
      "La fecha cae el mismo sábado en que Él Mató a un Policía Motorizado despide el año en el Hipódromo de La Plata, y un día antes de que Bestia Bebé presente Yendo Rápido a Ningún Lugar en C Art Media."
    ],
    fuentes: [
      { nombre: "Laptra: Hojas por el Barrio presenta Aún que sea en Niceto Humboldt", url: "https://laptra.substack.com/p/hojas-por-el-barrio-presenta-aun" },
      { nombre: "Laptra: Aún que sea, el nuevo disco de Hojas por el Barrio", url: "https://laptra.substack.com/p/aun-que-sea-el-nuevo-disco-de-hojas" },
      { nombre: "Venti (entradas)", url: "https://venti.live/evento/hojas-por-el-barrio-presenta-a-n-que-sea-en-humboldt-niceto-club-18-a-os" }
    ]
  },
  {
    id: "peter-hook-the-light-c-art-media-buenos-aires-2027",
    categoria: "Noticias",
    fecha: "2026-12-02",
    titulo: "Peter Hook & The Light toca Unknown Pleasures y Closer de Joy Division en C Art Media",
    placa: "Peter Hook · C Art Media",
    placaDetalle: "Sábado 13 de marzo de 2027\nC Art Media, Chacarita\nUnknown Pleasures + Closer\nEntradas: Passline",
    bajada: "El ex bajista de Joy Division y New Order toca el sábado 13 de marzo de 2027 en C Art Media. Venta por Passline desde el 2 de diciembre.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Peter Hook & The Light, el grupo que lidera el ex bajista de Joy Division y New Order, tocará el sábado 13 de marzo de 2027 en C Art Media (Av. Corrientes 6271, Chacarita). Las entradas salieron a la venta hoy, miércoles 2 de diciembre, a las 12, por Passline. El horario del show y los precios todavía no se informaron.",
      "El repertorio está dedicado a los dos discos de estudio de Joy Division, que la banda tocará completos: Unknown Pleasures, de 1979, y Closer, de 1980.",
      "La fecha porteña cierra una gira latinoamericana que, según Consequence, pasa antes por el Pabellón Oeste de Ciudad de México (5 de marzo), Audio de São Paulo (9 de marzo, con entradas agotadas) y el Teatro Coliseo de Santiago de Chile (11 de marzo).",
      "Hook ya presentó este mismo formato en Buenos Aires: en octubre de 2014 tocó Unknown Pleasures y Closer completos en Niceto Club, según anunció Indie Hoy en ese momento. La noticia llega un día después de que New Order, su ex banda, tocara en Mandarine Park."
    ],
    fuentes: [
      { nombre: "Indie Hoy: Peter Hook & The Light en Argentina", url: "https://indiehoy.com/agenda/peter-hook-the-light-argentina-2027-entradas/" },
      { nombre: "No Son Horas", url: "https://nosonhoras.com.ar/peter-hook-the-light-buenos-aires-130327/" },
      { nombre: "Consequence (gira latinoamericana)", url: "https://consequence.net/2026/11/peter-hook-latin-america-tour-chile-argentina/" },
      { nombre: "Indie Hoy: Peter Hook en Niceto (2014)", url: "https://indiehoy.com/recitales/peter-hook-and-the-light-regresa-a-argentina/" }
    ]
  },
  {
    id: "new-order-mandarine-park-buenos-aires-2026-como-estuvo",
    categoria: "Noticias",
    fecha: "2026-12-02",
    titulo: "New Order en Mandarine Park: 17 canciones y cierre con cinco temas de Joy Division",
    placa: "New Order",
    placaDetalle: "Martes 1 de diciembre\nMandarine Park, Costanera Norte\n17 canciones · 1 h 40 min\nCierre: «Love Will Tear Us Apart»",
    bajada: "New Order tocó el martes 1 de diciembre en Mandarine Park: una hora y 40 minutos, 17 canciones y cinco temas de Joy Division.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "New Order tocó el martes 1 de diciembre en Mandarine Park, en la Costanera Norte de Buenos Aires, como parte de su gira sudamericana de 2026. La fecha tenía a Tricky como invitado. Días antes, la banda había pasado por São Paulo y había cerrado el festival Fauna Primavera en Santiago de Chile.",
      "Según setlist.fm, el show empezó a las 22:30 y terminó a las 00:10: una hora y 40 minutos, con 17 canciones. Cinco fueron de Joy Division, la banda de la que salieron Bernard Sumner, Peter Hook y Stephen Morris tras la muerte de Ian Curtis en 1980.",
      "Abrió con «Transmission», de Joy Division, y siguió con «Ceremony», «Regret», «Age of Consent», «Isolation», «Your Silent Face», «State of the Nation», «Be a Rebel», «Sub-Culture», «Bizarre Love Triangle», «Plastic», «True Faith», «Blue Monday» y «Temptation».",
      "Los bises fueron íntegramente de Joy Division: «Atmosphere», «Shadowplay» y «Love Will Tear Us Apart», la misma canción con la que la banda había cerrado su show en Fauna Primavera, según The Clinic. setlist.fm no registra invitados ni estrenos.",
      "El día anterior, la banda había saludado al público argentino desde su cuenta oficial de X, según Pura Ciudad."
    ],
    fuentes: [
      { nombre: "setlist.fm (setlist de New Order en Mandarine Park)", url: "https://www.setlist.fm/setlist/new-order/2026/mandarine-park-buenos-aires-argentina-13700939.html" },
      { nombre: "Pura Ciudad", url: "https://www.puraciudad.com.ar/new-order-llego-a-buenos-aires-y-expreso-su-entusiasmo-por-tocar-en-la-ciudad/" },
      { nombre: "Billboard Argentina: anuncio del show con Tricky", url: "https://billboard.ar/shows/new-order-vuelve-a-la-argentina-tocara-en-mandarine-park-con-tricky/" },
      { nombre: "The Clinic: balance de Fauna Primavera 2026", url: "https://www.theclinic.cl/2026/11/29/con-the-strokes-en-gran-forma-debuts-largamente-esperados-y-el-cierre-de-new-order-con-love-will-tear-us-apart-el-balance-de-fauna-primavera" }
    ]
  },
  {
    id: "pitchfork-mejores-discos-2026-top-10",
    categoria: "Descubrir",
    fecha: "2026-12-02",
    titulo: "Pitchfork eligió los mejores discos de 2026: Tinashe primero y underscores segunda",
    placa: "Top 10 · Pitchfork",
    placaDetalle: "1. Tinashe · 2. underscores\n3. Cameron Winter\n4. Wendy Eisenberg\n5. Aldous Harding",
    bajada: "Pitchfork publicó su lista de los 50 mejores discos de 2026. Popstar, de Tinashe, quedó primero. Este es el top 10.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Pitchfork publicó su lista anual de los 50 mejores discos de 2026. Según informó Indie Hoy el 1 de diciembre, el sitio tomó lanzamientos editados entre el 2 de diciembre de 2025 y el 30 de noviembre de 2026, con un solo disco por artista. No hay discos argentinos en el top 10. Estos son los diez primeros puestos.",
      "1. Tinashe, Popstar: un disco de 16 canciones que cruza pop, producción electrónica y R&B.",
      "2. underscores, U: el proyecto de April Harper Grey, productora y cantante estadounidense, que tocó este martes 1 de diciembre en Deseo, en Buenos Aires.",
      "3. Cameron Winter, Live at Carnegie Hall: el cantante de Geese registra 12 canciones en vivo, con piano y voz. Es su segundo trabajo solista de larga duración y tiene una parte audiovisual dirigida por Paul Thomas Anderson.",
      "4. Wendy Eisenberg, Wendy Eisenberg: diez canciones de la guitarrista y compositora estadounidense, entre el folk y el country.",
      "5. Aldous Harding, Train on the Island: quinto disco de estudio de la cantautora neozelandesa.",
      "6. Slayyyter, Wor$t Girl In America: su tercer disco, que mezcla electrónica, electroclash y guitarras pesadas.",
      "7. Fine, Jazz Dreams: el disco de la danesa Fine Glindvad Jensen, entre el jazz, el pop y la música lounge.",
      "8. Nirosta Steel, My Skyscraper: armado con grabaciones que Steven Hall acumuló durante décadas, que incluye grabaciones de Arthur Russell.",
      "9. Sideshow, Tigray Funk: 32 canciones del rapero estadounidense.",
      "10. Ana Roxanne, Poem 1: la cantante y compositora estadounidense deja atrás el ambient de sus discos anteriores y pone la voz en primer plano."
    ],
    fuentes: [
      { nombre: "Pitchfork: The 50 Best Albums of 2026", url: "https://pitchfork.com/story/best-albums-2026/" },
      { nombre: "Indie Hoy: Los 10 mejores discos del 2026 según Pitchfork (01/12/2026)", url: "https://indiehoy.com/noticias/los-10-mejores-discos-del-2026-segun-pitchfork/" }
    ]
  },
  {
    id: "viva-elastico-biri-biri-social-club-2-diciembre-2026",
    categoria: "Agenda",
    fecha: "2026-12-02",
    titulo: "Viva Elástico cierra el año hoy en Biri Biri Social Club",
    placa: "Viva Elástico · Hoy",
    placaDetalle: "Miércoles 2 de diciembre, 22 h\nBiri Biri Social Club\nMalabia 1175, CABA\n\nEntradas: Sumo Ticket",
    bajada: "Viva Elástico toca hoy, miércoles 2 de diciembre, a las 22 en Biri Biri Social Club (Malabia 1175). Es su último show del año.",
    imagen: "img/noticias/viva-elastico.jpg",
    credito: "Viva Elástico. Foto: Instagram oficial de la banda.",
    autor: "Indie Popular",
    cuerpo: [
      "Viva Elástico toca hoy, miércoles 2 de diciembre, a las 22 en Biri Biri Social Club (Malabia 1175, Ciudad de Buenos Aires). La banda presenta la fecha como \"La gran final\": un repaso por los temas más cantados y elegidos por el público, y el festejo de cierre de su año en vivo.",
      "La banda llega a esta fecha después de agotar dos shows en Versus, según anunció en su cuenta oficial. Según el flyer oficial, el show empieza puntual a las 22. Quedan las últimas entradas, que se venden por Sumo Ticket."
    ],
    fuentes: [
      { nombre: "Instagram oficial de Viva Elástico", url: "https://www.instagram.com/vivaelastico/" }
    ]
  },
  {
    id: "el-mato-a-un-policia-motorizado-teatro-caupolican-santiago-2027",
    categoria: "Noticias",
    fecha: "2026-12-01",
    titulo: "Él Mató a un Policía Motorizado vuelve a Chile: Teatro Caupolicán, 24 de abril de 2027",
    placa: "Él Mató · Santiago de Chile",
    placaDetalle: "Sábado 24 de abril de 2027\nTeatro Caupolicán, Santiago\n\nEntradas: Puntoticket\nVenta: miércoles 2/12, 12 h",
    bajada: "La banda toca el sábado 24 de abril de 2027 en el Teatro Caupolicán de Santiago. Venta por Puntoticket desde el 2 de diciembre.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Él Mató a un Policía Motorizado confirmó un show en Chile: tocará el sábado 24 de abril de 2027 en el Teatro Caupolicán de Santiago. Según La Rata, las entradas salen a la venta el miércoles 2 de diciembre a las 12 por Puntoticket. Los precios y el horario del show todavía no se informaron.",
      "La relación de la banda platense con el público chileno viene de lejos: sus primeros shows en Santiago fueron en 2012, en 2024 pasó por Lollapalooza Chile y el festival REC, y en 2025 tocó en Fauna Primavera, según repasa La Hora.",
      "Antes, Él Mató cierra el año en Argentina: el martes 15 y el miércoles 16 de diciembre toca en C Art Media (Chacarita) y el sábado 19 despide 2026 en el Hipódromo de La Plata, dentro del ciclo Noches Capitales."
    ],
    fuentes: [
      { nombre: "La Rata", url: "https://www.larata.cl/noticias/2026/11/30/el-mato-a-un-policia-motorizado-vuelve-al-teatro-caupolican/110165/" },
      { nombre: "La Hora", url: "https://lahora.cl/cultura/2026/11/30/el-mato-a-un-policia-motorizado-agenda-concierto-en-el-teatro-caupolican/" }
    ]
  },
  {
    id: "lanzamientos-de-la-semana-30-noviembre-2026",
    categoria: "Noticias",
    fecha: "2026-11-30",
    titulo: "Lanzamientos de la semana: Pomatski, Rey Mapache, Sunlid, Factory Floor y más",
    placa: "Lanzamientos",
    placaDetalle: "Pomatski · Rey Mapache\nLos Hermanos Reid · Sunlid · Indios\nFactory Floor · Star's Revenge\nNinajirachi",
    bajada: "Discos y canciones de la última semana de noviembre, con cinco proyectos argentinos: de Zárate y Villa La Angostura a Rosario.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Estos son los discos y canciones de la escena indie y alternativa que salieron entre el lunes 23 y el domingo 29 de noviembre, más dos lanzamientos argentinos de las semanas anteriores (Rey Mapache, del 11 de noviembre, e Indios, del 19). Esta semana no encontramos lanzamientos de San Miguel ni de la zona noroeste: si tocás por acá y sacaste algo, escribinos.",
      "Pomatski, ¿A qué te referís con cambiar?: el power trio de Zárate (Ramo en guitarra, Alejo en bajo y Mateo en batería) publicó su tercer disco, en el que corre su sonido del rock progresivo hacia un garage con aire noventoso, según Indie Hoy.",
      "Rey Mapache, Supercanciones'26: el trío de Villa La Angostura (Guillermo Meier, Joaquín Brito y Juanse Campos) editó su primer disco de estudio después de tres EP. Son nueve canciones producidas por Juampi Di Cesare y Nicolás Brito junto a la banda, con Facu Rudu y Pilar Gough como invitados en «Canto (a los que vendrán)» y Úrsula Pomelo en «Mi casa se prende fuego».",
      "Los Hermanos Reid, Los Hermanos Reid: debut de la banda hispano-argentina que integran David Rodríguez, Natalia Drago, Charro Bárcena y Gato 107. Garage y noise pop, con un nombre que homenajea a los hermanos Reid de The Jesus and Mary Chain.",
      "Sunlid, «Soy yo!»: la banda porteña que tocó el domingo en el Primavera Sound adelanta su segundo disco, el sucesor de No mires atrás. La canción la coprodujeron con Fernando Matt y el video lo dirigió Rabioso.",
      "Indios, «Será mejor»: el grupo rosarino estrenó un single producido y mezclado por Mateo Rodo.",
      "Factory Floor, One Trip: el grupo británico que lideran Nik Colk Void y Gabriel Gurnsey vuelve con su tercer disco, diez años después de 25 25. Llega tras el show de reencuentro que dieron en 2024 en Mutek Montreal.",
      "Star's Revenge, Star's Revenge II: segundo disco del grupo neoyorquino que forman Olive Faber (Sunflower Bean), Emily Green (Geese), Christian Billard (Turnip King) y Jonny Ceballos (Outremont, The Paranoyds).",
      "Ninajirachi, I Love My Computer, All My Friends Are Inside It: la productora australiana reversiona en 20 temas su debut de 2025. Participan Wet Leg, Madeon, Dylan Brady (100 gecs), Frost Children, Mallrat y underscores, que toca este martes 1 de diciembre en Deseo."
    ],
    fuentes: [
      { nombre: "Indie Hoy: 9 discos nuevos para escuchar hoy (27/11/2026)", url: "https://indiehoy.com/noticias/9-discos-nuevos-para-escuchar-hoy-factory-floor-hana-mas/" },
      { nombre: "Indie Hoy: 10 lanzamientos para escuchar esta semana (30/11/2026)", url: "https://indiehoy.com/noticias/10-lanzamientos-para-escuchar-esta-semana-2026-11-30/" },
      { nombre: "Indie Club Argentina: Rey Mapache", url: "https://indieclubargentina.com/rey-mapache-presenta-supercanciones26-rock-con-raices-propias/" },
      { nombre: "2loud2oldmusic: Friday New Releases (27/11/2026)", url: "https://2loud2oldmusic.com/2026/11/27/friday-new-releases-november-27-2026/" }
    ]
  },
  {
    id: "a-perfect-circle-puscifer-malvinas-argentinas-2026",
    categoria: "Noticias",
    fecha: "2026-11-30",
    titulo: "A Perfect Circle y Puscifer en el Malvinas Argentinas: sin celulares y con Thirteenth Step como eje",
    placa: "A Perfect Circle",
    placaDetalle: "Sábado 28 de noviembre\nMicroestadio Malvinas Argentinas\nCon Puscifer\nShow sin celulares\n15 canciones",
    bajada: "Maynard James Keenan tocó dos veces la misma noche, con Puscifer y con A Perfect Circle, en un show sin celulares en el Malvinas Argentinas.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "A Perfect Circle y Puscifer, las dos bandas de Maynard James Keenan, tocaron el sábado 28 de noviembre en el Microestadio Malvinas Argentinas, en la ciudad de Buenos Aires. Abrieron el grupo argentino RAMEN y el humorista y guitarrista estadounidense Dave Hill. A Perfect Circle volvía al país trece años después de su primera visita, en 2013, según Metal-Daze.",
      "Antes de cada show se pidió al público que no usara el celular. En el caso de Puscifer, el pedido llegó en pantalla, con versiones animadas de Keenan y Carina Round. La crónica de Metal-Daze también remarcó el calor dentro del estadio, que se volvió muy difícil de soportar antes de A Perfect Circle.",
      "Puscifer presentó canciones de Normal Isn't, como «Self Evident», que abrió el set, «Normal Isn't», «Bad Wolf» y «The Algorithm», y sumó «Momma Sed», «Grand Canyon» y «The Remedy». Cerró con «A Public Stoning», con Dave Hill en guitarra. En esta banda, Keenan estuvo casi todo el tiempo al frente del escenario.",
      "A Perfect Circle tocó unos 90 minutos, de 21:50 a 23:20, con un intervalo de diez minutos, según setlist.fm. Thirteenth Step (2003) aportó cinco de las 15 canciones. Después de la intro grabada de «War Pigs», de Black Sabbath, el set fue: «The Package», «Weak and Powerless», «Disillusioned», «The Doomed», «Rose», «Gravity», «To Whom It May Concern», «TalkTalk», «3 Libras», «The Outsider», «Counting Bodies Like Sheep to the Rhythm of the War Drums», «The Noose», «Starless» y «Judith».",
      "A diferencia de lo que hizo con Puscifer, Keenan cantó desde el fondo del escenario y dejó el frente a Billy Howerdel, fundador del grupo. Completaron la formación Matt McJunkins, Greg Edwards y Josh Freese."
    ],
    fuentes: [
      { nombre: "setlist.fm (setlist de A Perfect Circle)", url: "https://www.setlist.fm/setlist/a-perfect-circle/2026/estadio-cubierto-malvinas-argentinas-buenos-aires-argentina-b7711aa.html" },
      { nombre: "Metal-Daze: crónica del show", url: "https://metaldazeweb.com/a-perfect-circle-puscifer-en-vivo-en-argentina-desconectarse-para-volver-a-encontrarse/" },
      { nombre: "Metal-Daze: previa del show", url: "https://metaldazeweb.com/a-perfect-circle-y-puscifer-en-argentina-maynard-en-dos-dimensiones/" }
    ]
  },
  {
    id: "american-football-casa-tapa-cosas-que-no-sabias",
    categoria: "Descubrir",
    fecha: "2026-11-30",
    titulo: "American Football: 7 cosas que no sabías de la casa de la tapa",
    placa: "7 datos",
    placaDetalle: "American Football\nLa casa de la tapa\n704 W. High Street\nUrbana, Illinois",
    bajada: "La casa del primer disco de American Football está en Urbana, la banda la compró en 2023 y hoy se alquila. Siete datos sobre la tapa más famosa del emo.",
    imagen: "img/noticias/american-football.jpg",
    credito: "American Football en vivo. Foto: Instagram oficial de la banda.",
    galeria: ["img/noticias/american-football-lp2.jpg"],
    creditoGaleria: "Tapa del segundo disco de American Football (2016), fotografiada dentro de la casa.",
    autor: "Indie Popular",
    cuerpo: [
      "La casa que aparece en la tapa del primer disco de American Football, de 1999, se convirtió en un lugar de peregrinación para los fans del emo del Medio Oeste de Estados Unidos. La banda, que tiene fecha en nuestra agenda para este miércoles 2 de diciembre en C Art Media, terminó comprándola. Estos son siete datos sobre ella.",
      "1. Está en el 704 de West High Street, en Urbana, Illinois, frente al campus de la Universidad de Illinois. Es una casa de madera blanca de tres dormitorios construida en 1893.",
      "2. La foto de la tapa la sacó en 1999 Chris Strong, un artista de la zona. Hay una X tallada en la vereda que marca el lugar exacto desde donde la tomó.",
      "3. Ninguno de los integrantes vivió ahí. Mike Kinsella lo contó en una entrevista de 2014 con The Line of Best Fit.",
      "4. Cuando la banda volvió, la casa siguió en escena: la tapa del disco de 2016 se hizo ahí, se filmó el video de «Never Meant» y fue la imagen de fondo de la gira de regreso.",
      "5. En 2020, durante la pandemia, fue el escenario de «Nether Meant», uno de los primeros recitales virtuales hechos dentro del videojuego Minecraft.",
      "6. En mayo de 2023, ante la posibilidad de que la demolieran para construir departamentos, la compraron entre la banda, su sello Polyvinyl, el fotógrafo Chris Strong, Atiba Jefferson y el colectivo Open House Contemporary.",
      "7. Desde agosto de 2024, renovada, funciona como espacio creativo y se puede alquilar por Airbnb para dormir, hacer retiros de escritura o eventos chicos. En Google Maps figura como «lugar de culto»."
    ],
    fuentes: [
      { nombre: "Stereogum: American Football compró la casa (2023)", url: "https://stereogum.com/2222775/american-football-bought-the-iconic-american-football-house/news" },
      { nombre: "Stereogum: la casa en Airbnb (2024)", url: "https://stereogum.com/2277307/the-american-football-house-is-on-airbnb-now/news" },
      { nombre: "Loudwire", url: "https://loudwire.com/what-happened-house-american-football-self-titled-debut-album/" },
      { nombre: "Polyvinyl Records", url: "https://polyvinylrecords.com/news/5931" },
      { nombre: "Uproxx", url: "https://uproxx.com/indie/american-football-buy-house-album-cover" }
    ]
  },
  {
    id: "incubus-light-grenades-20-anos",
    categoria: "Descubrir",
    fecha: "2026-11-28",
    titulo: "Incubus: Light Grenades cumple 20 años",
    placa: "20 años",
    placaDetalle: "Incubus · Light Grenades\n28 de noviembre de 2006\nProducción: Brendan O'Brien\nN.º 1 en Billboard",
    bajada: "El disco de «Anna Molly» y «Dig» salió el 28 de noviembre de 2006 en Estados Unidos y debutó en el primer puesto del Billboard 200.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Light Grenades, el disco de Incubus producido por Brendan O'Brien, salió en Estados Unidos el 28 de noviembre de 2006 por Epic Records y hoy cumple 20 años. En Europa se había publicado cuatro días antes, el 24 de noviembre.",
      "La banda lo grabó entre enero y julio de 2006 en el Henson Recording Studio de Hollywood y en Southern Tracks, en Atlanta. En su primera semana vendió 165.000 copias en Estados Unidos y debutó en el puesto 1 del Billboard 200.",
      "Las canciones que lo definen son los cuatro cortes de difusión: «Anna Molly», el primero, lanzado en septiembre de 2006; «Dig», «Oil and Water» y «Love Hurts». El disco abre con «Quicksand» y tiene un tema partido en dos, «Earth to Bella», con una parte en el medio y otra en el cierre.",
      "Un dato poco conocido: la percusión de «Paper Shoes» no salió de una batería. Los músicos la armaron golpeándose el pecho y la cabeza. Sobre el título, Brandon Boyd explicó en 2006 a la revista Kerrang! que tenía que ver con redefinir la idea de un arma.",
      "¿Cuál es tu canción favorita de Light Grenades?"
    ],
    fuentes: [
      { nombre: "Wikipedia (Light Grenades)", url: "https://en.wikipedia.org/wiki/Light_Grenades" },
      { nombre: "Long Beach Current", url: "https://lbcurrent.com/uncategorized/2006/12/14/incubus-releases-its-sixth-album-light-grenades/" },
      { nombre: "Daily Bruin", url: "https://dailybruin.com/2006/11/27/soundbite-incubus-034light-gre/" }
    ]
  },
  {
    id: "santiago-motorizado-camping-bariloche-2027",
    categoria: "Noticias",
    fecha: "2026-11-28",
    titulo: "Santiago Motorizado toca en Camping Bariloche 2027: fecha, lugar y grilla completa",
    placa: "Santiago Motorizado",
    placaDetalle: "Camping Bariloche 2027\nJueves 21 de enero\nCirse Club de Lago, Bariloche\nCon Javiera Mena\nEntradas: Fever",
    bajada: "Santiago Motorizado comparte fecha con Javiera Mena el jueves 21 de enero en Cirse Club de Lago, Bariloche. Entradas por Fever.",
    imagen: "",
    autor: "Indie Popular",
    cuerpo: [
      "Santiago Motorizado toca el jueves 21 de enero de 2027 en el festival Camping Bariloche, en Cirse Club de Lago, a orillas del Nahuel Huapi. Comparte la fecha con Javiera Mena. Las entradas se venden por Fever, con distintas etapas de venta y beneficios para residentes de la Patagonia.",
      "El festival se hace los cuatro jueves de enero. Jueves 7, en la Sociedad Rural de Bariloche, que se suma por primera vez como sede: Dillom, Juana Rozas, Broke Carrey, Las Hermanas Trucco, Outro + Melodrumma, Lumtz y fiesta final a cargo de Zuker.",
      "Las otras tres fechas son en Cirse Club de Lago. Jueves 14: Virus y Mesa Midi. Jueves 21: Javiera Mena y Santiago Motorizado. Jueves 28: Perras on the Beach y MissLupe.",
      "Por ahora no se informaron horarios ni precios.",
      "Antes, Santiago Motorizado cierra la gira de El Retorno el viernes 4 de diciembre en Deseo (Av. Chorroarín 1040). El domingo 29 de noviembre toca en el Primavera Sound Buenos Aires, a las 16:55 en el escenario Heineken."
    ],
    fuentes: [
      { nombre: "Ámbito", url: "https://www.ambito.com/espectaculos/el-festival-camping-bariloche-confirma-su-edicion-2027-dillom-virus-javiera-mena-santiago-motorizado-y-mas-n6349749" },
      { nombre: "Indie Hoy", url: "https://indiehoy.com/recitales/camping-bariloche-anuncia-su-edicion-2027-con-dillom-perras-on-the-beach-y-mas/" },
      { nombre: "NewsDigitales", url: "https://www.newsdigitales.com/entretenimiento/351052-camping-2027-confirmo-a-dillom-virus-y-javiera-mena-para-su-nueva-edicion-en-bariloche/" }
    ]
  },
  {
    id: "bestia-bebe-c-art-media-2026",
    categoria: "Agenda",
    fecha: "2026-11-25",
    titulo: "Bestia Bebé despide el año en C Art Media con Yendo Rápido a Ningún Lugar",
    placa: "Bestia Bebé",
    placaDetalle: "Yendo Rápido a Ningún Lugar\nDomingo 20 de diciembre\nC Art Media, Chacarita\nEntradas: Passline",
    bajada: "La banda presenta su sexto disco el domingo 20 de diciembre en C Art Media, Chacarita. Entradas por Passline.",
    imagen: "img/noticias/bestia-bebe.jpg",
    credito: "Bestia Bebé. Foto: Instagram oficial de la banda.",
    autor: "Indie Popular",
    cuerpo: [
      "Bestia Bebé toca el domingo 20 de diciembre en el Complejo C Art Media (Av. Corrientes 6271, Chacarita), donde presenta oficialmente Yendo Rápido a Ningún Lugar, su sexto disco de estudio. Las entradas anticipadas se venden por Passline.",
      "Discos Laptra anunció la fecha como la despedida del año de la banda: «La noche promete un repaso por Yendo Rápido a Ningún Lugar (2026) y los himnos de siempre».",
      "El disco reúne diez canciones y salió por Primavera Labels. La formación actual es Tom Quintans (voz y guitarra), Polaco Ocorso (batería), Chicho Guisolfi (bajo) y Marki Canosa (guitarra).",
      "Diciembre llega cargado para la escena: Santiago Motorizado cierra la gira de El Retorno el 4 de diciembre en Deseo, y El Mató a un Policía Motorizado toca el 15 y el 16 en C Art Media y el 19 en el Hipódromo de La Plata."
    ],
    fuentes: [
      { nombre: "Discos Laptra", url: "https://laptra.substack.com/p/bestia-bebe-despide-el-ano-en-el" },
      { nombre: "Passline", url: "https://www.passline.com/eventos/bestia-bebe-presenta-yendo-rapido-a-ningun-lugar-569793" },
      { nombre: "Ámbito", url: "https://www.ambito.com/espectaculos/bestia-bebe-presenta-su-nuevo-disco-un-show-buenos-aires-como-y-donde-comprar-las-entradas-n6340617" },
      { nombre: "FM La Boca", url: "https://fmlaboca.com.ar/bestia-bebe-c-art-media-20-diciembre-2026/" }
    ]
  },
  {
    id: "johnny-marr-c-art-media-noviembre-2026",
    categoria: "Agenda",
    fecha: "2026-11-25",
    titulo: "Johnny Marr presenta The Age of Everything este jueves en C Art Media",
    placa: "Johnny Marr",
    placaDetalle: "The Age of Everything\nJueves 26 de noviembre\nC Art Media, Chacarita\nEntradas: Passline",
    bajada: "El exguitarrista de The Smiths toca el jueves 26 de noviembre en C Art Media, Chacarita, con las canciones de su quinto disco solista.",
    imagen: "img/noticias/johnny-marr.jpg",
    credito: "Johnny Marr. Foto: Instagram oficial del artista.",
    autor: "Indie Popular",
    cuerpo: [
      "Johnny Marr se presenta el jueves 26 de noviembre en el Complejo C Art Media (Av. Corrientes 6271, Chacarita). Las entradas se venden por Passline y, según la agenda de Indie Hoy, parten de $95.000.",
      "El guitarrista llega con The Age of Everything, su quinto álbum de estudio como solista, que salió el 2 de octubre con diez canciones. El primer adelanto fue «Spin».",
      "Marr fue guitarrista de The Smiths. Además de su carrera solista, colaboró con Pet Shop Boys y participó junto a Hans Zimmer en la música de No Time to Die, la película de James Bond.",
      "La fecha abre una semana cargada en Buenos Aires: el sábado 28 y el domingo 29 se hace el Primavera Sound en el Club Ciudad, y el martes 1 de diciembre New Order toca en Mandarine Park."
    ],
    fuentes: [
      { nombre: "Indie Hoy", url: "https://indiehoy.com/recitales/johnny-marr-vuelve-a-la-argentina-fecha-lugar-y-entradas/" },
      { nombre: "Indie Hoy (agenda)", url: "https://indiehoy.com/agenda/johnny-marr-argentina-2026/" },
      { nombre: "Tiempo Argentino", url: "https://www.tiempoar.com.ar/ta_article/johnny-marr-argentina/" }
    ]
  },
  {
    id: "lollapalooza-argentina-2027-grilla-por-dia",
    categoria: "Noticias",
    fecha: "2026-11-25",
    titulo: "Lollapalooza Argentina 2027: quién toca cada día en el Hipódromo de San Isidro",
    placa: "Lollapalooza 2027",
    placaDetalle: "Vie 12: The Killers · Fontaines D.C.\nSáb 13: Travis Scott · Queens of the Stone Age\nDom 14: Charli xcx · Cage the Elephant\nHipódromo de San Isidro",
    bajada: "The Killers el viernes 12, Travis Scott y TINI el sábado 13, Charli xcx el domingo 14 de marzo. Las Sombras tocan el viernes.",
    imagen: "img/noticias/lollapalooza-2027-grilla.jpg",
    credito: "Grilla oficial de Lollapalooza Argentina 2027.",
    galeria: ["img/noticias/las-sombras-2.jpg"],
    creditoGaleria: "Las Sombras, que tocan el viernes 12. Foto: Instagram oficial de la banda.",
    autor: "Indie Popular",
    cuerpo: [
      "Lollapalooza Argentina 2027 se hará el viernes 12, el sábado 13 y el domingo 14 de marzo en el Hipódromo de San Isidro. El festival ya publicó qué artistas tocan cada día y las entradas diarias están a la venta por All Access.",
      "Viernes 12: The Killers, The Neighbourhood, Fontaines D.C., The Prodigy, Dillom, RAYE, Malcolm Todd, ADÉLA y Boys Noize, entre otros. Ese día también toca Las Sombras, junto a Kchiporros, Natalia Lacunza, Joaco Burgos, Sol Porro y Pato Mallet.",
      "Sábado 13: Travis Scott, TINI, Queens of the Stone Age, Rawayana, Geese, SLAYYYTER, Four Tet, Angine de Poitrine, Die Spitz, Un Poco de Ruido, Francisca Valenzuela, Juana Rozas, Ara y Hellolola, entre otros.",
      "Domingo 14: Charli xcx, David Guetta, Sombr, Dominic Fike, Cage the Elephant, Lola Young, Leon Bridges, The Avalanches, Boy Harsher, Snow Strippers, Usted Señalemelo, Daniela Spalla, Violet Grohl y La Ramona, entre otros.",
      "La entrada de un día en preventa 1 cuesta $195.000 más cargo por servicio, según Perfil. También se vende el abono para las tres jornadas."
    ],
    fuentes: [
      { nombre: "Perfil", url: "https://perfil.com/entretenimiento/lollapalooza-argentina-2027-confirmo-su-grilla-dia-por-dia-quienes-tocan-y-como-comprar-entradas-a50-ahE1f9A0JDUP" },
      { nombre: "Indie Hoy", url: "https://indiehoy.com/noticias/lollapalooza-argentina-2027-anuncia-su-lineup-por-dia/" }
    ]
  },
  {
    id: "the-strokes-is-this-it-edicion-estados-unidos-curiosidad",
    categoria: "Descubrir",
    fecha: "2026-11-25",
    titulo: "The Strokes: por qué Is This It salió distinto en Estados Unidos",
    placa: "Is This It",
    placaDetalle: "The Strokes · 2001\nOtra tapa en Estados Unidos\nUna canción reemplazada\nDespués del 11 de septiembre",
    bajada: "La edición estadounidense del debut de The Strokes cambió la tapa, se demoró dos semanas y reemplazó «New York City Cops» por «When It Started».",
    imagen: "img/noticias/is-this-it-original.jpg",
    credito: "Tapa original de Is This It. Foto: Colin Lane.",
    galeria: ["img/noticias/is-this-it-eeuu.jpg"],
    creditoGaleria: "Tapa de la edición estadounidense de Is This It.",
    autor: "Indie Popular",
    cuerpo: [
      "Is This It, el primer disco de The Strokes, salió en Australia a fines de julio de 2001 y en el Reino Unido el 27 de agosto, donde debutó en el puesto 2 del ranking de álbumes. En Estados Unidos, el país de la banda, iba a publicarse el 25 de septiembre. Los atentados del 11 de septiembre en Nueva York cambiaron ese plan.",
      "La edición estadounidense en CD se postergó hasta el 9 de octubre y perdió una canción: «New York City Cops», cuyo estribillo dice que los policías de la ciudad no son muy inteligentes. La banda decidió reemplazarla por «When It Started» después de ver la respuesta de la policía neoyorquina durante la tragedia. El vinilo estadounidense conservó el tema original.",
      "La tapa también es otra. En el resto del mundo, el disco muestra una foto de Colin Lane: la cadera de una mujer, su novia de entonces, con una mano enfundada en un guante de cuero apoyada encima. En Estados Unidos se usó una imagen de partículas subatómicas en una cámara de burbujas, que antes había aparecido en The Nature of Things (1988), un disco de Bruce BecVar.",
      "The Strokes toca el domingo 29 de noviembre a las 22:30 en el escenario Primavera del Primavera Sound Buenos Aires, en el Club Ciudad."
    ],
    fuentes: [
      { nombre: "Wikipedia (Is This It)", url: "https://en.wikipedia.org/wiki/When_It_Started" },
      { nombre: "NME", url: "https://www.nme.com/blogs/nme-blogs/the-strokes-is-this-it-facts-769267" },
      { nombre: "InsideHook", url: "https://www.insidehook.com/music/9-11-alters-debut" }
    ]
  },
  {
    id: "attaque-77-movistar-arena-2027",
    categoria: "Noticias",
    fecha: "2026-11-25",
    titulo: "Attaque 77 celebra sus 40 años en el Movistar Arena: fecha, precio y venta de entradas",
    placa: "Attaque 77",
    placaDetalle: "40 años\nViernes 23 de abril de 2027\nMovistar Arena\nEntradas: $77.000 · venta desde el 1/12",
    bajada: "Attaque 77 toca el viernes 23 de abril de 2027 en el Movistar Arena por sus 40 años. Entradas a $77.000 desde el martes 1 de diciembre.",
    imagen: "img/noticias/attaque-77.jpg",
    credito: "Attaque 77. Foto: prensa.",
    autor: "Indie Popular",
    cuerpo: [
      "Attaque 77 celebrará sus 40 años con un show el viernes 23 de abril de 2027 en el Movistar Arena (Humboldt 450, Villa Crespo). Las entradas tienen un valor único de $77.000 para todos los sectores y salen a la venta el martes 1 de diciembre a las 13 en la web del estadio.",
      "La banda sube al escenario con la formación de Mariano Martínez (voz y guitarra), Luciano Scaglione (bajo) y Leonardo De Cecco (batería). Attaque 77 se formó en 1987 en Buenos Aires y tiene más de quince discos, entre ellos El cielo puede esperar (1990), el de \"Hacelo por mí\". Su último álbum de estudio es Triángulo de fuerza (2019).",
      "El aniversario también pasará por el festival Vive Latino, en la Ciudad de México, en marzo de 2027."
    ],
    fuentes: [
      { nombre: "Ámbito", url: "https://www.ambito.com/espectaculos/attaque-77-celebra-sus-40-anos-un-show-buenos-aires-como-y-donde-comprar-las-entradas-n6349048" },
      { nombre: "La Coope 102.7", url: "https://www.lacoope.net/musica/attaque-77-vuelve-escenarios-celebra-sus-40-anos-movistar-arena-n23677" },
      { nombre: "Filo.news", url: "https://www.filo.news/noticia/2026/11/25/vuelve-attaque-77-y-festeja-sus-40-anos" },
      { nombre: "Rocktambulos", url: "https://rocktambulos.com/attaque-77-vuelve-a-los-escenarios-y-celebrara-sus-40-anos/" }
    ]
  },
  {
    id: "pixies-movistar-arena-abril-2027",
    categoria: "Noticias",
    fecha: "2026-11-25",
    titulo: "Pixies en el Movistar Arena: fecha, entradas y la gira sudamericana de 2027",
    placa: "Pixies",
    placaDetalle: "Domingo 4 de abril de 2027\nMovistar Arena\nEntradas desde $75.000",
    bajada: "La banda de Black Francis toca el domingo 4 de abril de 2027 en el Movistar Arena. Las entradas están a la venta desde $75.000.",
    imagen: "img/noticias/pixies.jpg",
    credito: "Pixies. Foto: prensa (Indie Folks).",
    autor: "Indie Popular",
    cuerpo: [
      "Pixies se presentará el domingo 4 de abril de 2027 en el Movistar Arena (Humboldt 450, Villa Crespo). Las entradas, desde $75.000, se venden a través de la web del estadio. El show lo presenta Indie Folks.",
      "Será la cuarta visita de la banda de Boston a la Argentina desde su debut en el país en 2010, y la primera en cinco años.",
      "La fecha forma parte de una gira por Sudamérica que incluye Santiago de Chile (29 de marzo), São Paulo (9 de abril), Lima (15 de abril) y Bogotá (17 de abril)."
    ],
    fuentes: [
      { nombre: "Consequence", url: "https://concerts.consequence.net/articles/pixies-return-to-argentina-2027" },
      { nombre: "Indie Hoy", url: "https://indiehoy.com/recitales/pixies-en-argentina-fecha-lugar-y-entradas/" },
      { nombre: "Tiempo Argentino", url: "https://www.tiempoar.com.ar/ta_article/pixies-argentina/" },
      { nombre: "Billboard Brasil", url: "https://billboard.com.br/pixies-volta-ao-brasil-para-show-unico-em-2027/" }
    ]
  },
  {
    id: "las-sombras-hestald-cc-matienzo-noviembre-2026",
    categoria: "Agenda",
    fecha: "2026-11-25",
    titulo: "Las Sombras y Hestald tocan este viernes en CC Matienzo",
    placa: "Las Sombras + Hestald",
    placaDetalle: "Viernes 27 de noviembre\n21 h\nCC Matienzo",
    bajada: "Las Sombras comparten fecha con Hestald el viernes 27 de noviembre a las 21 h en el Centro Cultural Matienzo.",
    imagen: "img/noticias/las-sombras.jpg",
    credito: "Las Sombras. Foto: Instagram oficial de la banda.",
    galeria: ["img/noticias/hestald.jpg"],
    creditoGaleria: "Hestald. Foto: Instagram oficial de Las Sombras.",
    autor: "Indie Popular",
    cuerpo: [
      "Las Sombras se presentan el viernes 27 de noviembre en el Centro Cultural Matienzo, en la Ciudad de Buenos Aires, junto a Hestald. La puerta abre a las 21 h y las entradas se consiguen a través del enlace de la cuenta oficial de la banda.",
      "La banda, formada por músicos pampeanos, anunció además que tocará en Lollapalooza Argentina 2027."
    ],
    fuentes: [
      { nombre: "Instagram de Las Sombras", url: "https://www.instagram.com/las.sombras/" }
    ]
  },
  {
    id: "primavera-sound-2026-grilla-por-dia",
    categoria: "Noticias",
    fecha: "2026-11-24",
    titulo: "Primavera Sound BA: los horarios de cada día",
    bajada: "Gorillaz cierra el sábado a las 21:25 y The Strokes el domingo a las 22:30. La música arranca a las 14:15.",
    imagen: "img/primavera-lineup-oficial.jpg",
    encuadre: "center top",
    credito: "Imágenes oficiales: Primavera Sound Buenos Aires / Popart Music",
    autor: "Indie Popular",
    cuerpo: [
      "El festival publicó los horarios para el sábado 28 y el domingo 29 de noviembre en el Club Ciudad de Buenos Aires, en Núñez. Hay tres escenarios: Heineken, Primavera y Barcelona. La música arranca a las 14:15 los dos días.",
      "Sábado 28: Gorillaz toca de 21:25 a 22:55 en el escenario Heineken. Antes pasan Yung Lean (19:10), CMAT (20:15) y Ecco2k (20:15). La noche cierra con Danny L Harle y John Talabot hasta las 00:00.",
      "Domingo 29: The Strokes toca de 22:30 a 23:45 en el escenario Primavera. Antes, FKA twigs (19:50), Lily Allen (21:20), Courtney Barnett (17:50) y underscores (19:00).",
      "Artistas argentinos del sábado: El Nota (15:00, Primavera), Juliana Gattas (16:20, Primavera), Marilina Bertoldi (17:10, Heineken) y Jaime Sin Tierra (19:00, Barcelona).",
      "Artistas argentinos del domingo: Pizza (14:15, Barcelona), Fin del Mundo (14:30, Heineken), Santiago Motorizado (16:55, Heineken) y Juana Molina (18:45, Heineken).",
      "Cambios en la grilla: Nation of Language canceló su gira por Sudamérica por motivos de salud y Cara Delevingne no se presentará por motivos ajenos a la producción. Babeblade pasó del sábado al domingo.",
      "Para quienes no vayan: Disney+ transmite en vivo los escenarios principales para Latinoamérica de habla hispana, desde las 14:30 el sábado y desde las 13:45 el domingo (hora argentina). Conducen Bebe Contepomi y Lara Gianina, y los shows quedan disponibles 30 días en la plataforma.",
      "Indie Popular cubrirá las dos jornadas. La cobertura se publicará en nuestro Instagram y en esta web."
    ],
    fuentes: [
      { nombre: "El Destape", url: "https://www.eldestapeweb.com/cultura/donde-ver-online-primavera-sound-buenos-aires-esta-forma-2026112795835" },
      { nombre: "TotalMedios", url: "https://www.totalmedios.com/nota/65903/primavera-sound-buenos-aires-2026-donde-ver-en-vivo-los-shows-de-gorillaz-y-the-strokes" },
      { nombre: "Data Diario", url: "https://www.datadiario.com/datamusica/guia-completa-primavera-sound-buenos-aires-2026-entradas-transportes-artistas-horarios-transmicion-y-todo-lo-que-tenes-que-saber-2026112415320" }
    ],
    galeria: [
      "img/primavera-grilla-sabado.jpg",
      "img/primavera-grilla-domingo.jpg"
    ]
  },
  {
    id: "el-mato-a-un-policia-motorizado-c-art-media-2026",
    categoria: "Noticias",
    fecha: "2026-11-24",
    titulo: "Él Mató a un Policía Motorizado toca dos noches en C Art Media: 15 y 16 de diciembre",
    placa: "Él Mató · C Art Media",
    placaDetalle: "Martes 15 y miércoles 16\nde diciembre\n\nC Art Media, Chacarita\nEntradas: Passline",
    bajada: "La banda hace dos shows el 15 y 16 de diciembre en C Art Media, Chacarita, y cierra el año el 19 en el Hipódromo de La Plata.",
    imagen: "img/noticias/el-mato.jpg",
    credito: "Él Mató a un Policía Motorizado. Foto: Instagram oficial de la banda.",
    autor: "Indie Popular",
    cuerpo: [
      "Él Mató a un Policía Motorizado se presentará el martes 15 y el miércoles 16 de diciembre en el Complejo C Art Media (Av. Corrientes 6271, Chacarita). Las entradas se venden por Passline, en localidad única de pie.",
      "Para el show del 16 de diciembre ya se agotó la primera tanda de entradas y se vende la preventa 2, según El Destape.",
      "Los shows llegan después de que la banda agotara el Movistar Arena en septiembre. El cierre del año será el sábado 19 de diciembre en el Hipódromo de La Plata, dentro del ciclo Noches Capitales 2026, con entradas por Livepass."
    ],
    fuentes: [
      { nombre: "Ámbito", url: "https://www.ambito.com/espectaculos/el-mato-un-policia-motorizado-dos-shows-buenos-aires-como-y-donde-comprar-las-entradas-n6347527" },
      { nombre: "El Destape", url: "https://www.eldestapeweb.com/cultura/nuevas-entradas-fecha-mato-policia-motorizado-c-art-media-2026-precios-cuando-toca-20261123162127" },
      { nombre: "Diario Hoy (Noches Capitales)", url: "https://diariohoy.net/espectaculos/noches-capitales-2026-presenta-a-el-mato-a-un-policia-motorizado-288631" }
    ]
  },
  {
    id: "festival-sonico-libre-10-anos-raices-san-miguel-2026",
    categoria: "Agenda",
    fecha: "2026-11-24",
    titulo: "Sónico Libre cumple 10 años con un festival en el Centro Cultural Raíces de San Miguel",
    placa: "Sónico Libre · 10 años",
    placaDetalle: "Lunes 7 de diciembre · 19 h\nC.C. Raíces, San Miguel",
    bajada: "El festival autogestivo celebra su décima edición el lunes 7 de diciembre en San Miguel, con La Acción del Viento, Losa Radiante y más.",
    imagen: "img/noticias/sonico-libre-2026.jpg",
    credito: "Flyer oficial. Diseño: @dellamore.dg.",
    autor: "Indie Popular",
    cuerpo: [
      "El festival Sónico Libre celebra sus 10 años el lunes 7 de diciembre, desde las 19 h, en el Centro Cultural Raíces de San Miguel.",
      "La grilla reúne a La Acción del Viento, Losa Radiante (que presenta Las piezas de mi dispositivo infinito), Proyecto Siberia, Errática, Christian Vaca, Vicky Ruggiero y Aky Heredia, cofundador de Indie Popular. También habrá ferias y material independiente.",
      "Sónico Libre nació hace diez años en la Universidad Nacional de General Sarmiento como un festival autogestivo que combina proyectos de distintos lugares con artistas de la zona.",
      "Las entradas se pagan por transferencia o en la puerta. La anticipada general cuesta $7.000 y se consigue por mensaje directo a la cuenta del festival."
    ],
    fuentes: [
      { nombre: "Instagram de Sónico Libre", url: "https://www.instagram.com/sonico.libre/" },
      { nombre: "Instagram del Centro Cultural Raíces", url: "https://www.instagram.com/raices_centro_cultural/" }
    ]
  },
  {
    id: "santiago-motorizado-deseo-diciembre-2026",
    categoria: "Noticias",
    fecha: "2026-11-24",
    titulo: "Santiago Motorizado cierra la gira de El Retorno en Deseo: últimas entradas",
    placa: "Santiago Motorizado",
    placaDetalle: "Cierre de El Retorno\n\nViernes 4 de diciembre\nDeseo · 21 h",
    bajada: "El cantante de El Mató a un Policía Motorizado despide el viernes 4 de diciembre en Deseo la gira de su primer disco solista.",
    imagen: "img/noticias/santiago-motorizado.jpg",
    credito: "Santiago Motorizado. Foto: Instagram oficial de Santiago Motorizado.",
    autor: "Indie Popular",
    cuerpo: [
      "Santiago Motorizado se presentará el viernes 4 de diciembre a las 21 h en Deseo (Av. Chorroarín 1040) para cerrar la gira de El Retorno, su primer álbum solista. Quedan las últimas entradas, según anunció el propio músico en sus redes.",
      "El Retorno, publicado en 2025, reúne canciones que el líder de El Mató a un Policía Motorizado compuso en distintas épocas de su vida. La gira pasó por Argentina, México y Europa, y tuvo su presentación porteña en el Teatro Gran Rex, con Dillom y Blair como invitados.",
      "«Más allá del final de la Gira del Retorno, estas canciones las vengo tocando hace muchos años, pero llegó el final», escribió Santiago al anunciar la fecha, a la que llamó «la celebración final».",
      "Antes, el domingo 29 de noviembre, tocará a las 16:55 en el escenario Heineken del Primavera Sound Buenos Aires. Las entradas para Deseo se venden por EnigmaTickets."
    ],
    fuentes: [
      { nombre: "Instagram de Santiago Motorizado", url: "https://www.instagram.com/santiagomotorizado/" },
      { nombre: "Indie Hoy (agenda)", url: "https://indiehoy.com/?p=876752" },
      { nombre: "Rolling Stone en Español", url: "https://es.rollingstone.com/arg-el-gesto-de-gloria-de-santiago-motorizado-en-su-primer-gran-rex/" }
    ]
  },
  {
    id: "trueno-movistar-arena-abril-2027",
    categoria: "Noticias",
    fecha: "2026-11-24",
    titulo: "Trueno presenta TURR4ZO en el Movistar Arena: fecha y entradas",
    placa: "Trueno",
    placaDetalle: "TURR4ZO World Tour\n\n11 de abril de 2027\nMovistar Arena",
    bajada: "El rapero de La Boca toca el 11 de abril de 2027 en el Movistar Arena, su primer show en ese estadio. La preventa ya empezó.",
    imagen: "img/noticias/trueno-2026.jpg",
    credito: "Trueno. Foto: Instagram oficial de Trueno.",
    autor: "Indie Popular",
    cuerpo: [
      "Trueno se presentará el 11 de abril de 2027 en el Movistar Arena de Buenos Aires, en el marco del TURR4ZO World Tour. Será su primer show en ese estadio y la preventa de entradas ya comenzó.",
      "El concierto tendrá como eje TURR4ZO, su cuarto álbum de estudio, publicado en abril de 2026, con participaciones de María Becerra, Milo J y Andrés Calamaro, entre otros. La gira lo llevó por Asia, Europa y América, con una presentación en el Fuji Rock Festival de Japón.",
      "La conexión de Trueno con el mundo alternativo pasa por Gorillaz: es el invitado de «The Manifesto», junto al fallecido rapero Proof, una de las canciones de The Mountain, el disco que hoy compite en los Grammy como Mejor Álbum de Música Alternativa. Además, fue telonero de la banda de Damon Albarn en fechas seleccionadas de su gira por Reino Unido e Irlanda en 2026.",
      "La relación viene de antes: en el Quilmes Rock 2022, Trueno subió a improvisar en medio de «Clint Eastwood» durante el show de Gorillaz."
    ],
    fuentes: [
      { nombre: "Perfil", url: "https://perfil.com/arte-cultura/con-una-firma-de-sus-vinilos-trueno-anticipo-lo-que-viene-en-su-primer-show-en-el-movistar-arena-aIYqa5b7sR7J" },
      { nombre: "Minuto Uno", url: "https://www.minutouno.com/espectaculos/trueno-confirmo-su-regreso-la-argentina-un-show-2027-cuando-comprar-las-entradas-n6345173" },
      { nombre: "Rolling Stone en Español", url: "https://es.rollingstone.com/arg-trueno-se-une-a-gorillaz-en-the-manifesto-el-nuevo-adelanto-de-su-proximo-disco/" },
      { nombre: "Rolling Stone", url: "https://www.rollingstone.com/music/music-news/gorillaz-trueno-d12-rapper-proof-new-song-the-manifesto-1235443081/" },
      { nombre: "La Capital", url: "https://www.lacapital.com.ar/zoom/gorillaz-adelanta-su-nuevo-disco-una-cancion-junto-trueno-n10223367.html" }
    ]
  },
  {
    id: "faith-no-more-alice-in-chains-mastodon-estadio-ferro-2027",
    categoria: "Noticias",
    fecha: "2026-11-24",
    titulo: "Faith No More vuelve a la Argentina con Alice In Chains y Mastodon: fecha y lugar",
    placa: "Faith No More",
    placaDetalle: "+ Alice In Chains\n+ Mastodon\n\n7 de noviembre de 2027\nEstadio Ferro",
    bajada: "La banda de Mike Patton toca el 7 de noviembre de 2027 en el Estadio Ferro, con Alice In Chains y Mastodon como invitados.",
    imagen: "img/noticias/faith-no-more-2027.jpg",
    credito: "Faith No More. Foto: Travis Shinn.",
    autor: "Indie Popular",
    cuerpo: [
      "Faith No More tocará el domingo 7 de noviembre de 2027 en el Estadio Ferro, en Caballito, con Alice In Chains y Mastodon como invitados especiales. Será su primera presentación en el país en doce años.",
      "La fecha forma parte del Faith No More South America Tour 2027, anunciado el 17 de noviembre. La gira empieza el 29 de octubre en São Paulo (Nubank Parque) y sigue el 31 de octubre en Curitiba (Arena da Baixada) y el 4 de noviembre en Santiago de Chile (Parque Cerrillos), antes de cerrar en Buenos Aires.",
      "Antes de esta gira, Faith No More se presentará el 15 de enero de 2027 junto a System of a Down en el estadio Maracaná de Río de Janeiro.",
      "La fecha de venta de entradas para el show de Buenos Aires todavía no fue informada. Indie Popular actualizará la información cuando se anuncie."
    ],
    fuentes: [
      { nombre: "Tiempo Argentino", url: "https://www.tiempoar.com.ar/ta_article/faith-no-more-argentina-alice-in-chains-mastodon/" },
      { nombre: "Indie Hoy (agenda)", url: "https://indiehoy.com/?p=879545" },
      { nombre: "The Music Universe", url: "https://themusicuniverse.com/faith-no-more-reveals-2027-south-american-tour-dates/" },
      { nombre: "El Dínamo", url: "https://www.eldinamo.cl/entretencion/2026/11/17/faith-no-more-vuelve-a-chile-la-banda-de-mike-patton-confirma-su-regreso-para-noviembre-2027/" }
    ]
  },
  {
    id: "aky-heredia-la-amistad-sonora-aniversario",
    categoria: "Cobertura",
    fecha: "2026-11-24",
    titulo: "Aky Heredia en el primer aniversario de La Amistad Sonora",
    bajada: "El ciclo de San Miguel celebró su primer año con un homenaje a The Clash. Registramos el set de Aky Heredia.",
    imagen: "img/las-aniversario/aky-01.jpg",
    credito: "Fotos: Matías Silva",
    autor: "Indie Popular",
    cuerpo: [
      "El domingo 22 de noviembre, La Amistad Sonora festejó su primer año con una edición especial en San Miguel, en España y Sarmiento. La fecha fue de 18 a 24 h y tuvo como eje un homenaje a The Clash x Radio Kapital, con Christian Vaca y Aky Heredia en la grilla.",
      "La jornada sumó selectores pasando vinilos, stands de música, pintura en vivo de Eluxbe y swing a cargo de Contraluz.",
      "Aky Heredia se presentó en formato solista, con guitarra criolla y una pandereta que marcaba el pulso desde el pie.",
      "La música de Aky Heredia está disponible en Spotify. En Instagram: @akyheredia."
    ],
    galeria: [
      "img/las-aniversario/aky-02.jpg",
      "img/las-aniversario/aky-03.jpg",
      "img/las-aniversario/aky-04.jpg",
      "img/las-aniversario/aky-07.jpg",
      "img/las-aniversario/aky-06.jpg",
      "img/las-aniversario/aky-08.jpg"
    ]
  },
  {
    id: "grammy-2027-nominados-argentinos-gorillaz",
    categoria: "Noticias",
    fecha: "2026-11-24",
    titulo: "Grammy 2027: Ca7riel y Paco Amoroso, Milo J, Fito Páez y Gorillaz, entre los nominados",
    placa: "Grammy 2027",
    placaDetalle: "Ca7riel y Paco Amoroso\nMilo J\nFito Páez\nGorillaz\n\n7 de febrero · Los Ángeles",
    bajada: "Tres discos argentinos compiten en Mejor Álbum de Rock Latino o Alternativo. La ceremonia será el 7 de febrero en Los Ángeles.",
    imagen: "img/grammy-2027/ca7riel.jpg",
    galeria: ["img/grammy-2027/milo.jpg", "img/grammy-2027/fito.jpg", "img/grammy-2027/drexler.jpg", "img/grammy-2027/juanes.jpg", "img/grammy-2027/gorillaz.jpg"],
    credito: "Ca7riel y Paco Amoroso. Foto: Ryusei Sabi.",
    creditoGaleria: "Milo J (foto: prensa), Fito Páez (@fitopaezmusica), Jorge Drexler (@drexlerjorge), Juanes (@juanes) y tapa de The Mountain, de Gorillaz.",
    autor: "Indie Popular",
    cuerpo: [
      "La Academia de la Grabación de Estados Unidos anunció el 16 de noviembre los nominados a la 69.ª edición de los premios Grammy. La ceremonia se realizará el domingo 7 de febrero de 2027 en el Crypto.com Arena de Los Ángeles.",
      "En Mejor Álbum de Rock Latino o Alternativo compiten tres discos argentinos: Free Spirits, de Ca7riel y Paco Amoroso; La vida era más corta, de Milo J, y Shine, de Fito Páez. Completan la categoría Taracá, de Jorge Drexler, y Juanesteban, de Juanes.",
      "Shine ya le dio a Fito Páez el Latin Grammy 2026 a Mejor Álbum de Rock.",
      "Ca7riel y Paco Amoroso suman una segunda nominación: Mejor Grabación Remezclada, por «Beto's Horns», junto a Fred Again..",
      "En Mejor Álbum de Música Alternativa está nominado The Mountain, de Gorillaz, que encabeza el sábado 28 la primera jornada del Primavera Sound Buenos Aires. Compite con I Must Be Dreaming (Alabama Shakes), Lost Weekend (Phoebe Bridgers), Music, Fashion, Film (Charli XCX), Getting Killed (Geese) y Lux (Rosalía).",
      "El Primavera Sound Buenos Aires destacó que cuatro artistas de su grilla están nominados: Gorillaz (Mejor Álbum de Música Alternativa), Lily Allen (Mejor Portada de Álbum), Yung Lean (Mejor Video Musical por «STORM», con GENER8ION) y underscores (Mejor Grabación de Dance/Electrónica). Todos tocan en el Club Ciudad el 28 y 29 de noviembre.",
      "En el total de candidaturas, RAYE lidera con once y Rosalía la sigue con nueve."
    ],
    fuentes: [
      { nombre: "NBC Chicago", url: "https://www.nbcchicago.com/entertainment/entertainment-news/2027-grammy-nominations-see-the-full-list/" },
      { nombre: "The Fader", url: "https://www.thefader.com/2026/11/16/2027-grammy-nominations-raye-underscores" },
      { nombre: "Hypebeast", url: "https://hypebeast.com/it/2026/11/2027-69th-grammy-awards-nominations-full-list" },
      { nombre: "Primavera Sound Buenos Aires (Instagram)", url: "https://www.instagram.com/primaverasoundbuenosaires/" }
    ]
  },
  {
    id: "sonido-konex-diciembre-2026",
    categoria: "Agenda",
    fecha: "2026-11-23",
    titulo: "Sonido Konex cierra el año con Buenos Vampiros, Nina Suárez y Tomates en Verano",
    placa: "Sáb 5 dic · 19 h",
    placaDetalle: "Buenos Vampiros\nNina Suárez\nTomates en Verano\n\nSonido Konex · Abasto",
    bajada: "Buenos Vampiros, Nina Suárez y Tomates en Verano tocan el sábado 5 de diciembre en el Konex.",
    imagen: "img/noticias/buenos-vampiros.jpg",
    credito: "Buenos Vampiros. Foto: @shootingtobi.",
    galeria: ["img/noticias/nina-suarez.jpg", "img/noticias/tomates-en-verano.jpg"],
    creditoGaleria: "Nina Suárez (foto: difusión). Tomates en Verano (foto: Instagram de la banda).",
    autor: "Indie Popular",
    cuerpo: [
      "Sonido Konex, el ciclo de la Ciudad Cultural Konex dedicado a la escena emergente, anunció su edición de diciembre: será el sábado 5 a las 19 h.",
      "La fecha reúne a Buenos Vampiros, Nina Suárez y Tomates en Verano. Las entradas se venden a través de la ticketera oficial del Konex (Sarmiento 3131, Abasto).",
      "La fecha, presentada por Casa del Puente Discos y Sonido Konex, es la presentación en vivo de El último disparo, el cuarto disco de Buenos Vampiros, publicado en septiembre de 2026 y grabado en enero en Mar del Plata. Para Tomates en Verano será el cierre de su año."
    ],
    fuentes: [
      { nombre: "Indie Hoy", url: "https://indiehoy.com/noticias/sonido-konex-en-diciembre-fecha-bandas-y-entradas-2026/" },
      { nombre: "Instagram de Buenos Vampiros", url: "https://www.instagram.com/buenosvampiros/" },
      { nombre: "Instagram de Casa del Puente Discos", url: "https://www.instagram.com/casadelpuentediscos/" }
    ]
  },
  {
    id: "quilmes-rock-2027-lineup",
    categoria: "Noticias",
    fecha: "2026-11-23",
    titulo: "Quilmes Rock 2027 anunció sus primeros confirmados",
    placa: "16, 17 y 18 de abril",
    placaDetalle: "Babasónicos\nDivididos\nFito Páez\nLos Fabulosos Cadillacs\n+ homenaje a Spinetta",
    bajada: "Tres jornadas en abril con Babasónicos, Divididos, Fito Páez y un homenaje a Spinetta.",
    imagen: "img/quilmes-rock-2027-oficial.jpg",
    credito: "Grilla oficial: Quilmes Rock / Popart Music",
    autor: "Indie Popular",
    cuerpo: [
      "El Quilmes Rock se realizará el 16, 17 y 18 de abril de 2027. Las entradas están a la venta en EnigmaTickets.",
      "Encabezan el anuncio Babasónicos, Divididos, Fito Páez, Jet, Los Fabulosos Cadillacs, Ratones Paranoicos, Los Auténticos Caligaris, Jorge Drexler, Las Pelotas y Henry & La Palangana.",
      "La grilla incluye además a Ángela Torres, Bandalos Chinos, Cruzando el Charco, Dante Spinetta, El Mató a un Policía Motorizado, Fricción, Kevin Johansen + The Nada, Los Cafres, Marilina Bertoldi, Turf y Virus, entre muchos otros. También está anunciado Spinetta x Malosetti.",
      "También figuran Winona Riders, Mi Amigo Invencible, Dum Chica, Babeblade, Pizza y Chechi de Marcos."
    ],
    fuentes: [
      { nombre: "La Nación", url: "https://www.lanacion.com.ar/espectaculos/personajes/quilmes-rock-2027-se-anuncio-el-line-up-completo-del-festival-con-grandes-figuras-regresos-y-nid02112026/" },
      { nombre: "Indie Hoy", url: "https://indiehoy.com/noticias/quilmes-rock-2027-anuncia-su-line-up-babasonicos-fito-paez-y-mas/" }
    ]
  }
];

/* Agenda de recitales, en orden cronológico. Borrá las fechas viejas. */
const AGENDA = [
  { dia: "24/11", artista: "Hot Chip", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "26/11", artista: "Johnny Marr", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "26/11", artista: "Gorillaz", lugar: "Playón Norte del Estadio Kempes, Córdoba", hora: "21 h" },
  { dia: "26/11", artista: "Underworld", lugar: "Mandarine Park, Costanera Norte", hora: "A confirmar" },
  { dia: "26/11", artista: "Militarie Gun", lugar: "Uniclub, Almagro", hora: "A confirmar" },
  { dia: "27/11", artista: "Barbi Recanati", lugar: "Niceto Club, Palermo", hora: "A confirmar" },
  { dia: "27/11", artista: "Eruca Sativa", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "27/11", artista: "Las Sombras + Hestald", lugar: "CC Matienzo, CABA", hora: "21 h" },
  { dia: "28/11", artista: "A Perfect Circle", lugar: "Estadio Malvinas Argentinas, Paternal", hora: "A confirmar" },
  { dia: "28/11", artista: "Primavera Sound BA · día 1 (Gorillaz, Marilina Bertoldi, El Nota)", lugar: "Club Ciudad de Buenos Aires, Núñez", hora: "14:15 a 00:00" },
  { dia: "29/11", artista: "Primavera Sound BA · día 2 (The Strokes, Juana Molina, Santiago Motorizado)", lugar: "Club Ciudad de Buenos Aires, Núñez", hora: "14:15 a 23:45" },
  { dia: "29/11", artista: "Marc Almond", lugar: "El Teatrito, Buenos Aires", hora: "A confirmar" },
  { dia: "30/11", artista: "FKA twigs", lugar: "Teatro Coliseo, Retiro", hora: "A confirmar" },
  { dia: "01/12", artista: "New Order", lugar: "Mandarine Park, Costanera Norte", hora: "A confirmar" },
  { dia: "01/12", artista: "Giant Rooks", lugar: "Teatro Vorterix, Colegiales", hora: "A confirmar" },
  { dia: "01/12", artista: "underscores", lugar: "Deseo, Buenos Aires", hora: "A confirmar" },
  { dia: "02/12", artista: "Viva Elástico", lugar: "Biri Biri Social Club, Malabia 1175, CABA", hora: "22 h" },
  { dia: "02/12", artista: "American Football", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "03/12", artista: "Of Monsters and Men", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "03/12", artista: "Jaime Sin Tierra", lugar: "Deseo, Buenos Aires", hora: "A confirmar" },
  { dia: "04/12", artista: "Mi Amigo Invencible", lugar: "Niceto Club, Palermo", hora: "20 h" },
  { dia: "04/12", artista: "Fea + Kumbia Queers + Pequeño Bambi", lugar: "Salón Pueyrredón, Av. Santa Fe 4560", hora: "21 h" },
  { dia: "04/12", artista: "Santiago Motorizado (cierre de El Retorno)", lugar: "Deseo, Av. Chorroarín 1040", hora: "21 h" },
  { dia: "05/12", artista: "Sonido Konex: Buenos Vampiros, Nina Suárez, Tomates en Verano", lugar: "Ciudad Cultural Konex, Sarmiento 3131", hora: "19 h" },
  { dia: "05/12", artista: "Popfest (Juanes, Conociendo Rusia, Turf, La Delio Valdez y más)", lugar: "Parque Norte", hora: "14 h" },
  { dia: "05/12", artista: "Daniel Caesar", lugar: "Estadio Obras Sanitarias, Núñez", hora: "19 h" },
  { dia: "05/12", artista: "El Kuelgue (también 6 de diciembre)", lugar: "C Art Media, Chacarita", hora: "20 h" },
  { dia: "05/12", artista: "Festi Arkonte: Los Totales, Javi Punga, Para No Morir, Los Bilis y más", lugar: "Strummer, Godoy Cruz 1631", hora: "20 h" },
  { dia: "05/12", artista: "Rata Blanca", lugar: "Movistar Arena, Villa Crespo", hora: "21 h" },
  { dia: "05/12", artista: "Militantes del Climax", lugar: "Deseo, Av. Chorroarín 1040", hora: "23 h" },
  { dia: "06/12", artista: "La Patrulla Espacial", lugar: "Niceto Club, Palermo", hora: "20 h" },
  { dia: "06/12", artista: "Carne + Comevidrio + Avenida Ansiedad", lugar: "El Portal Teatro, Lavalle 3073", hora: "20 h" },
  { dia: "06/12", artista: "MissLupe", lugar: "Deseo, Av. Chorroarín 1040", hora: "23.59 h" },
  { dia: "07/12", artista: "Festival Sónico Libre · 10 años (La Acción del Viento, Losa Radiante, Aky Heredia y más)", lugar: "Centro Cultural Raíces, San Miguel", hora: "19 h" },
  { dia: "08/12", artista: "Shintaro Sakamoto", lugar: "Niceto Club, Palermo", hora: "A confirmar" },
  { dia: "09/12", artista: "Felipe Baldomir", lugar: "Niceto Humboldt, Palermo", hora: "20 h" },
  { dia: "11/12", artista: "Richard Coleman & El Trans-Siberian Express", lugar: "Niceto Club, Palermo", hora: "20 h" },
  { dia: "11/12", artista: "pablopablo (pianopiano tour, piano y voz)", lugar: "Teatro Margarita Xirgu, San Telmo", hora: "20 h" },
  { dia: "11/12", artista: "Divididos", lugar: "El Teatro Flores, Av. Rivadavia 7800", hora: "20 h" },
  { dia: "11/12", artista: "Tigre Ulli + Rojo Venecia + Polgar 3", lugar: "CC Matienzo, Juan B. Justo 2959", hora: "20 h" },
  { dia: "11/12", artista: "Rave3000: Arca, Patrick Mason, Kessler, Sol Ortega y más", lugar: "Club Ciudad de Buenos Aires, Núñez", hora: "18 a 6 h" },
  { dia: "12/12", artista: "Dillom (también 13 de diciembre; cambió de sede)", lugar: "Estadio Abierto Malvinas Argentinas, Gutenberg 350, La Paternal", hora: "A confirmar" },
  { dia: "12/12", artista: "Árbol", lugar: "Ciudad Cultural Konex, Sarmiento 3131", hora: "20 h" },
  { dia: "12/12", artista: "Mimi Maura", lugar: "Niceto Club, Palermo", hora: "20 h" },
  { dia: "12/12", artista: "Barco", lugar: "La Tangente, Honduras 5317", hora: "20 h" },
  { dia: "12/12", artista: "Fin del Mundo", lugar: "La Tangente, Honduras 5317", hora: "23.59 h" },
  { dia: "13/12", artista: "Festival Plasma", lugar: "Niceto Club, Palermo", hora: "19.30 h" },
  { dia: "13/12", artista: "Bandalos Chinos", lugar: "C Art Media, Chacarita", hora: "21 h" },
  { dia: "14/12", artista: "Slayer + Kreator + Avernal (40 años de Reign in Blood)", lugar: "Movistar Arena, Villa Crespo", hora: "A confirmar" },
  { dia: "15/12", artista: "Feli Colina", lugar: "Niceto Club, Palermo", hora: "20 h · +18" },
  { dia: "15/12", artista: "Él Mató a un Policía Motorizado (también 16 de diciembre)", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "17/12", artista: "Octafonic (también 18 de diciembre)", lugar: "Niceto Club, Palermo", hora: "20 h" },
  { dia: "18/12", artista: "Saramalacara (La ejecución pública, cierre del Mataderos World Tour)", lugar: "Estadio Obras Sanitarias, Núñez", hora: "21 h" },
  { dia: "18/12", artista: "Jóvenes Pordioseros", lugar: "SIX Bar, San Miguel", hora: "21 h" },
  { dia: "18/12", artista: "Undiezenresaca (tributo a Divididos) + Devanea · cierre de año", lugar: "Centro Cultural Raíces, Sarmiento 1810, San Miguel", hora: "21 h" },
  { dia: "18/12", artista: "Zoe Gotusso", lugar: "Teatro Coliseo, Retiro", hora: "A confirmar" },
  { dia: "18/12", artista: "Los Totora", lugar: "Ciudad Cultural Konex, Abasto", hora: "A confirmar" },
  { dia: "19/12", artista: "Él Mató a un Policía Motorizado (Noches Capitales)", lugar: "Hipódromo de La Plata, La Plata", hora: "21 h" },
  { dia: "19/12", artista: "Hojas por el Barrio (presenta Aún que sea)", lugar: "Niceto Humboldt, Palermo", hora: "A confirmar · +18" },
  { dia: "19/12", artista: "Sara Hebe (presenta Negocionismo)", lugar: "Niceto Club, Palermo", hora: "20 h · +18" },
  { dia: "19/12", artista: "Candombeatles (Willy Pérez y Gustavo Suárez) + Fernando Suárez", lugar: "ILA, Muñoz 1479, San Miguel", hora: "21 h · gratis, a la gorra" },
  { dia: "19/12", artista: "Camionero", lugar: "Microestadio de Ferro, Caballito", hora: "A confirmar" },
  { dia: "19/12", artista: "Six Sex", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "20/12", artista: "Bestia Bebé (presenta Yendo Rápido a Ningún Lugar)", lugar: "C Art Media, Chacarita", hora: "19 h" },
  { dia: "25/12", artista: "Boom Boom Kid (show de Navidad)", lugar: "Groove, Av. Santa Fe 4389, Palermo", hora: "19 h · anticipadas $20.000" },
  { dia: "26/12", artista: "Bestia Bebé + Ex-Colorado + Chocrones (festival «Lo quiero mucho a ese muchacho»)", lugar: "CC Matienzo, Juan B. Justo 2959", hora: "21 h · $10.000" },
  { dia: "26/12", artista: "Festival Pardo: Las Ligas Menores", lugar: "Niceto Humboldt, Palermo", hora: "21 h · +18" },
  { dia: "26/12", artista: "Barbi Recanati + Paula Trama", lugar: "Niceto Club, Palermo", hora: "21 h" },
  { dia: "26/12", artista: "Cursi No Muere + Portland + Losa Radiante", lugar: "La Cultura del Barrio, Villa Crespo", hora: "19 h" },
  { dia: "26/12", artista: "Juan Carlos Baglietto y Lito Vitale", lugar: "Auditorio Belgrano, Virrey Loreto 2348", hora: "20 h" },
  { dia: "26/12", artista: "Tobogán Andaluz (toca Viaje de Luz completo) + Rara", lugar: "Pura Vida, La Plata", hora: "A confirmar · últimas entradas, por MD a la banda" },
  { dia: "26/12", artista: "Los Peligros + Japón + Christian Vaca (musicaliza La Amistad Sonora)", lugar: "San Miguel (dirección por mensaje)", hora: "21 h · entrada $5.000" },
  { dia: "27/12", artista: "Estelares", lugar: "La Trastienda, Balcarce 460", hora: "21 h" },
  { dia: "30/12", artista: "Tobogán Andaluz (toca Viaje de Luz completo) + Rara", lugar: "La Tangente, CABA", hora: "A confirmar · show 1 agotado, show 2 a la venta" },
  { dia: "02/01/2027", artista: "Festival BAI BAI: Koino Yokan", lugar: "Ex Caracolas, Chapadmalal", hora: "A confirmar" },
  { dia: "07/01/2027", artista: "Camping Bariloche 2027: Dillom, Juana Rozas, Broke Carrey, Las Hermanas Trucco, Zuker y más", lugar: "Sociedad Rural de Bariloche, Bariloche", hora: "A confirmar" },
  { dia: "14/01/2027", artista: "Camping Bariloche 2027: Virus + Mesa Midi", lugar: "Cirse Club de Lago, Bariloche", hora: "A confirmar" },
  { dia: "15/01/2027", artista: "Rush", lugar: "Movistar Arena, Villa Crespo", hora: "A confirmar" },
  { dia: "15/01/2027", artista: "Flema", lugar: "SIX Bar, San Miguel", hora: "21 h" },
  { dia: "20/01/2027", artista: "Festival Levitation: Melvins, Osees, Boris, Frankie and the Witch Fingers, Winona Riders", lugar: "Ciudad Cultural Konex, Abasto", hora: "A confirmar" },
  { dia: "21/01/2027", artista: "Camping Bariloche 2027: Santiago Motorizado + Javiera Mena", lugar: "Cirse Club de Lago, Bariloche", hora: "A confirmar" },
  { dia: "28/01/2027", artista: "Camping Bariloche 2027: Perras on the Beach + MissLupe", lugar: "Cirse Club de Lago, Bariloche", hora: "A confirmar" },
  { dia: "29/01/2027", artista: "Rey Garufa", lugar: "SIX Bar, San Miguel", hora: "21 h" },
  { dia: "05/02/2027", artista: "Jack Johnson", lugar: "Movistar Arena, Villa Crespo", hora: "A confirmar" },
  { dia: "06/02/2027", artista: "María Becerra (también 7 de febrero)", lugar: "Movistar Arena, Villa Crespo", hora: "21 h" },
  { dia: "06/02/2027", artista: "Cosquín Rock 2027 (6 y 7 de febrero)", lugar: "Aeródromo de Santa María de Punilla, Córdoba", hora: "A confirmar" },
  { dia: "10/02/2027", artista: "Lebanon Hanover", lugar: "El Teatrito, CABA", hora: "A confirmar" },
  { dia: "11/02/2027", artista: "Wild Nothing + Boy With Apple + Este Verano No Fui A La Playa", lugar: "Niceto Club, Palermo", hora: "A confirmar · +18" },
  { dia: "12/02/2027", artista: "Mar del Pop 2027 · día 1 (grilla por día a confirmar)", lugar: "Brewhouse Puerto, Mar del Plata", hora: "A confirmar" },
  { dia: "13/02/2027", artista: "Mar del Pop 2027 · día 2, con Wild Nothing", lugar: "Brewhouse Puerto, Mar del Plata", hora: "A confirmar" },
  { dia: "14/02/2027", artista: "Mar del Pop sideshow: Tomates en Verano + dos bandas sorpresa (gratis con entrada del festival)", lugar: "Club TRI, Mar del Plata", hora: "A confirmar" },
  { dia: "19/02/2027", artista: "Chelsea Wolfe (The Dark - Latin America Tour 2027)", lugar: "Teatro Vorterix, Colegiales", hora: "A confirmar" },
  { dia: "19/02/2027", artista: "Perras on the Beach", lugar: "Niceto Club, Palermo", hora: "20 h" },
  { dia: "25/02/2027", artista: "Foo Fighters", lugar: "Estadio River Plate, Núñez", hora: "A confirmar" },
  { dia: "26/02/2027", artista: "LP (All Is Not Lost Tour)", lugar: "Estadio Obras Sanitarias, Núñez", hora: "A confirmar" },
  { dia: "03/03/2027", artista: "Placebo", lugar: "Estadio Malvinas Argentinas, Paternal", hora: "A confirmar" },
  { dia: "03/03/2027", artista: "Cannons", lugar: "Ciudad Cultural Konex, CABA", hora: "A confirmar" },
  { dia: "04/03/2027", artista: "Cabaret Voltaire", lugar: "Niceto Club, Palermo", hora: "A confirmar" },
  { dia: "04/03/2027", artista: "Juana Molina (repasa DOGA; también 5 de marzo)", lugar: "La Trastienda, San Telmo", hora: "21 h" },
  { dia: "10/03/2027", artista: "Mind Enterprises (sideshow de Lollapalooza)", lugar: "Niceto Club, Palermo", hora: "A confirmar" },
  { dia: "10/03/2027", artista: "Midnight Generation (sideshow de Lollapalooza)", lugar: "Teatro Vorterix, Colegiales", hora: "A confirmar" },
  { dia: "11/03/2027", artista: "Geese (sideshow de Lollapalooza) · agotado", lugar: "Teatro Vorterix, Colegiales", hora: "A confirmar" },
  { dia: "12/03/2027", artista: "Lollapalooza Argentina 2027 (12, 13 y 14 de marzo)", lugar: "Hipódromo de San Isidro", hora: "A confirmar" },
  { dia: "12/03/2027", artista: "Nick Oliveri + Lujuria", lugar: "Niceto Club, Palermo", hora: "20 h · +18" },
  { dia: "13/03/2027", artista: "Peter Hook & The Light (Unknown Pleasures y Closer de Joy Division)", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "15/03/2027", artista: "The Avalanches (sideshow de Lollapalooza)", lugar: "Teatro Vorterix, Colegiales", hora: "A confirmar" },
  { dia: "15/03/2027", artista: "Lola Young (sideshow de Lollapalooza)", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "16/03/2027", artista: "Boy Harsher (sideshow de Lollapalooza)", lugar: "Niceto Club, Palermo", hora: "A confirmar" },
  { dia: "16/03/2027", artista: "Leon Bridges (sideshow de Lollapalooza)", lugar: "Teatro Vorterix, Colegiales", hora: "A confirmar" },
  { dia: "16/03/2027", artista: "Gang of Four", lugar: "Uniclub, Almagro", hora: "A confirmar" },
  { dia: "23/03/2027", artista: "Kasabian", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "23/03/2027", artista: "U2 (también 25, 27 y 29 de marzo)", lugar: "Estadio River Plate, Núñez", hora: "A confirmar" },
  { dia: "26/03/2027", artista: "Rock en Baradero 2027 (26 y 27 de marzo): No Te Va Gustar, Molotov, Attaque 77, Rata Blanca, Eruca Sativa y más", lugar: "Anfiteatro Municipal de Baradero, Baradero", hora: "A confirmar" },
  { dia: "01/04/2027", artista: "Jungle", lugar: "Movistar Arena, Villa Crespo", hora: "A confirmar" },
  { dia: "03/04/2027", artista: "Chuwi", lugar: "Niceto Club, Palermo", hora: "21 h · +18" },
  { dia: "04/04/2027", artista: "Pixies", lugar: "Movistar Arena, Villa Crespo", hora: "A confirmar · desde $75.000" },
  { dia: "06/04/2027", artista: "Patrick Watson", lugar: "Teatro Vorterix, Colegiales", hora: "A confirmar" },
  { dia: "06/04/2027", artista: "Trueno (TURR4ZO World Tour, segunda fecha)", lugar: "Movistar Arena, Villa Crespo", hora: "A confirmar" },
  { dia: "08/04/2027", artista: "Rodrigo Amarante (full band)", lugar: "Deseo, Av. Chorroarín 1040", hora: "20 h" },
  { dia: "11/04/2027", artista: "Trueno (TURR4ZO World Tour) · agotado", lugar: "Movistar Arena, Villa Crespo", hora: "A confirmar" },
  { dia: "16/04/2027", artista: "Quilmes Rock 2027 · día 1 (Divididos, Catupecu Machu, Ratones Paranoicos)", lugar: "A confirmar", hora: "A confirmar" },
  { dia: "17/04/2027", artista: "Quilmes Rock 2027 · día 2 (Babasónicos, Él Mató a un Policía Motorizado, Jet)", lugar: "A confirmar", hora: "A confirmar" },
  { dia: "18/04/2027", artista: "Quilmes Rock 2027 · día 3 (Los Fabulosos Cadillacs, Fito Páez, Jorge Drexler)", lugar: "A confirmar", hora: "A confirmar" },
  { dia: "18/04/2027", artista: "Till Lindemann", lugar: "Estadio Obras Sanitarias, Núñez", hora: "A confirmar" },
  { dia: "19/04/2027", artista: "Deep Purple (nueva fecha, reprogramada del 10/12/2026)", lugar: "Movistar Arena, Villa Crespo", hora: "20 h" },
  { dia: "22/04/2027", artista: "Bratty", lugar: "Niceto Club, Palermo", hora: "20 h · +18" },
  { dia: "23/04/2027", artista: "Attaque 77 (40 años)", lugar: "Movistar Arena, Villa Crespo", hora: "A confirmar · $77.000" },
  { dia: "02/05/2027", artista: "Ed Maverick (SAERY Tour, presenta Sin agua es ruta yerma)", lugar: "C Art Media, Chacarita", hora: "A confirmar · entradas en Passline" },
  { dia: "10/05/2027", artista: "Dave Matthews Band", lugar: "Movistar Arena, Villa Crespo", hora: "A confirmar" },
  { dia: "11/05/2027", artista: "Simple Plan + All Time Low", lugar: "Estadio Obras Sanitarias, Núñez", hora: "A confirmar" },
  { dia: "22/05/2027", artista: "El Cuarteto de Nos", lugar: "Movistar Arena, Villa Crespo", hora: "21 h" },
  { dia: "26/05/2027", artista: "Tove Lo (presenta ESTRUS)", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "27/05/2027", artista: "Beth Gibbons", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "05/06/2027", artista: "Milo J (La vida era más corta · Vuelta Final)", lugar: "Estadio River Plate, Núñez", hora: "A confirmar" },
  { dia: "12/06/2027", artista: "Within Temptation (Through Fire & Ashes Tour 2027)", lugar: "C Art Media, Chacarita", hora: "A confirmar" },
  { dia: "17/06/2027", artista: "Soul Asylum", lugar: "Teatro Vorterix, Colegiales", hora: "A confirmar" },
  { dia: "08/09/2027", artista: "Slipknot + Marilyn Manson + Hatebreed", lugar: "Estadio Huracán, Parque Patricios", hora: "A confirmar" },
  { dia: "07/11/2027", artista: "Faith No More + Alice In Chains + Mastodon", lugar: "Estadio Ferro, Caballito", hora: "A confirmar" }
];

/* Artistas que tocaron en los ciclos de Indie Popular (de los flyers) */
const ARTISTAS = [
  "Tafio", "Un Negrito", "Gatos Rayados", "Clowns Band", "Un Viaje de Tyson",
  "Aky Heredia", "El Pure", "Iván B", "Domadores de Serpientes", "Vicky Ruggiero",
  "Seba Atomo", "Jesica Anabel", "Matías Silva", "Tavella"
];
