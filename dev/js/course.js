/*
 * Contenido del curso de euskera de Danok.
 *
 * Formato:
 *   words:     [euskera, español, pista opcional]
 *   sentences: [euskera, español]
 *
 * Las alternativas correctas se separan con "|": la primera es la principal
 * (la que se enseña y se usa para construir las fichas); el resto también se
 * aceptan como respuesta.
 *
 * "fact" es el dato curioso que se muestra al terminar la lección.
 * En "tip" y "fact" se puede usar *cursiva*, **negrita** y líneas que empiecen por "- ".
 */
window.COURSE = {
  title: "Danok",
  /** Versión del contenido. Súbela en cada actualización. */
  version: "2026.12.18z2",
  /** Contacto para comentarios y peticiones de más niveles. Rellenar cuando existan las cuentas. */
  contact: { email: "danok.euskaraz@gmail.com", instagram: "danok.euskaraz", whatsapp: "https://chat.whatsapp.com/GZI3TWX9onpJRnurn7Fu8X",
    // Grupos de la comunidad de WhatsApp «Danok · Laguntzaileak» (sección Colabora).
    groups: {
      audio: "https://chat.whatsapp.com/JwvDcnF4toyHV6A5TEaZgq",   // 🎙️ Audioak
      errors: "https://chat.whatsapp.com/LAHHpwC0j5sCQk9XVfVq1g",  // 🐞 Akatsak
      ideas: "https://chat.whatsapp.com/CLajKWWlzz3LciUihIGl2i",   // 💡 Gai berriak
      dev: "https://chat.whatsapp.com/KwD5Z7r7Lhz4SbBkJOx4m6"      // 💻 Garatzaileak
    } },
  tagline: "Euskara danontzat",

  // Nombres propios: no se ponen en minúscula al crear las fichas.
  properNouns: ["Jon", "Miren", "Ane", "Mikel", "Bilbo", "Bilbao", "Donostia", "Gasteiz", "Iruñ",
    "San", "Sebastián", "Vitoria", "Pamplona", "Olentzero", "Getxo", "Portugalete"],

  // Textos en euskera que aparecen en la interfaz.
  ui: {
    praise: ["Oso ondo!", "Bikain!", "Zuzena!", "Primeran!", "Ederki!"],
    wrong: "Ez da zuzena",
    lessonDone: "Ikasgaia amaitu duzu!",
    welcome: "Ongi etorri!",
    keepGoing: "Aurrera!",
    review: "Errepasoa",
    guide: "Gida",
    didYouKnow: "Ba al zenekien?",
    betizuHello: "Kaixo! Betizu naiz.",
    betizuHelp: "Euskara ikasten lagunduko dizut.",
    guideHello: "Kaixo! Ni zure gida naiz.",
    start: "Hasi!",
    continue: "Jarraitu!",
    summit: "Gailurra!",
    summitReached: "Tontorra lortu duzu",
    mendizale: "Zorionak, mendizale!",
    recap: "Gogoan izan",
    unitDone: "Unitatea amaitu duzu!"
  },

  /** Cimas: una por lección, de la costa al techo de Euskal Herria (todas de Euskal Herria; la última, Hiru Erregeen Mahaia). [nombre, metros, territorio, nota] */
  summits: [
    ["Lemoatx", 363, "Bizkaia", ""],
    ["Arnotegi", 421, "Bizkaia", ""],
    ["Buruntza", 441, "Gipuzkoa", ""],
    ["Burgoa", 447, "Bizkaia", ""],
    ["Ereñozar", 447, "Bizkaia", ""],
    ["Serantes", 451, "Bizkaia", "Vigila la entrada del puerto de Bilbao, entre Santurtzi y Zierbena."],
    ["San Markos", 527, "Nafarroa", ""],
    ["Jaizkibel", 547, "Gipuzkoa", "Se alza sobre el mar entre Hondarribia y Pasaia."],
    ["Bizkargi", 565, "Bizkaia", ""],
    ["Ihitzelaia", 580, "Lapurdi", ""],
    ["Andutz", 610, "Gipuzkoa", ""],
    ["Mendibil", 617, "Lapurdi", ""],
    ["Arno", 628, "Gipuzkoa", ""],
    ["Loatzo", 636, "Gipuzkoa", ""],
    ["Mandoia", 647, "Bizkaia", ""],
    ["Arradoi", 661, "Nafarroa Beherea", ""],
    ["Pagasarri", 673, "Bizkaia", "El monte de los bilbaínos: subir a Pagasarri es un clásico de domingo."],
    ["Urtsumendi", 678, "Lapurdi", ""],
    ["Sollube", 686, "Bizkaia", "Mirador sobre Bermeo y Urdaibai."],
    ["Ganeta", 689, "Bizkaia", ""],
    ["Urrezti", 693, "Lapurdi", ""],
    ["Larla", 706, "Nafarroa Beherea", ""],
    ["Pagoeta", 733, "Gipuzkoa", ""],
    ["Uzturre", 735, "Gipuzkoa", ""],
    ["Mondarrain", 749, "Lapurdi", ""],
    ["Atxuria", 756, "Lapurdi", ""],
    ["Kalamua", 768, "Gipuzkoa", ""],
    ["Urko", 791, "Gipuzkoa", ""],
    ["Adarra", 811, "Gipuzkoa", ""],
    ["Izkolegi", 816, "Nafarroa", ""],
    ["Betarte", 834, "Lapurdi", ""],
    ["Aiako Harria", 837, "Gipuzkoa", "Sus crestas de granito son de las rocas más antiguas de Euskal Herria."],
    ["Iguzkimendi", 844, "Lapurdi", ""],
    ["Orkatzategi", 861, "Gipuzkoa", ""],
    ["Erregelu", 865, "Lapurdi", ""],
    ["Murumendi", 868, "Gipuzkoa", ""],
    ["Eretza", 871, "Bizkaia", ""],
    ["Kolitza", 879, "Bizkaia", ""],
    ["Abraku", 880, "Nafarroa Beherea", ""],
    ["Baigura", 897, "Nafarroa Beherea", ""],
    ["Ganalto", 900, "Araba", ""],
    ["Otsamunho", 901, "Nafarroa Beherea", ""],
    ["Larrun", 905, "Lapurdi", "Se puede subir en un tren de cremallera que sale del puerto de Sara."],
    ["Errola", 908, "Nafarroa Beherea", ""],
    ["Artzamendi", 926, "Lapurdi", ""],
    ["Txarlazo", 927, "Bizkaia", ""],
    ["Alkurruntz", 932, "Nafarroa", ""],
    ["Untzillaitz", 934, "Bizkaia", ""],
    ["Urrizpilota", 935, "Nafarroa Beherea", ""],
    ["Elgeamendi", 943, "Araba", ""],
    ["Saibi", 954, "Bizkaia", ""],
    ["Mugarra", 964, "Bizkaia", ""],
    ["Izazpi", 973, "Gipuzkoa", ""],
    ["Zaldiaran", 978, "Araba", "Mirador de Vitoria-Gasteiz y la Llanada Alavesa."],
    ["Sagastarri", 990, "Gipuzkoa", ""],
    ["Ganekogorta", 998, "Bizkaia", ""],
    ["Arrieta", 1001, "Araba", ""],
    ["Urkiolagirre", 1011, "Bizkaia", ""],
    ["Ubeltz", 1016, "Gipuzkoa", ""],
    ["Munoa", 1021, "Nafarroa Beherea", ""],
    ["Erlo", 1026, "Gipuzkoa", "Techo del macizo de Izarraitz, sobre Azpeitia."],
    ["Oiz", 1026, "Bizkaia", ""],
    ["Alluitz", 1034, "Bizkaia", ""],
    ["Txolope", 1039, "Bizkaia", ""],
    ["Urramendi", 1042, "Nafarroa", ""],
    ["Arburu", 1045, "Araba", ""],
    ["Jurramendi", 1045, "Nafarroa", "También conocido como Montejurra, junto a Estella-Lizarra."],
    ["Iparla", 1046, "Nafarroa Beherea", "Una cresta vertical entre Baztan y Baigorri."],
    ["Salagañe", 1053, "Zuberoa", ""],
    ["Tologorri", 1066, "Bizkaia", ""],
    ["Alba Aitz", 1075, "Nafarroa", ""],
    ["Hernio", 1075, "Gipuzkoa", "Monte de peregrinación: en la cima hay cruces y una vieja tradición de romería."],
    ["Gorramendi", 1080, "Nafarroa", ""],
    ["Aitzgorrigane", 1090, "Bizkaia", "Una de las cumbres del laberinto calizo de Itxina, en Gorbeia."],
    ["Udalaitz", 1117, "Gipuzkoa", ""],
    ["Txurregi", 1125, "Nafarroa", ""],
    ["Mendaur", 1131, "Nafarroa", "En la cima hay una ermita y un pequeño embalse cerca."],
    ["Sarbil", 1132, "Nafarroa", ""],
    ["Urtarai", 1152, "Nafarroa Beherea", ""],
    ["Abitigarra", 1169, "Araba", ""],
    ["Kruzeta", 1171, "Araba", ""],
    ["Kapildui", 1176, "Araba", ""],
    ["Eskutxi", 1178, "Araba", ""],
    ["Balerdi", 1185, "Gipuzkoa", ""],
    ["Mehatze", 1209, "Nafarroa Beherea", ""],
    ["Lindus", 1220, "Nafarroa Beherea", ""],
    ["Argarai", 1226, "Nafarroa Beherea", ""],
    ["Atxistoi", 1230, "Nafarroa Beherea", ""],
    ["Adartza", 1250, "Nafarroa Beherea", ""],
    ["Okoro", 1259, "Nafarroa Beherea", ""],
    ["Artubi", 1264, "Gipuzkoa", ""],
    ["Behorlegi", 1265, "Nafarroa Beherea", ""],
    ["Toloño", 1271, "Araba", "Separa la Rioja Alavesa del resto de Araba."],
    ["Lauriñaga", 1278, "Nafarroa Beherea", ""],
    ["Ihatia", 1286, "Zuberoa", ""],
    ["Higa de Monreal", 1289, "Nafarroa", ""],
    ["Iturrunburu", 1300, "Nafarroa Beherea", ""],
    ["Igalirrintza", 1304, "Bizkaia", ""],
    ["Auza", 1305, "Nafarroa", ""],
    ["Lekanda", 1309, "Bizkaia", ""],
    ["Botreaitz", 1317, "Gipuzkoa", ""],
    ["Mota", 1319, "Araba", ""],
    ["Akaitz", 1323, "Gipuzkoa", ""],
    ["Uakorri", 1328, "Gipuzkoa", ""],
    ["Anboto", 1331, "Bizkaia", "Según la mitología vasca, en una de sus cuevas vive la diosa **Mari**."],
    ["Zalama", 1335, "Bizkaia", ""],
    ["Hilaga", 1337, "Zuberoa", ""],
    ["Artxueta", 1343, "Nafarroa", ""],
    ["Errozate", 1345, "Nafarroa Beherea", ""],
    ["Txindoki", 1346, "Gipuzkoa", "Por su forma, muchos lo llaman «el Cervino vasco»."],
    ["Itzaga", 1352, "Nafarroa", ""],
    ["Arangoiti", 1355, "Nafarroa", ""],
    ["Atarramehatse", 1370, "Nafarroa Beherea", ""],
    ["Aldamin", 1376, "Bizkaia", ""],
    ["Pardarri", 1393, "Gipuzkoa", ""],
    ["Aldaon", 1410, "Gipuzkoa", ""],
    ["Mendibeltz", 1411, "Nafarroa Beherea", ""],
    ["Ganbo", 1412, "Gipuzkoa", ""],
    ["Joar", 1417, "Nafarroa", "Techo de la sierra de Codés."],
    ["Saioa", 1418, "Nafarroa", ""],
    ["Urkulu", 1420, "Nafarroa Beherea", ""],
    ["Irumugarrieta", 1427, "Nafarroa", ""],
    ["Palomares", 1436, "Araba", ""],
    ["Aratz", 1443, "Araba", ""],
    ["Larrasa", 1453, "Araba", ""],
    ["Adi", 1459, "Nafarroa Beherea", ""],
    ["Goñiburu", 1464, "Nafarroa", ""],
    ["Okabe", 1466, "Nafarroa Beherea", ""],
    ["Gorbeia", 1482, "Araba · Bizkaia", "Su famosa cruz metálica corona la cima desde principios del siglo XX."],
    ["Idorrokia", 1492, "Nafarroa", ""],
    ["Beriain", 1493, "Nafarroa", "Junto a la cima está la ermita de San Donato, de las más altas de Navarra."],
    ["Astobizkar", 1506, "Nafarroa Beherea", ""],
    ["Abodi", 1520, "Nafarroa", ""],
    ["Arbelaitz", 1525, "Gipuzkoa", ""],
    ["Iraule", 1526, "Gipuzkoa", ""],
    ["Aizkorri", 1528, "Gipuzkoa", "Junto a la cima está la ermita del Santo Cristo."],
    ["Ezpatagaña", 1535, "Zuberoa", ""],
    ["Aketegi", 1544, "Gipuzkoa", ""],
    ["Goienburu", 1549, "Nafarroa", ""],
    ["Aitxuri", 1551, "Gipuzkoa", "El punto más alto de la Comunidad Autónoma Vasca."],
    ["Izagra", 1558, "Nafarroa", ""],
    ["Ortzanzurieta", 1567, "Nafarroa", "Sobre Orreaga-Roncesvalles."],
    ["Larratza", 1582, "Nafarroa", ""],
    ["Pelüsagaña", 1594, "Nafarroa · Zuberoa", ""],
    ["Ütziagaña", 1618, "Zuberoa", ""],
    ["Bizkarze", 1656, "Nafarroa · Zuberoa", ""],
    ["Gaztarrigaña", 1732, "Zuberoa", ""],
    ["Binbaleta", 1757, "Nafarroa · Zuberoa", ""],
    ["Zazpigaña", 1765, "Zuberoa", ""],
    ["Lapazarra", 1785, "Nafarroa", ""],
    ["Baines", 1843, "Nafarroa", ""],
    ["Lakora", 1877, "Zuberoa", ""],
    ["Barazea", 1893, "Zuberoa", ""],
    ["Otsogorrigaina", 1922, "Zuberoa", ""],
    ["Txamantxoia", 1945, "Nafarroa", ""],
    ["Kartxela", 1982, "Zuberoa", ""],
    ["Orhi", 2017, "Nafarroa · Zuberoa", "El primer dosmil del Pirineo viniendo desde el oeste."],
    ["Arlas", 2044, "Nafarroa", ""],
    ["Ezkaurre", 2045, "Nafarroa", "Domina el valle de Erronkari-Roncal."],
    ["Lapakiza", 2104, "Nafarroa", ""],
    ["Ukerdi", 2251, "Nafarroa", ""],
    ["Añelarra", 2358, "Nafarroa", ""],
    ["Budogia", 2370, "Nafarroa", ""],
    ["Hiru Erregeen Mahaia", 2428, "Nafarroa", "¡El techo de Euskal Herria! Su nombre (Mesa de los Tres Reyes) viene de que allí se tocaban Navarra, Aragón y Bearne."]
  ],
  units: [
    // ───────────────────────────────────────────── 1
    {
      id: "u1", title: "Agurrak", subtitle: "Saludos", color: "#2F7D4F",
      tip: `En euskera se saluda distinto según la hora del día:
- *Egun on* — buenos días
- *Arratsalde on* — buenas tardes
- *Gabon* — buenas noches
*Kaixo* (hola) sirve a cualquier hora.

**Pronunciación.** Casi todo se lee como en castellano, con algunas diferencias:
- *s* suena parecida a la s castellana: *su* (fuego)
- *z* es una s más suave, con la punta de la lengua abajo, detrás de los dientes (como la s del francés o del inglés; nunca como la z castellana): *zu* (tú)
- *ts* y *tz* son esas mismas dos eses con una t delante: *hots* (ruido) y *hotz* (frío)
- *x* suena como **sh**: *kaixo*
- *tx* suena como **ch**: *txakurra*
- en muchas zonas *s* y *z* (y *ts* y *tz*) se pronuncian casi igual, pero se escriben distinto
- la *h* normalmente no se pronuncia`,
      recap: {
        points: [
          ["Egun on · Arratsalde on · Gabon", "Se saluda según la hora del día. *Kaixo* sirve a cualquier hora."],
          ["Agur · Gero arte · Bihar arte", "Para despedirse. *Arte* es «hasta» y va detrás: *bihar arte*, «hasta mañana»."],
          ["Zer moduz? — Oso ondo, eta zu?", "*Oso* (muy) y *nahiko* (bastante) van delante: *oso ondo*, *nahiko ondo*."],
          ["Eskerrik asko! — Ez horregatik.", "Así se dan las gracias y así se responde."],
          ["kaixo · txakurra · zu", "*x* suena **sh**, *tx* suena **ch** y la *z* nunca es la z castellana."]
        ],
        words: ["u1l1:w1", "u1l1:w2", "u1l1:w3", "u1l1:w4", "u1l1:w5", "u1l1:w6", "u1l3:w2", "u1l4:w2"],
        phrases: ["u1l3:s1", "u1l3:s2", "u1l2:s4", "u1l4:s5", "u1l4:s1"]
      },
      lessons: [
        {
          id: "u1l1", title: "Kaixo!", es: "Hola y adiós",
          fact: "La **betizu** es una raza de vaca semisalvaje autóctona de Euskal Herria: vive libre en los montes y está en peligro de extinción. Su nombre se suele explicar como *behi* (vaca) + *izu* (asustadiza, salvaje).",
          words: [
            ["kaixo", "hola"],
            ["agur", "adiós"],
            ["bai", "sí"],
            ["ez", "no"],
            ["eskerrik asko", "muchas gracias|gracias"],
            ["mesedez", "por favor"],
            ["eta", "y"]
          ],
          sentences: [
            ["Bai, eskerrik asko.", "Sí, muchas gracias.|Sí, gracias."],
            ["Ez, eskerrik asko.", "No, muchas gracias.|No, gracias."],
            ["Kaixo eta agur!", "¡Hola y adiós!"],
            ["Bai, mesedez.", "Sí, por favor."],
            ["Agur, eskerrik asko!", "¡Adiós, muchas gracias!|¡Adiós, gracias!"]
          ]
        },
        {
          id: "u1l2", title: "Egun on", es: "Según la hora",
          fact: "*Gabon* es «buenas noches», pero *Gabonak* es la Navidad y *Gabon gaua*, la Nochebuena.",
          words: [
            ["egun on", "buenos días"],
            ["arratsalde on", "buenas tardes"],
            ["gabon", "buenas noches"],
            ["gero arte", "hasta luego"],
            ["bihar arte", "hasta mañana"]
          ],
          sentences: [
            ["Egun on, Miren!", "¡Buenos días, Miren!"],
            ["Arratsalde on, Jon.", "Buenas tardes, Jon."],
            ["Gabon eta bihar arte!", "¡Buenas noches y hasta mañana!"],
            ["Agur, gero arte!", "¡Adiós, hasta luego!"],
            ["Egun on eta eskerrik asko.", "Buenos días y muchas gracias.|Buenos días y gracias."]
          ]
        },
        {
          id: "u1l3", title: "Zer moduz?", es: "¿Qué tal?",
          fact: "*Euskaldun* significa literalmente «el que tiene euskera» (*euskara* + *-dun*, «que tiene»). En euskera, lo que te hace vasco es hablar la lengua. Como dice la conocida canción de Oskorri: *euskara da euskaldun egiten gaituena*.",
          words: [
            ["zer moduz?", "¿qué tal?|¿cómo estás?"],
            ["ondo", "bien"],
            ["oso", "muy"],
            ["nahiko", "bastante"],
            ["gaizki", "mal"],
            ["zu", "tú|usted"]
          ],
          sentences: [
            ["Kaixo, zer moduz?", "Hola, ¿qué tal?|Hola, ¿cómo estás?"],
            ["Oso ondo, eta zu?", "Muy bien, ¿y tú?|Muy bien, ¿y usted?"],
            ["Ondo, eskerrik asko.", "Bien, gracias.|Bien, muchas gracias."],
            ["Nahiko ondo.", "Bastante bien."],
            ["Gaizki, oso gaizki.", "Mal, muy mal."]
          ]
        },
        {
          id: "u1l4", title: "Ongi etorri", es: "Expresiones útiles",
          fact: "*Ongi etorri* («bienvenido») se forma con *ongi* (bien) + *etorri* (venido). Y para responder a un *eskerrik asko* se dice *ez horregatik* («no hay de qué»).",
          words: [
            ["ongi etorri", "bienvenido|bienvenida|bienvenidos|bienvenidas"],
            ["barkatu", "perdón|disculpa|perdona|lo siento"],
            ["ez horregatik|ez horregaitik", "de nada"],
            ["mila esker", "mil gracias"],
            ["zorionak", "felicidades|enhorabuena"],
            ["on egin", "buen provecho|que aproveche"]
          ],
          sentences: [
            ["Ongi etorri Bilbora!", "¡Bienvenido a Bilbao!|¡Bienvenida a Bilbao!|¡Bienvenidos a Bilbao!"],
            ["Mila esker, Ane!", "¡Mil gracias, Ane!"],
            ["Zorionak, Mikel!", "¡Felicidades, Mikel!|¡Enhorabuena, Mikel!"],
            ["Barkatu, mesedez.", "Perdón, por favor.|Disculpa, por favor.|Perdona, por favor."],
            ["Eskerrik asko! Ez horregatik.|Eskerrik asko! Ez horregaitik.", "¡Muchas gracias! De nada.|¡Gracias! De nada."]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 2
    {
      id: "u2", title: "Aurkezpenak", subtitle: "Presentarse", color: "#0d9488",
      tip: `El verbo **izan** (ser):
- *ni naiz* — yo soy
- *zu zara* — tú eres / usted es
- *hura da* — él / ella es
- *gu gara* — nosotros somos
- *zuek zarete* — vosotros sois
- *haiek dira* — ellos son

El verbo suele ir **al final**: *Ni Jon naiz* (Yo soy Jon). El pronombre se puede omitir: *Jon naiz*.

Los nombres llevan normalmente el artículo **-a** pegado al final: *ikaslea* (el estudiante). En plural es **-ak**: *ikasleak*.

Para decir de dónde eres se añade **-koa** al lugar: *Bilbokoa naiz* (soy de Bilbao), *Gasteizkoa naiz*. Si el lugar acaba en **-n** o **-l**, es **-goa**: *Irungoa naiz*, *Usurbilgoa naiz*.`,
      recap: {
        points: [
          ["Ni naiz · zu zara · hura da", "El verbo *izan* (ser) va al final: *Ni Jon naiz*. El pronombre se puede omitir: *Jon naiz*."],
          ["gu gara · zuek zarete · haiek dira", "Las formas de plural de *izan*: somos, sois, son."],
          ["ikaslea → ikasleak", "El artículo va pegado al final: *-a* en singular y *-ak* en plural. No hay género: *ikaslea* es «el estudiante» y «la estudiante»."],
          ["Bilbokoa naiz · Irungoa naiz · Nongoa zara?", "Para decir de dónde eres se añade *-koa* al lugar (en plural, *-koak*). Tras *-n* o *-l* es *-goa*: *Irungoa*."],
          ["Nire izena Jon da · Zein da zure izena?", "*Nire* (mi) y *zure* (tu) van delante del nombre."]
        ],
        words: ["u2l1:w1", "u2l1:w2", "u2l1:w3", "u2l1:w4", "u2l2:w3", "u2l2:w5", "u2l3:w1", "u2l4:w7"],
        phrases: ["u2l2:s2", "u2l2:s1", "u2l3:s1", "u2l3:s2", "u2l4:s1"]
      },
      lessons: [
        {
          id: "u2l1", title: "Ni naiz", es: "Yo soy",
          fact: "En euskera no hay género gramatical: *hura* sirve para «él» y para «ella», e *ikaslea* para un estudiante o una estudiante.",
          words: [
            ["ni", "yo"],
            ["naiz", "soy"],
            ["zara", "eres|es"],
            ["nor", "quién"],
            ["ikaslea", "estudiante|el estudiante|la estudiante"]
          ],
          sentences: [
            ["Ni Jon naiz.|Jon naiz.", "Yo soy Jon.|Soy Jon."],
            ["Zu Miren zara?", "¿Tú eres Miren?|¿Eres Miren?|¿Usted es Miren?"],
            ["Nor zara zu?", "¿Quién eres tú?|¿Quién eres?|¿Quién es usted?"],
            ["Ni ikaslea naiz.", "Yo soy estudiante.|Soy estudiante."],
            ["Bai, ni Ane naiz.", "Sí, yo soy Ane.|Sí, soy Ane."]
          ]
        },
        {
          id: "u2l2", title: "Nire izena", es: "Mi nombre",
          fact: "Muchos apellidos vascos describen la casa familiar: *Etxeberria* es «casa nueva», *Goikoetxea* «la casa de arriba» y *Elizondo* «junto a la iglesia».",
          words: [
            ["nire", "mi"],
            ["zure", "tu|su"],
            ["izena", "nombre|el nombre"],
            ["da", "es"],
            ["zein", "cuál"],
            ["hura", "él|ella|aquel|aquella"],
            ["irakaslea", "profesor|profesora|el profesor|la profesora"]
          ],
          sentences: [
            ["Nire izena Jon da.", "Mi nombre es Jon.|Me llamo Jon."],
            ["Zein da zure izena?", "¿Cuál es tu nombre?|¿Cómo te llamas?|¿Cuál es su nombre?"],
            ["Zu irakaslea zara?", "¿Eres profesor?|¿Tú eres profesor?|¿Eres profesora?|¿Tú eres profesora?"],
            ["Ane irakaslea da.", "Ane es profesora.|Ane es la profesora."],
            ["Hura Mikel da.", "Él es Mikel.|Aquel es Mikel."]
          ]
        },
        {
          id: "u2l3", title: "Nongoa zara?", es: "¿De dónde eres?",
          fact: "Euskal Herria tiene siete territorios históricos: Araba, Bizkaia, Gipuzkoa, Nafarroa, Lapurdi, Nafarroa Beherea y Zuberoa. De ahí el lema *Zazpiak bat*: «las siete, una».",
          words: [
            ["nongoa", "de dónde"],
            ["Bilbokoa", "de Bilbao", "origen: soy de Bilbao"],
            ["Donostiakoa", "de San Sebastián|de Donostia"],
            ["Gasteizkoa", "de Vitoria|de Gasteiz|de Vitoria-Gasteiz"],
            ["euskalduna", "vasco|vasca|vascohablante|euskaldun"],
            ["baina", "pero"],
            ["Irungoa", "de Irun|de Irún"]
          ],
          sentences: [
            ["Nongoa zara?", "¿De dónde eres?|¿De dónde es usted?"],
            ["Ni Bilbokoa naiz.|Bilbokoa naiz.", "Yo soy de Bilbao.|Soy de Bilbao."],
            ["Miren Donostiakoa da.", "Miren es de San Sebastián.|Miren es de Donostia."],
            ["Ni Gasteizkoa naiz, baina zu Bilbokoa zara.", "Yo soy de Vitoria, pero tú eres de Bilbao.|Yo soy de Gasteiz, pero tú eres de Bilbao."],
            ["Zu euskalduna zara?", "¿Eres vasco?|¿Eres vasca?|¿Tú eres vasco?|¿Tú eres vasca?|¿Es usted vasco?|¿Es usted vasca?|¿Eres vascohablante?|¿Eres euskaldun?"],
            ["Ni Irungoa naiz.|Irungoa naiz.", "Yo soy de Irun.|Soy de Irun.|Yo soy de Irún.|Soy de Irún."]
          ]
        },
        {
          id: "u2l4", title: "Gu gara", es: "Nosotros somos",
          fact: "Al norte de los Pirineos está *Iparralde* («el lado norte») y al sur *Hegoalde* («el lado sur»). El euskera se habla a los dos lados de la frontera.",
          words: [
            ["gu", "nosotros|nosotras"],
            ["gara", "somos"],
            ["zuek", "vosotros|vosotras|ustedes"],
            ["zarete", "sois|son"],
            ["haiek", "ellos|ellas"],
            ["dira", "son"],
            ["lagunak", "amigos|los amigos|amigas|las amigas"]
          ],
          sentences: [
            ["Gu lagunak gara.|Lagunak gara.", "Somos amigos.|Nosotros somos amigos.|Somos amigas.|Nosotras somos amigas."],
            ["Zuek ikasleak zarete?", "¿Sois estudiantes?|¿Vosotros sois estudiantes?|¿Son estudiantes?"],
            ["Haiek irakasleak dira.", "Ellos son profesores.|Son profesores.|Ellas son profesoras."],
            ["Gu Bilbokoak gara.|Bilbokoak gara.", "Somos de Bilbao.|Nosotros somos de Bilbao."],
            ["Nor dira haiek?", "¿Quiénes son ellos?|¿Quiénes son?|¿Quiénes son ellas?"]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 3
    {
      id: "u3", title: "Zenbakiak", subtitle: "Números", color: "#2563eb",
      tip: `Del 1 al 10: *bat, bi, hiru, lau, bost, sei, zazpi, zortzi, bederatzi, hamar*.

**¿Dónde va el número?**
- *bat* (uno) va **detrás** del nombre: *kafe bat* (un café)
- los demás van **delante**: *bi kafe* (dos cafés), *hiru lagun* (tres amigos)
- con números, el nombre **no** lleva *-a* ni *-ak*.

Del 11 al 20 casi todos empiezan por *hama-* / *heme-* (diez + …): *hamaika, hamabi, hamahiru… hogei*.

Para la edad se usa una frase fija: *Zenbat urte dituzu?* (¿Cuántos años tienes?) — *Hogei urte ditut* (Tengo veinte años).`,
      recap: {
        points: [
          ["kafe bat · bi kafe", "*Bat* (uno) va detrás del nombre; los demás números, delante."],
          ["hiru lagun · lau ikasle", "Con un número, el nombre va sin *-a* ni *-ak*."],
          ["hamaika · hamabi · … · hemeretzi · hogei", "Del 11 al 19 empiezan por *hama-* o *heme-*; el 20 es *hogei*."],
          ["Zenbat urte dituzu? — Hogei urte ditut.", "La edad se dice con *… urte ditut*: «tengo … años»."],
          ["Bost eta bost hamar dira.", "Para sumar: *eta* (y) y *dira* (son)."]
        ],
        words: ["u3l1:w1", "u3l1:w2", "u3l1:w3", "u3l2:w5", "u3l3:w1", "u3l4:w5", "u3l3:w6", "u3l4:w6"],
        phrases: ["u3l1:s1", "u3l1:s2", "u3l3:s5", "u3l4:s1", "u3l4:s3"]
      },
      lessons: [
        {
          id: "u3l1", title: "Bat, bi, hiru", es: "Del 1 al 5",
          fact: "El primer libro impreso en euskera es *Linguae Vasconum Primitiae*, de Bernard Etxepare, publicado en 1545.",
          words: [
            ["bat", "uno|un|una"],
            ["bi", "dos"],
            ["hiru", "tres"],
            ["lau", "cuatro"],
            ["bost", "cinco"],
            ["kafea", "café|el café"]
          ],
          sentences: [
            ["Kafe bat, mesedez.", "Un café, por favor."],
            ["Bi kafe, mesedez.", "Dos cafés, por favor."],
            ["Bat, bi, hiru, lau, bost.", "Uno, dos, tres, cuatro, cinco."],
            ["Hiru lagun gara.", "Somos tres amigos.|Somos tres amigas."],
            ["Lau ikasle dira.", "Son cuatro estudiantes."]
          ]
        },
        {
          id: "u3l2", title: "Sei… hamar", es: "Del 6 al 10",
          fact: "El euskera cuenta de veinte en veinte: 40 es *berrogei* (dos veintes), 60 *hirurogei* (tres veintes) y 80 *laurogei* (cuatro veintes).",
          words: [
            ["sei", "seis"],
            ["zazpi", "siete"],
            ["zortzi", "ocho"],
            ["bederatzi", "nueve"],
            ["hamar", "diez"]
          ],
          sentences: [
            ["Sei, zazpi, zortzi, bederatzi, hamar.", "Seis, siete, ocho, nueve, diez."],
            ["Zortzi ikasle gara.", "Somos ocho estudiantes."],
            ["Hamar lagun dira.", "Son diez amigos.|Son diez amigas."],
            ["Bost eta bost hamar dira.", "Cinco y cinco son diez."],
            ["Zazpi kafe, mesedez.", "Siete cafés, por favor."]
          ]
        },
        {
          id: "u3l3", title: "Hamaika", es: "Del 11 al 15",
          fact: ["La **EHU** (*Euskal Herriko Unibertsitatea*) es la universidad pública vasca, creada en 1980, con campus en Araba, Bizkaia y Gipuzkoa. Muchos de sus grados se pueden estudiar en euskera, y su símbolo lo diseñó el escultor Eduardo Chillida en 1982.", "*Hamaika* es 11, pero también significa «un montón»: *hamaika aldiz* = mil veces."],
          words: [
            ["hamaika", "once"],
            ["hamabi", "doce"],
            ["hamahiru", "trece"],
            ["hamalau", "catorce"],
            ["hamabost", "quince"],
            ["zenbat", "cuántos|cuántas|cuánto"]
          ],
          sentences: [
            ["Hamabi ikasle gara.", "Somos doce estudiantes."],
            ["Sei eta sei hamabi dira.", "Seis y seis son doce."],
            ["Hamabost lagun dira.", "Son quince amigos.|Son quince amigas."],
            ["Zazpi eta zazpi hamalau dira.", "Siete y siete son catorce."],
            ["Zenbat ikasle zarete?", "¿Cuántos estudiantes sois?|¿Cuántos estudiantes son?"]
          ]
        },
        {
          id: "u3l4", title: "Zenbat urte?", es: "Del 16 al 20 y la edad",
          fact: "Para felicitar un cumpleaños se dice *Zorionak!* y muchas veces se añade *urte askotarako!*: «¡por muchos años!».",
          words: [
            ["hamasei", "dieciséis"],
            ["hamazazpi", "diecisiete"],
            ["hemezortzi", "dieciocho"],
            ["hemeretzi", "diecinueve"],
            ["hogei", "veinte"],
            ["urte", "años|año"]
          ],
          sentences: [
            ["Zenbat urte dituzu?", "¿Cuántos años tienes?|¿Cuántos años tiene?|¿Cuántos años tiene usted?"],
            ["Hemezortzi urte ditut.", "Tengo dieciocho años."],
            ["Hogei urte ditut.", "Tengo veinte años."],
            ["Hemeretzi urte dituzu?", "¿Tienes diecinueve años?|¿Tiene diecinueve años?|¿Tiene usted diecinueve años?"],
            ["Hamar eta hamar hogei dira.", "Diez y diez son veinte."]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 4
    {
      id: "u4", title: "Familia", subtitle: "La familia", color: "#7c3aed",
      tip: `**Posesivos:** *nire* (mi), *zure* (tu), *bere* (su), *gure* (nuestro), *zuen* (vuestro), *haien* (su, de ellos).

*Hau* = este / esta, *hauek* = estos / estas: *Hau nire ama da* (Esta es mi madre).

**Hermanos.** En euskera depende de quién hable:
- un chico dice *anaia* (hermano) y *arreba* (hermana)
- una chica dice *neba* (hermano) y *ahizpa* (hermana)

Plural: *-a* → *-ak*: *semea* (el hijo) → *semeak* (los hijos). *Seme-alabak* = hijos e hijas.`,
      recap: {
        points: [
          ["Hau nire ama da · Hauek nire gurasoak dira", "*Hau* es «este, esta» y *hauek*, «estos, estas»."],
          ["nire · zure · bere · gure · zuen", "Los posesivos van delante del nombre: *gure aitona*, *zuen alaba*."],
          ["anaia · arreba / neba · ahizpa", "Un chico dice *anaia* (hermano) y *arreba* (hermana); una chica, *neba* (hermano) y *ahizpa* (hermana)."],
          ["semea → semeak · seme-alabak", "El plural se hace con *-ak*. *Seme-alabak* son los hijos y las hijas."],
          ["Ni ere Bilbokoa naiz.", "*Ere* (también) va detrás de la palabra a la que se refiere."]
        ],
        words: ["u4l1:w1", "u4l1:w2", "u4l1:w5", "u4l2:w1", "u4l2:w4", "u4l3:w1", "u4l3:w2", "u4l4:w1"],
        phrases: ["u4l1:s1", "u4l1:s3", "u4l2:s4", "u4l3:s3", "u4l4:s4"]
      },
      lessons: [
        {
          id: "u4l1", title: "Ama eta aita", es: "Madre y padre",
          fact: "**Olentzero** es el carbonero que baja del monte en Navidad para traer regalos a los niños y niñas de Euskal Herria.",
          words: [
            ["ama", "madre|mamá|la madre"],
            ["aita", "padre|papá|el padre"],
            ["hau", "este|esta|esto"],
            ["hauek", "estos|estas"],
            ["gurasoak", "padres|los padres"],
            ["bere", "su"]
          ],
          sentences: [
            ["Hau nire ama da.", "Esta es mi madre."],
            ["Hau nire aita da.", "Este es mi padre."],
            ["Hauek nire gurasoak dira.", "Estos son mis padres."],
            ["Zure ama irakaslea da?", "¿Tu madre es profesora?"],
            ["Bere aita Bilbokoa da.", "Su padre es de Bilbao."]
          ]
        },
        {
          id: "u4l2", title: "Anaiak eta ahizpak", es: "Hermanos y hermanas",
          fact: "Que la palabra para «hermano» o «hermana» cambie según quién hable (*anaia / neba*, *arreba / ahizpa*) es muy poco habitual entre las lenguas de Europa.",
          words: [
            ["anaia", "hermano", "lo dice un chico"],
            ["arreba", "hermana", "lo dice un chico"],
            ["neba", "hermano", "lo dice una chica"],
            ["ahizpa", "hermana", "lo dice una chica"],
            ["ditut", "tengo", "con plural: bi neba ditut"]
          ],
          sentences: [
            ["Hau nire anaia da.", "Este es mi hermano."],
            ["Nire ahizpa Gasteizkoa da.", "Mi hermana es de Vitoria.|Mi hermana es de Gasteiz."],
            ["Zure arreba ikaslea da?", "¿Tu hermana es estudiante?"],
            ["Bi neba ditut.|Bi anai-arreba ditut.", "Tengo dos hermanos."],
            ["Hiru ahizpa gara.", "Somos tres hermanas."]
          ]
        },
        {
          id: "u4l3", title: "Seme-alabak", es: "Hijos y abuelos",
          fact: "El *baserri* (caserío) ha sido durante siglos el centro de la vida familiar vasca: casa, granja y tierras en un solo lugar. Muchas familias eran conocidas por el nombre de su caserío.",
          words: [
            ["semea", "hijo|el hijo"],
            ["alaba", "hija|la hija"],
            ["seme-alabak", "hijos|los hijos|hijos e hijas"],
            ["aitona", "abuelo|el abuelo"],
            ["amona", "abuela|la abuela"],
            ["gure", "nuestro|nuestra", "delante del nombre: gure etxea"],
            ["zuen", "vuestro|vuestra"]
          ],
          sentences: [
            ["Gure aitona Donostiakoa da.", "Nuestro abuelo es de San Sebastián.|Nuestro abuelo es de Donostia."],
            ["Hau zuen alaba da?", "¿Esta es vuestra hija?|¿Es esta vuestra hija?"],
            ["Ane eta Jon nire seme-alabak dira.", "Ane y Jon son mis hijos."],
            ["Zure aitona eta amona Bilbokoak dira?", "¿Tu abuelo y tu abuela son de Bilbao?|¿Tus abuelos son de Bilbao?"],
            ["Nire semea ikaslea da.", "Mi hijo es estudiante."]
          ]
        },
        {
          id: "u4l4", title: "Nire familia", es: "Mi familia",
          fact: "El pastor vasco (*euskal artzain txakurra*) es una raza de perro autóctona, criada para cuidar los rebaños en el monte.",
          words: [
            ["familia", "familia|la familia"],
            ["txakurra", "perro|el perro"],
            ["katua", "gato|el gato"],
            ["handia", "grande"],
            ["txikia", "pequeño|pequeña"],
            ["ere", "también"]
          ],
          sentences: [
            ["Nire familia handia da.", "Mi familia es grande."],
            ["Gure txakurra txikia da.", "Nuestro perro es pequeño."],
            ["Hau nire katua da.", "Este es mi gato."],
            ["Ni ere Bilbokoa naiz.", "Yo también soy de Bilbao."],
            ["Zure familia txikia da?", "¿Tu familia es pequeña?"]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 5
    {
      id: "u5", title: "Non dago?", subtitle: "Estar y lugares", color: "#ea580c",
      tip: `El verbo **egon** (estar):
- *ni nago* — yo estoy
- *zu zaude* — tú estás
- *hura dago* — él / ella está
- *gu gaude* — nosotros estamos
- *zuek zaudete* — vosotros estáis
- *haiek daude* — ellos están

**"En" un sitio** se dice con una terminación:
- nombres comunes: **-an** → *etxean* (en casa), *kalean* (en la calle); si acaban en *-a*, solo **-n** → *eskolan*; tras consonante, **-ean** → *lanean* (en el trabajo)
- nombres de lugar: **-n** tras vocal (*Bilbon*, *Donostian*), **-en** tras consonante (*Gasteizen*)

**Negación:** *ez* va delante del verbo y el verbo se adelanta: *Ez nago etxean* (No estoy en casa).`,
      recap: {
        points: [
          ["nago · zaude · dago · gaude · zaudete · daude", "El verbo *egon* (estar): estoy, estás, está, estamos, estáis, están."],
          ["etxean · kalean · eskolan · lanean", "«En» un sitio: *-an*; si la palabra acaba en *-a*, solo *-n*; tras consonante, *-ean*."],
          ["Bilbon · Donostian · Gasteizen", "Con nombres de lugar: *-n* tras vocal y *-en* tras consonante."],
          ["Ez nago etxean.", "*Ez* va delante del verbo, y el verbo se adelanta."],
          ["Pozik nago · Nekatuta zaude?", "Cómo estás también se dice con *egon*: *pozik*, *nekatuta*, *gaixorik*…"]
        ],
        words: ["u5l1:w1", "u5l1:w6", "u5l1:w7", "u5l1:w5", "u5l2:w1", "u5l2:w3", "u5l4:w1", "u5l4:w2"],
        phrases: ["u5l1:s1", "u5l1:s2", "u5l3:s2", "u5l3:s1", "u5l2:s5"]
      },
      lessons: [
        {
          id: "u5l1", title: "Non zaude?", es: "¿Dónde estás?",
          fact: "El euskera añade terminaciones a las palabras en lugar de usar preposiciones: *etxe* → *etxean* (en casa), *etxera* (a casa), *etxetik* (desde casa).",
          words: [
            ["non", "dónde"],
            ["nago", "estoy"],
            ["zaude", "estás|está"],
            ["dago", "está"],
            ["etxean", "en casa"],
            ["hemen", "aquí"],
            ["han", "allí|allá"]
          ],
          sentences: [
            ["Non zaude?", "¿Dónde estás?|¿Dónde está usted?"],
            ["Etxean nago.", "Estoy en casa."],
            ["Ni hemen nago.|Hemen nago.", "Yo estoy aquí.|Estoy aquí."],
            ["Non dago Miren?", "¿Dónde está Miren?"],
            ["Jon han dago.", "Jon está allí.|Jon está allá."]
          ]
        },
        {
          id: "u5l2", title: "Kalean", es: "En la calle",
          fact: "Casi todos los pueblos vascos tienen frontón. La pelota vasca se juega a mano, con pala o con cesta (*xistera*).",
          words: [
            ["kalean", "en la calle"],
            ["eskolan", "en la escuela|en el colegio"],
            ["lanean", "en el trabajo|trabajando"],
            ["tabernan", "en el bar"],
            ["gaude", "estamos"],
            ["daude", "están"]
          ],
          sentences: [
            ["Gu kalean gaude.|Kalean gaude.", "Estamos en la calle.|Nosotros estamos en la calle."],
            ["Ama lanean dago.", "Mamá está en el trabajo.|Mamá está trabajando.|La madre está en el trabajo."],
            ["Ikasleak eskolan daude.", "Los estudiantes están en la escuela.|Los estudiantes están en el colegio."],
            ["Lagunak tabernan daude.", "Los amigos están en el bar.|Las amigas están en el bar."],
            ["Ez nago etxean, kalean nago.", "No estoy en casa, estoy en la calle."]
          ]
        },
        {
          id: "u5l3", title: "Bilbon bizi naiz", es: "Dónde vives",
          fact: "Varias ciudades tienen dos nombres oficiales: Vitoria-Gasteiz, Donostia / San Sebastián, Pamplona / Iruña. Bilbao, en euskera, es Bilbo.",
          words: [
            ["Bilbon", "en Bilbao"],
            ["Donostian", "en San Sebastián|en Donostia"],
            ["Gasteizen", "en Vitoria|en Gasteiz"],
            ["Iruñean", "en Pamplona|en Iruña"],
            ["bizi naiz", "vivo"],
            ["bizi zara", "vives|vive"]
          ],
          sentences: [
            ["Ni Bilbon bizi naiz.|Bilbon bizi naiz.", "Yo vivo en Bilbao.|Vivo en Bilbao."],
            ["Non bizi zara?", "¿Dónde vives?|¿Dónde vive usted?"],
            ["Nire aita Gasteizen bizi da.", "Mi padre vive en Vitoria.|Mi padre vive en Gasteiz."],
            ["Gu Iruñean bizi gara.|Iruñean bizi gara.", "Vivimos en Pamplona.|Nosotros vivimos en Pamplona."],
            ["Ane Donostian dago.", "Ane está en San Sebastián.|Ane está en Donostia."]
          ]
        },
        {
          id: "u5l4", title: "Pozik nago", es: "Cómo estás",
          fact: "El Árbol de Gernika (*Gernikako Arbola*) es un símbolo de las libertades vascas: bajo él se reunían las Juntas Generales de Bizkaia.",
          words: [
            ["pozik", "contento|contenta|feliz"],
            ["nekatuta", "cansado|cansada"],
            ["gaixorik", "enfermo|enferma"],
            ["triste", "triste"],
            ["zaudete", "estáis|están"]
          ],
          sentences: [
            ["Pozik nago.", "Estoy contento.|Estoy contenta.|Estoy feliz."],
            ["Nekatuta zaude?", "¿Estás cansado?|¿Estás cansada?"],
            ["Aitona gaixorik dago.", "El abuelo está enfermo."],
            ["Zuek ondo zaudete?", "¿Estáis bien?|¿Vosotros estáis bien?|¿Están bien?"],
            ["Ni ez nago triste.|Ez nago triste.", "Yo no estoy triste.|No estoy triste."]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 6
    {
      id: "u6", title: "Janaria", subtitle: "Comer y beber", color: "#dc2626",
      tip: `Para pedir algo: **… nahi dut** = quiero …, **… nahi duzu?** = ¿quieres …?
- *Kafea nahi dut* — Quiero café
- *Zer nahi duzu?* — ¿Qué quieres?

Con estos verbos (los que tienen objeto), el sujeto lleva **-k** (se llama *ergativo*):
- *ni* → **nik**: *Nik ardoa nahi dut* (Yo quiero vino)
- *zu* → **zuk**: *Zuk zer nahi duzu?* (¿Tú qué quieres?)

Recuerda: *bat* va detrás (*sagar bat*, una manzana) y los demás números delante y sin *-a* (*bi sagar*).`,
      recap: {
        points: [
          ["Kafea nahi dut · Zer nahi duzu?", "Para pedir: *… nahi dut* (quiero) y *… nahi duzu?* (¿quieres?)."],
          ["Nik ardoa nahi dut · Zuk zer nahi duzu?", "Con los verbos que tienen objeto, el sujeto lleva *-k*: *ni* → *nik*, *zu* → *zuk*."],
          ["sagar bat · bi sagar", "*Bat* va detrás; los demás números, delante y sin *-a*."],
          ["Ardoa ala garagardoa?", "En las preguntas para elegir, «o» es *ala*; en las demás frases, *edo*."],
          ["Kontua, mesedez · Zenbat da?", "Para pedir la cuenta y preguntar cuánto es."]
        ],
        words: ["u6l1:w1", "u6l2:w1", "u6l3:w3", "u6l3:w4", "u6l1:w4", "u6l1:w6", "u6l2:w6", "u6l4:w2"],
        phrases: ["u6l1:s3", "u6l1:s2", "u6l3:s1", "u6l2:s2", "u6l4:s1"]
      },
      lessons: [
        {
          id: "u6l1", title: "Kafea, mesedez", es: "Pedir bebidas",
          fact: "El **txakoli** (*txakolina*) es un vino blanco joven, fresco y ligeramente ácido, típico de la costa vasca.",
          words: [
            ["ura", "agua|el agua"],
            ["esnea", "leche|la leche"],
            ["tea", "té|el té"],
            ["nahi dut", "quiero"],
            ["nahi duzu", "quieres|quiere"],
            ["zer", "qué"]
          ],
          sentences: [
            ["Kafea nahi dut.", "Quiero café.|Quiero un café."],
            ["Ura nahi dut, mesedez.", "Quiero agua, por favor."],
            ["Zer nahi duzu?", "¿Qué quieres?|¿Qué quiere?|¿Qué quiere usted?"],
            ["Tea nahi duzu?", "¿Quieres té?|¿Quieres un té?|¿Quiere té?"],
            ["Esnea nahi duzu?", "¿Quieres leche?|¿Quiere leche?"]
          ]
        },
        {
          id: "u6l2", title: "Ogia eta gazta", es: "Comida",
          fact: "El queso **Idiazabal** se hace con leche cruda de oveja, sobre todo de raza *latxa*, una oveja autóctona.",
          words: [
            ["ogia", "pan|el pan"],
            ["sagarra", "manzana|la manzana"],
            ["gazta", "queso|el queso"],
            ["haragia", "carne|la carne"],
            ["arraina", "pescado|el pescado"],
            ["ona", "bueno|buena|rico|rica"]
          ],
          sentences: [
            ["Ogia eta gazta nahi dut.", "Quiero pan y queso."],
            ["Sagar bat nahi duzu?", "¿Quieres una manzana?|¿Quiere una manzana?"],
            ["Arraina nahi dut, ez haragia.", "Quiero pescado, no carne."],
            ["Bi sagar, mesedez.", "Dos manzanas, por favor."],
            ["Gazta hau oso ona da.", "Este queso es muy bueno.|Este queso está muy bueno.|Este queso está muy rico."]
          ]
        },
        {
          id: "u6l3", title: "Nik eta zuk", es: "Yo quiero, tú quieres",
          fact: "En las sidrerías (*sagardotegiak*), cuando se abre la *kupela* (la barrica) alguien grita *Txotx!* y todos se acercan a llenar el vaso.",
          words: [
            ["nik", "yo", "sujeto con -k"],
            ["zuk", "tú|usted", "sujeto con -k"],
            ["ardoa", "vino|el vino"],
            ["garagardoa", "cerveza|la cerveza"],
            ["zukua", "zumo|el zumo|jugo"],
            ["edo", "o"]
          ],
          sentences: [
            ["Nik ardoa nahi dut.", "Yo quiero vino.|Quiero vino."],
            ["Zuk zer nahi duzu?", "¿Tú qué quieres?|¿Qué quieres tú?|¿Usted qué quiere?"],
            ["Nik garagardo bat nahi dut.", "Yo quiero una cerveza.|Quiero una cerveza."],
            ["Ardoa ala garagardoa?|Ardoa edo garagardoa?", "¿Vino o cerveza?"],
            ["Zukua nahi duzu?", "¿Quieres zumo?|¿Quieres un zumo?|¿Quieres jugo?"]
          ]
        },
        {
          id: "u6l4", title: "Jatetxean", es: "En el restaurante",
          fact: "Las sociedades gastronómicas (*txokoak*) nacieron en Donostia en el siglo XIX: grupos de amigos que cocinan y comen juntos en su propio local.",
          words: [
            ["jatetxean", "en el restaurante"],
            ["kontua", "cuenta|la cuenta"],
            ["zenbat da", "cuánto es"],
            ["euro", "euros|euro"],
            ["gosaria", "desayuno|el desayuno"],
            ["bazkaria", "comida|la comida|almuerzo|el almuerzo"]
          ],
          sentences: [
            ["Kontua, mesedez.", "La cuenta, por favor."],
            ["Zenbat da?", "¿Cuánto es?"],
            ["Hamar euro dira.", "Son diez euros."],
            ["Gosaria etxean, bazkaria jatetxean.", "El desayuno en casa, la comida en el restaurante."],
            ["Bazkaria oso ona da.", "La comida está muy buena.|La comida es muy buena.|La comida está muy rica."]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 7
    {
      id: "u7", title: "Nolakoa?", subtitle: "Colores y descripciones", color: "#db2777",
      tip: `El adjetivo va **detrás** del nombre, y el artículo *-a* se pone **una sola vez, al final** del grupo:
- *etxe handia* — la casa grande (no *etxea handia*)
- *txakur beltza* — el perro negro
- *etxe handiak* — las casas grandes

Para preguntar cómo es algo o alguien: *Nolakoa da?* (¿Cómo es?).

**El tiempo:** *bero egiten du* (hace calor), *hotz egiten du* (hace frío), *euria ari du* (está lloviendo).`,
      recap: {
        points: [
          ["etxe handia · txakur beltza", "El adjetivo va detrás del nombre, y el artículo *-a* solo una vez, al final del grupo."],
          ["etxe handiak", "En plural, *-ak* también va al final del grupo."],
          ["Etxea zuria da · Zure lagunak jatorrak dira", "Con *da* y *dira*, el adjetivo lleva *-a* o *-ak*."],
          ["Nolakoa da?", "Para preguntar cómo es algo o alguien."],
          ["Bero egiten du · Hotz egiten du · Euria ari du", "El tiempo: hace calor, hace frío, está lloviendo."]
        ],
        words: ["u7l1:w1", "u7l1:w2", "u7l1:w5", "u7l1:w6", "u7l2:w1", "u7l2:w2", "u7l2:w3", "u7l4:w1"],
        phrases: ["u7l3:s1", "u7l3:s2", "u7l2:s1", "u7l4:s1", "u7l4:s3"]
      },
      lessons: [
        {
          id: "u7l1", title: "Koloreak", es: "Colores",
          fact: "La ikurriña, la bandera vasca, usa tres colores que ya conoces: *gorria* (el fondo), *berdea* (el aspa) y *zuria* (la cruz).",
          words: [
            ["gorria", "rojo|roja"],
            ["urdina", "azul"],
            ["berdea", "verde"],
            ["horia", "amarillo|amarilla"],
            ["zuria", "blanco|blanca"],
            ["beltza", "negro|negra"],
            ["etxea", "casa|la casa"]
          ],
          sentences: [
            ["Etxea zuria da.", "La casa es blanca."],
            ["Nire katua beltza da.", "Mi gato es negro."],
            ["Zure etxea horia da?", "¿Tu casa es amarilla?"],
            ["Sagar gorria nahi dut.", "Quiero la manzana roja.|Quiero una manzana roja."],
            ["Txakur beltza eta katu zuria.", "El perro negro y el gato blanco."]
          ]
        },
        {
          id: "u7l2", title: "Berria eta zaharra", es: "Nuevo y viejo",
          fact: ["Estudiantes de la Escuela de Ingeniería de Bilbao (EHU) forman el equipo **Formula Student Bizkaia**: cada año diseñan y construyen un coche de carreras eléctrico y compiten con universidades de todo el mundo en circuitos como Silverstone y Montmeló.", "Los deportes rurales (*herri kirolak*) nacieron de los trabajos del caserío: cortar troncos (*aizkolariak*), levantar piedras (*harri-jasotzaileak*) o arrastrarlas con bueyes (*idi-probak*)."],
          words: [
            ["berria", "nuevo|nueva"],
            ["zaharra", "viejo|vieja|antiguo|antigua"],
            ["polita", "bonito|bonita|guapo|guapa"],
            ["itsusia", "feo|fea"],
            ["autoa", "coche|el coche|auto"]
          ],
          sentences: [
            ["Etxe berria oso polita da.", "La casa nueva es muy bonita."],
            ["Nire autoa zaharra da.", "Mi coche es viejo."],
            ["Auto gorria berria da.", "El coche rojo es nuevo."],
            ["Txakur txikia oso polita da.", "El perro pequeño es muy bonito."],
            ["Gure etxea zaharra da, baina polita.", "Nuestra casa es vieja, pero bonita."]
          ]
        },
        {
          id: "u7l3", title: "Nolakoa da?", es: "¿Cómo es?",
          fact: "*Urdin* hoy significa azul, pero antiguamente también se usaba para el gris: por eso *ile urdina* es el pelo canoso.",
          words: [
            ["nolakoa", "cómo", "para describir: ¿cómo es?"],
            ["altua", "alto|alta"],
            ["baxua", "bajo|baja"],
            ["gaztea", "joven"],
            ["jatorra", "majo|maja|simpático|simpática"]
          ],
          sentences: [
            ["Nolakoa da zure ama?", "¿Cómo es tu madre?"],
            ["Nire ama altua eta jatorra da.", "Mi madre es alta y maja.|Mi madre es alta y simpática."],
            ["Jon gaztea da.", "Jon es joven."],
            ["Zure lagunak jatorrak dira.", "Tus amigos son majos.|Tus amigas son majas.|Tus amigos son simpáticos.|Tus amigas son simpáticas."],
            ["Ni ez naiz altua.|Ez naiz altua.", "Yo no soy alto.|No soy alto.|Yo no soy alta.|No soy alta."]
          ]
        },
        {
          id: "u7l4", title: "Eguraldia", es: "El tiempo",
          fact: "*Txirimiri* es la lluvia fina y persistente de la costa vasca. ¡La palabra ha pasado también al castellano!",
          words: [
            ["eguraldia", "el tiempo|tiempo", "el clima"],
            ["gaur", "hoy"],
            ["bero", "calor"],
            ["hotz", "frío"],
            ["euria", "lluvia|la lluvia"],
            ["eguzkia", "sol|el sol"]
          ],
          sentences: [
            ["Gaur bero egiten du.", "Hoy hace calor."],
            ["Hotz egiten du.", "Hace frío."],
            ["Euria ari du.|Euria egiten du.", "Está lloviendo.|Llueve."],
            ["Zer eguraldi egiten du?", "¿Qué tiempo hace?"],
            ["Gaur eguzkia dago.|Gaur eguzki egiten du.", "Hoy hace sol.|Hoy hay sol."]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 8
    {
      id: "u8", title: "Egunerokoa", subtitle: "El día a día", color: "#ca8a04",
      tip: `**Días de la semana:** *astelehena, asteartea, asteazkena, osteguna, ostirala, larunbata, igandea*. Para decir cuándo («el lunes», «el domingo») se añade *-an*: *astelehenean* (el lunes), *igandean* (el domingo).

**Presente habitual** = verbo + *-tzen / -ten* + auxiliar:
- *Euskara ikasten dut* — Aprendo euskera
- *Lan egiten dut* — Trabajo
- *Etxera joaten naiz* — Voy a casa

Los verbos con objeto usan *dut / duzu / du*; los que no tienen objeto, *naiz / zara / da*.

**Hacia dónde:** *-ra*: *etxera* (a casa), *lanera* (al trabajo).`,
      recap: {
        points: [
          ["astelehena · asteartea · … · igandea", "Para decir cuándo se añade *-(e)an*: *astelehenean* (el lunes), *igandean* (el domingo)."],
          ["goizean · arratsaldean · gauean", "Por la mañana, por la tarde, por la noche."],
          ["Euskara ikasten dut · Lan egiten dut", "Presente habitual: verbo con *-tzen* / *-ten* + *dut* si tiene objeto."],
          ["Zazpietan jaikitzen naiz · Lanera joaten naiz", "Si el verbo no tiene objeto, va con *naiz* / *zara* / *da*."],
          ["etxera · lanera", "Hacia dónde: *-ra*."]
        ],
        words: ["u8l1:w1", "u8l2:w3", "u8l2:w4", "u8l1:w5", "u8l2:w5", "u8l3:w4", "u8l4:w3", "u8l4:w4"],
        phrases: ["u8l1:s1", "u8l3:s1", "u8l3:s2", "u8l4:s1", "u8l4:s2"]
      },
      lessons: [
        {
          id: "u8l1", title: "Astelehena", es: "Lunes a jueves",
          fact: "*Astelehena* (lunes) significa literalmente «el primero de la semana»: *aste* (semana) + *lehen* (primero).",
          words: [
            ["astelehena", "lunes|el lunes"],
            ["asteartea", "martes|el martes"],
            ["asteazkena", "miércoles|el miércoles"],
            ["osteguna", "jueves|el jueves"],
            ["bihar", "mañana", "el día siguiente"]
          ],
          sentences: [
            ["Gaur astelehena da.", "Hoy es lunes."],
            ["Bihar asteartea da.", "Mañana es martes."],
            ["Gaur asteazkena da?", "¿Hoy es miércoles?"],
            ["Ez, gaur osteguna da.", "No, hoy es jueves."],
            ["Bihar arte, Mikel!", "¡Hasta mañana, Mikel!"]
          ]
        },
        {
          id: "u8l2", title: "Asteburua", es: "El fin de semana",
          fact: "Cada agosto, Bilbao celebra su *Aste Nagusia* («Semana Grande»), con **Marijaia** como símbolo de la fiesta.",
          words: [
            ["ostirala", "viernes|el viernes"],
            ["larunbata", "sábado|el sábado"],
            ["igandea", "domingo|el domingo"],
            ["asteburua", "fin de semana|el fin de semana"],
            ["goizean", "por la mañana|a la mañana"],
            ["gauean", "por la noche|a la noche"]
          ],
          sentences: [
            ["Gaur ostirala da!", "¡Hoy es viernes!"],
            ["Bihar larunbata da.", "Mañana es sábado."],
            ["Igandean etxean nago.", "El domingo estoy en casa."],
            ["Goizean lanean nago.", "Por la mañana estoy en el trabajo.|Por la mañana estoy trabajando."],
            ["Gauean etxean gaude.", "Por la noche estamos en casa."]
          ]
        },
        {
          id: "u8l3", title: "Zer egiten duzu?", es: "¿Qué haces?",
          fact: "Los y las **bertsolaris** improvisan versos cantados, con rima y medida, sobre un tema que les dan en el momento. Las finales del campeonato llenan pabellones enteros.",
          words: [
            ["zer egiten duzu", "qué haces|qué hace"],
            ["lan egiten dut", "trabajo", "verbo: trabajar"],
            ["ikasten dut", "aprendo|estudio"],
            ["euskara", "euskera|el euskera"],
            ["irakurtzen dut", "leo"],
            ["asko", "mucho"]
          ],
          sentences: [
            ["Zer egiten duzu?", "¿Qué haces?|¿Qué hace usted?"],
            ["Euskara ikasten dut.", "Aprendo euskera.|Estudio euskera."],
            ["Bilbon lan egiten dut.", "Trabajo en Bilbao."],
            ["Asko irakurtzen dut.", "Leo mucho."],
            ["Zuk euskara ikasten duzu?", "¿Tú aprendes euskera?|¿Aprendes euskera?|¿Estudias euskera?|¿Usted aprende euskera?|¿Estudia usted euskera?"]
          ]
        },
        {
          id: "u8l4", title: "Nire eguna", es: "Mi día",
          fact: "El euskera es una lengua aislada: no se ha demostrado que esté emparentada con ninguna otra lengua del mundo. Es la única lengua anterior al indoeuropeo que sobrevive en Europa occidental.",
          words: [
            ["jaikitzen naiz", "me levanto"],
            ["joaten naiz", "voy"],
            ["etxera", "a casa"],
            ["lanera", "al trabajo"],
            ["arratsaldean", "por la tarde|a la tarde"],
            ["afaltzen dut", "ceno"],
            ["zazpietan", "a las siete"]
          ],
          sentences: [
            ["Zazpietan jaikitzen naiz.", "Me levanto a las siete."],
            ["Lanera joaten naiz.", "Voy al trabajo."],
            ["Arratsaldean etxera joaten naiz.", "Por la tarde voy a casa."],
            ["Etxean afaltzen dut.", "Ceno en casa."],
            ["Gauean euskara ikasten dut.", "Por la noche estudio euskera.|Por la noche aprendo euskera."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 9
    {
      id: "u9", title: "Zer ordu da?", subtitle: "La hora", color: "#0891b2",
      tip: `Para preguntar la hora: *Zer ordu da?* (¿Qué hora es?).
- *Ordu bata da* — Es la una (en singular)
- *Ordu biak dira* — Son las dos (en plural, con *-ak* y *dira*)
- *hirurak, laurak, bostak, seiak, zazpiak, zortziak, bederatziak, hamarrak, hamaikak, hamabiak*

Ojo: *hiru* → *hirurak*, *lau* → *laurak*, *hamar* → *hamarrak*.

**Y cuarto, y media, menos cuarto:** *eta laurden*, *eta erdiak*, *laurden gutxi*: *Hirurak eta erdiak dira* (Son las tres y media), *Laurak laurden gutxi dira* (Son las cuatro menos cuarto).

**¿A qué hora?** *Zer ordutan?* — con **-etan**: *zazpietan* (a las siete), *hamarretan* (a las diez); pero *ordu batean* (a la una).`,
      recap: {
        points: [
          ["Zer ordu da? — Ordu bata da.", "La una va en singular, con *da*."],
          ["Ordu biak dira · Hirurak dira", "Las demás horas, en plural, con *-ak* y *dira*. Ojo: *hirurak*, *laurak*, *hamarrak*."],
          ["eta laurden · eta erdiak · laurden gutxi", "Y cuarto, y media, menos cuarto: *Seiak eta erdiak dira*."],
          ["Zer ordutan? — Zazpietan.", "«A las…» se dice con *-etan*; pero «a la una» es *ordu batean*."],
          ["Beti goiz jaikitzen naiz.", "*Beti* (siempre), *batzuetan* (a veces), *goiz* (temprano), *berandu* (tarde)."]
        ],
        words: ["u9l1:w1", "u9l2:w7", "u9l2:w4", "u9l2:w5", "u9l3:w5", "u9l4:w1", "u9l4:w2", "u9l4:w3"],
        phrases: ["u9l1:s1", "u9l1:s3", "u9l2:s1", "u9l3:s1", "u9l4:s1"]
      },
      lessons: [
        {
          id: "u9l1", title: "Zer ordu da?", es: "¿Qué hora es?",
          fact: "*Hamaiketakoa* es el tentempié de media mañana. Literalmente significa «el de las once» (*hamaika* = once).",
          words: [
            ["zer ordu da", "qué hora es"],
            ["ordu bata", "la una"],
            ["ordu biak", "las dos"],
            ["hirurak", "las tres"],
            ["laurak", "las cuatro"],
            ["bostak", "las cinco"]
          ],
          sentences: [
            ["Zer ordu da?", "¿Qué hora es?"],
            ["Ordu bata da.", "Es la una."],
            ["Ordu biak dira.", "Son las dos."],
            ["Hirurak dira.", "Son las tres."],
            ["Bostak dira? Ez, laurak dira.", "¿Son las cinco? No, son las cuatro."]
          ]
        },
        {
          id: "u9l2", title: "Eta erdiak", es: "Y media, y cuarto",
          fact: "*Eguerdi* (mediodía) viene de *egun* (día) + *erdi* (mitad): «la mitad del día». Y *gauerdi* (medianoche) es «la mitad de la noche».",
          words: [
            ["seiak", "las seis"],
            ["zazpiak", "las siete"],
            ["zortziak", "las ocho"],
            ["eta erdiak", "y media"],
            ["eta laurden", "y cuarto"],
            ["laurden gutxi", "menos cuarto"],
            ["orain", "ahora"]
          ],
          sentences: [
            ["Seiak eta erdiak dira.", "Son las seis y media."],
            ["Orain zazpiak eta laurden dira.", "Ahora son las siete y cuarto."],
            ["Ordu bata eta erdiak dira.", "Es la una y media."],
            ["Zortziak laurden gutxi dira.", "Son las ocho menos cuarto."],
            ["Ordu biak eta laurden dira.", "Son las dos y cuarto."]
          ]
        },
        {
          id: "u9l3", title: "Zer ordutan?", es: "¿A qué hora?",
          fact: "En euskera hay un verbo para cada comida del día: *gosaldu* (desayunar), *bazkaldu* (comer) y *afaldu* (cenar).",
          words: [
            ["zer ordutan", "a qué hora"],
            ["ordu batean", "a la una"],
            ["bederatzietan", "a las nueve"],
            ["hamarretan", "a las diez"],
            ["eguerdian", "al mediodía"],
            ["bazkaltzen dut", "como", "la comida del mediodía"]
          ],
          sentences: [
            ["Zer ordutan jaikitzen zara?", "¿A qué hora te levantas?"],
            ["Bederatzietan lanean nago.", "A las nueve estoy en el trabajo.|A las nueve estoy trabajando."],
            ["Eguerdian bazkaltzen dut.", "Al mediodía como."],
            ["Hamarretan etxera joaten naiz.", "A las diez voy a casa."],
            ["Ordu batean eskolan nago.", "A la una estoy en la escuela.|A la una estoy en el colegio."]
          ]
        },
        {
          id: "u9l4", title: "Goiz eta berandu", es: "Temprano y tarde",
          fact: "El 3 de diciembre se celebra el Día Internacional del Euskera (*Euskararen Nazioarteko Eguna*).",
          words: [
            ["goiz", "temprano"],
            ["berandu", "tarde", "después de la hora"],
            ["beti", "siempre"],
            ["batzuetan", "a veces"],
            ["ohera", "a la cama"],
            ["hamaiketan", "a las once"]
          ],
          sentences: [
            ["Beti goiz jaikitzen naiz.", "Siempre me levanto temprano."],
            ["Batzuetan berandu afaltzen dut.", "A veces ceno tarde."],
            ["Hamaiketan ohera joaten naiz.", "A las once me voy a la cama.|A las once voy a la cama."],
            ["Igandean berandu jaikitzen naiz.", "El domingo me levanto tarde."],
            ["Zu goiz jaikitzen zara?", "¿Tú te levantas temprano?|¿Te levantas temprano?|¿Usted se levanta temprano?|¿Se levanta temprano?"]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 10
    {
      id: "u10", title: "Gustuak", subtitle: "Lo que te gusta", color: "#4f46e5",
      tip: `**Gustatu** (gustar) funciona como en castellano: lo que gusta es el sujeto.
- *gustatzen zait* — me gusta
- *gustatzen zaizu* — te gusta
- *gustatzen zaio* — le gusta

Si lo que gusta es plural: *gustatzen zaizkit* (me gustan), *gustatzen zaizkizu* (te gustan).

**Negación:** *Ez zait gustatzen* (No me gusta).

**Actividades:** verbo + **-tzea** / **-tea**: *Irakurtzea gustatzen zait* (Me gusta leer), *Mendira joatea* (ir al monte).

**A alguien:** *-(r)i*: *Aitari futbola gustatzen zaio* (A mi padre le gusta el fútbol).

**Preferir:** *nahiago dut* (prefiero).`,
      recap: {
        points: [
          ["Musika gustatzen zait", "Lo que gusta es el sujeto: *zait* (me), *zaizu* (te), *zaio* (le)."],
          ["Sagarrak gustatzen zaizkit", "Si lo que gusta es plural: *zaizkit* (me gustan), *zaizkizu* (te gustan)."],
          ["Kafea ez zait gustatzen.", "En negativo, *ez zait* va delante de *gustatzen*."],
          ["Irakurtzea gustatzen zait", "Para las actividades, el verbo lleva *-tzea* / *-tea*."],
          ["Nik mendia nahiago dut.", "*Nahiago dut* es «prefiero» y *nahiago duzu*, «prefieres»."]
        ],
        words: ["u10l1:w1", "u10l1:w2", "u10l1:w4", "u10l4:w5", "u10l4:w6", "u10l4:w3", "u10l3:w1", "u10l3:w6"],
        phrases: ["u10l1:s2", "u10l1:s4", "u10l2:s2", "u10l3:s2", "u10l4:s1"]
      },
      lessons: [
        {
          id: "u10l1", title: "Gustatzen zait", es: "Me gusta",
          fact: "La *trikitixa* es el acordeón diatónico vasco. Se toca casi siempre acompañado de pandero, y es la música de muchas fiestas.",
          words: [
            ["gustatzen zait", "me gusta"],
            ["gustatzen zaizu", "te gusta|le gusta"],
            ["gustatzen zaio", "le gusta"],
            ["musika", "música|la música"],
            ["futbola", "fútbol|el fútbol"],
            ["txokolatea", "chocolate|el chocolate"]
          ],
          sentences: [
            ["Musika gustatzen zait.", "Me gusta la música."],
            ["Futbola gustatzen zaizu?", "¿Te gusta el fútbol?|¿Le gusta el fútbol?"],
            ["Txokolatea asko gustatzen zait.", "Me gusta mucho el chocolate."],
            ["Aitari futbola gustatzen zaio.", "A mi padre le gusta el fútbol.|A papá le gusta el fútbol."],
            ["Bai, asko gustatzen zait.", "Sí, me gusta mucho."]
          ]
        },
        {
          id: "u10l2", title: "Ez zait gustatzen", es: "No me gusta",
          fact: "El *txistu* es una flauta de tres agujeros que se toca con una sola mano, mientras la otra toca el tamboril (*danbolina*).",
          words: [
            ["ez zait gustatzen", "no me gusta"],
            ["gustatzen zaizkit", "me gustan"],
            ["gustatzen zaizkizu", "te gustan"],
            ["barazkiak", "verduras|las verduras"],
            ["goxokiak|gozoak", "dulces|los dulces|golosinas|las golosinas"],
            ["pixka bat", "un poco"]
          ],
          sentences: [
            ["Kafea ez zait gustatzen.", "No me gusta el café."],
            ["Sagarrak gustatzen zaizkit.", "Me gustan las manzanas."],
            ["Barazkiak ez zaizkit gustatzen.", "No me gustan las verduras."],
            ["Goxokiak gustatzen zaizkizu?", "¿Te gustan los dulces?|¿Te gustan las golosinas?|¿Le gustan los dulces?"],
            ["Pixka bat gustatzen zait.", "Me gusta un poco."]
          ]
        },
        {
          id: "u10l3", title: "Zer egitea?", es: "¿Qué te gusta hacer?",
          fact: "El *aurresku* es una danza de honor: se baila en bodas, homenajes y actos solemnes, y el público se queda en silencio para verla.",
          words: [
            ["irakurtzea|irakurri", "leer"],
            ["abestea|abestu", "cantar"],
            ["dantzatzea|dantzatu", "bailar"],
            ["mendira joatea", "ir al monte"],
            ["igeri egitea|igeri egin", "nadar"],
            ["zaletasuna", "afición|la afición|hobby"]
          ],
          sentences: [
            ["Irakurtzea gustatzen zait.", "Me gusta leer."],
            ["Zer egitea gustatzen zaizu?", "¿Qué te gusta hacer?|¿Qué le gusta hacer?"],
            ["Mendira joatea asko gustatzen zait.", "Me gusta mucho ir al monte."],
            ["Dantzatzea ez zait gustatzen.", "No me gusta bailar."],
            ["Nire zaletasuna abestea da.", "Mi afición es cantar.|Mi hobby es cantar."]
          ]
        },
        {
          id: "u10l4", title: "Nahiago dut", es: "Prefiero",
          fact: ["La **Korrika** es una carrera de relevos a favor del euskera que organiza AEK cada dos años desde 1980. Durante unos once días recorre más de 2.000 km por Euskal Herria, día y noche y sin parar. Cada kilómetro lo «compra» un grupo (una escuela, un club, una cuadrilla…) y el dinero sirve para la enseñanza del euskera a personas adultas. El testigo (*lekukoa*) lleva dentro un mensaje secreto que se lee en la meta.", "El Festival de Cine de San Sebastián (*Donostiako Zinemaldia*) se celebra cada septiembre desde 1953."],
          words: [
            ["nahiago dut", "prefiero"],
            ["nahiago duzu", "prefieres|prefiere"],
            ["zinema", "cine|el cine"],
            ["antzerkia", "teatro|el teatro"],
            ["kirola", "deporte|el deporte"],
            ["mendia", "monte|el monte|montaña|la montaña"]
          ],
          sentences: [
            ["Zer nahiago duzu, zinema ala antzerkia?|Zer nahiago duzu, zinema edo antzerkia?", "¿Qué prefieres, cine o teatro?|¿Qué prefieres, el cine o el teatro?"],
            ["Nik mendia nahiago dut.", "Yo prefiero el monte.|Prefiero el monte.|Yo prefiero la montaña."],
            ["Mendira joatea nahiago dut.", "Prefiero ir al monte.|Prefiero ir a la montaña."],
            ["Kirola gustatzen zait, baina musika nahiago dut.", "Me gusta el deporte, pero prefiero la música."],
            ["Zinema asko gustatzen zait.", "Me gusta mucho el cine."]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 11
    {
      id: "u11", title: "Etxea", subtitle: "La casa", color: "#059669",
      tip: `**Hay** se dice con *egon*: *Etxean hiru logela daude* (En casa hay tres habitaciones), *Ohe bat dago* (Hay una cama). Para responder: *Bai, badago* (Sí, hay).

**No hay**: con *ez dago* el nombre lleva **-(r)ik** (partitivo): *ogia* → *Ez dago ogirik* (No hay pan), *ura* → *Ez dago urik* (No hay agua).

**Dónde está algo** respecto a otra cosa:
- *mahai gainean* — encima de la mesa
- *ohe azpian* — debajo de la cama
- *etxe barruan* — dentro de casa
- *egongelaren ondoan* — al lado del salón (con *-(r)en*, «de»)`,
      recap: {
        points: [
          ["Ohe bat dago · Hiru logela daude", "«Hay» se dice con *egon*: *dago* con una cosa, *daude* con varias."],
          ["Bai, badago.", "Así se responde que sí hay."],
          ["Ez dago ogirik · Ez dago urik", "«No hay»: el nombre lleva *-(r)ik*."],
          ["mahai gainean · ohe azpian · etxe barruan", "Encima, debajo, dentro: van detrás del nombre, que no lleva *-a*."],
          ["egongelaren ondoan", "«Al lado de»: el nombre lleva *-(r)en* (de)."]
        ],
        words: ["u11l1:w1", "u11l1:w2", "u11l1:w3", "u11l1:w4", "u11l2:w2", "u11l2:w4", "u11l3:w5", "u11l4:w5"],
        phrases: ["u11l1:s3", "u11l1:s1", "u11l3:s1", "u11l4:s1", "u11l4:s2"]
      },
      lessons: [
        {
          id: "u11l1", title: "Nire etxea", es: "Mi casa",
          fact: "El *baserri* tradicional reunía bajo un mismo tejado la vivienda, la cuadra y el pajar: personas y animales vivían en la misma casa.",
          words: [
            ["sukaldea", "cocina|la cocina"],
            ["logela", "habitación|la habitación|dormitorio"],
            ["egongela", "salón|el salón|sala|la sala"],
            ["komuna", "baño|el baño|servicio|el servicio"],
            ["etxebizitza", "vivienda|piso|el piso"]
          ],
          sentences: [
            ["Nire etxean hiru logela daude.", "En mi casa hay tres habitaciones."],
            ["Sukaldea txikia da.", "La cocina es pequeña."],
            ["Komuna non dago?", "¿Dónde está el baño?"],
            ["Egongela oso handia da.", "El salón es muy grande.|La sala es muy grande."],
            ["Etxebizitza berria oso polita da.", "El piso nuevo es muy bonito.|La vivienda nueva es muy bonita."]
          ]
        },
        {
          id: "u11l2", title: "Badago", es: "Hay",
          fact: "*Etxe* aparece en cientos de apellidos y lugares: *Etxeberria*, *Etxebarria*, *Etxegarai*, *Etxeandia* (la casa grande)…",
          words: [
            ["badago", "hay"],
            ["mahaia", "mesa|la mesa"],
            ["aulkia", "silla|la silla"],
            ["ohea", "cama|la cama"],
            ["telebista", "televisión|la televisión|tele|la tele"]
          ],
          sentences: [
            ["Logelan ohe bat dago.", "En la habitación hay una cama."],
            ["Egongelan telebista bat dago.", "En el salón hay una televisión.|En la sala hay una televisión."],
            ["Sukaldean mahai bat eta lau aulki daude.", "En la cocina hay una mesa y cuatro sillas."],
            ["Bai, badago.", "Sí, hay."],
            ["Hemen aulki bat dago.", "Aquí hay una silla."]
          ]
        },
        {
          id: "u11l3", title: "Ez dago ogirik", es: "No hay pan",
          fact: "De una persona muy buena se dice que es *ogi puska baino hobea*: «más buena que un pedazo de pan», ¡igual que en castellano!",
          words: [
            ["ez dago", "no hay|no está"],
            ["ogirik", "pan", "con «no hay»: ez dago ogirik"],
            ["urik", "agua", "con «no hay»: ez dago urik"],
            ["esnerik", "leche", "con «no hay»: ez dago esnerik"],
            ["hozkailua", "nevera|la nevera|frigorífico|el frigorífico"],
            ["ezer", "nada", "ez dago ezer"]
          ],
          sentences: [
            ["Ez dago ogirik.", "No hay pan."],
            ["Hozkailuan ez dago esnerik.", "En la nevera no hay leche.|En el frigorífico no hay leche."],
            ["Etxean ez dago urik.", "En casa no hay agua."],
            ["Ez dago ezer.", "No hay nada."],
            ["Hozkailuan gazta dago, baina ez dago ogirik.", "En la nevera hay queso, pero no hay pan."]
          ]
        },
        {
          id: "u11l4", title: "Mahai gainean", es: "Encima de la mesa",
          fact: "*Giltza* significa «llave», pero también «clave»: *hori da giltza* = esa es la clave.",
          words: [
            ["gainean", "encima|sobre"],
            ["azpian", "debajo"],
            ["ondoan", "al lado"],
            ["barruan", "dentro"],
            ["giltzak", "llaves|las llaves"],
            ["liburua", "libro|el libro"]
          ],
          sentences: [
            ["Giltzak mahai gainean daude.", "Las llaves están encima de la mesa.|Las llaves están sobre la mesa."],
            ["Katua ohe azpian dago.", "El gato está debajo de la cama."],
            ["Liburua aulki gainean dago.", "El libro está encima de la silla.|El libro está sobre la silla."],
            ["Txakurra etxe barruan dago.", "El perro está dentro de casa."],
            ["Sukaldea egongelaren ondoan dago.", "La cocina está al lado del salón."]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 12
    {
      id: "u12", title: "Erosketak", subtitle: "De compras", color: "#c026d3",
      tip: `Para preguntar el precio: *Zenbat balio du?* (¿Cuánto cuesta?) o *Zenbat da?* (¿Cuánto es?).

**Este, ese, aquel:** *hau*, *hori*, *hura* (plural: *hauek*, *horiek*, *haiek*). Van **detrás** del nombre, sin *-a*: *kamiseta hau* (esta camiseta), *galtza horiek* (esos pantalones).

**Más grande / más pequeño:** *-ago*: *handiagoa*, *txikiagoa*, *merkeagoa* (más barato).

**Pedir con educación:** *nahi nuke* (querría, me gustaría) es más suave que *nahi dut* (quiero): *Hau probatu nahi nuke* (Querría probarme esto).`,
      recap: {
        points: [
          ["Zenbat balio du? · Zenbat da?", "Para preguntar el precio."],
          ["kamiseta hau · kamiseta hori · oinetako horiek", "*Hau*, *hori* y *hura* van detrás del nombre, que no lleva *-a*."],
          ["handiagoa · txikiagoa", "Para comparar se añade *-ago* (más): *handiagoa*, «más grande»."],
          ["Kamiseta hau probatu nahi nuke.", "*Nahi nuke* (querría) es más amable que *nahi dut* (quiero)."],
          ["txartelarekin · eskudirutan", "Para pagar: con tarjeta o en efectivo."]
        ],
        words: ["u12l1:w3", "u12l1:w4", "u12l2:w1", "u12l2:w2", "u12l2:w3", "u12l2:w4", "u12l4:w3", "u12l4:w6"],
        phrases: ["u12l1:s1", "u12l1:s5", "u12l3:s2", "u12l4:s1", "u12l4:s2"]
      },
      lessons: [
        {
          id: "u12l1", title: "Dendan", es: "En la tienda",
          fact: "El mercado de Ordizia se celebra todos los miércoles desde 1512, y es uno de los más conocidos de Euskal Herria.",
          words: [
            ["dendan", "en la tienda"],
            ["zenbat balio du", "cuánto cuesta|cuánto vale"],
            ["merkea", "barato|barata"],
            ["garestia", "caro|cara"],
            ["erosten dut", "compro"],
            ["balio du", "cuesta|vale"]
          ],
          sentences: [
            ["Zenbat balio du?", "¿Cuánto cuesta?|¿Cuánto vale?"],
            ["Oso garestia da.", "Es muy caro.|Es muy cara."],
            ["Hau merkea da.", "Esto es barato.|Este es barato.|Esta es barata."],
            ["Ogia dendan erosten dut.", "Compro el pan en la tienda."],
            ["Hogei euro balio du.", "Cuesta veinte euros.|Vale veinte euros."]
          ]
        },
        {
          id: "u12l2", title: "Arropa", es: "La ropa",
          fact: "En las competiciones vascas al ganador se le pone una *txapela* (boina). Por eso *txapeldun* significa «campeón»: «el que tiene la txapela».",
          words: [
            ["arropa", "ropa|la ropa"],
            ["kamiseta", "camiseta|la camiseta"],
            ["galtzak", "pantalones|los pantalones"],
            ["oinetakoak", "zapatos|los zapatos|calzado"],
            ["jaka", "chaqueta|la chaqueta"],
            ["soinekoa", "vestido|el vestido"]
          ],
          sentences: [
            ["Kamiseta urdin bat nahi dut.", "Quiero una camiseta azul."],
            ["Galtza hauek oso politak dira.", "Estos pantalones son muy bonitos."],
            ["Jaka hau garestia da.", "Esta chaqueta es cara."],
            ["Soineko gorria oso polita da.", "El vestido rojo es muy bonito."],
            ["Nire oinetakoak zaharrak dira.", "Mis zapatos son viejos."]
          ]
        },
        {
          id: "u12l3", title: "Hau ala hori?", es: "¿Este o ese?",
          fact: "Como en castellano, el euskera tiene tres demostrativos según la distancia: *hau* (cerca de mí), *hori* (cerca de ti) y *hura* (lejos de los dos).",
          words: [
            ["hori", "ese|esa|eso"],
            ["horiek", "esos|esas"],
            ["ala", "o", "en preguntas: hau ala hori?"],
            ["handiagoa", "más grande"],
            ["txikiagoa", "más pequeño|más pequeña"]
          ],
          sentences: [
            ["Kamiseta hori polita da.", "Esa camiseta es bonita."],
            ["Hau ala hori?", "¿Este o ese?|¿Esto o eso?|¿Esta o esa?"],
            ["Jaka hau handiagoa da.", "Esta chaqueta es más grande."],
            ["Txikiagoa nahi dut.", "Lo quiero más pequeño.|Quiero uno más pequeño.|La quiero más pequeña."],
            ["Oinetako horiek garestiak dira.", "Esos zapatos son caros."]
          ]
        },
        {
          id: "u12l4", title: "Nahi nuke", es: "Querría…",
          fact: "La cooperativa Mondragon nació en Arrasate en 1956 y hoy es uno de los mayores grupos cooperativos del mundo.",
          words: [
            ["nahi nuke", "querría|me gustaría"],
            ["probatu", "probar|probarme"],
            ["ordaindu", "pagar"],
            ["txartelarekin|txartelez", "con tarjeta"],
            ["eskudirutan", "en efectivo"],
            ["poltsa", "bolsa|la bolsa"],
            ["guztira", "en total"]
          ],
          sentences: [
            ["Kamiseta hau probatu nahi nuke.", "Querría probarme esta camiseta.|Me gustaría probarme esta camiseta."],
            ["Txartelarekin ordaindu nahi nuke.", "Querría pagar con tarjeta.|Me gustaría pagar con tarjeta."],
            ["Eskudirutan ordaindu nahi dut.", "Quiero pagar en efectivo."],
            ["Poltsa bat nahi duzu?", "¿Quieres una bolsa?|¿Quiere una bolsa?"],
            ["Zenbat da guztira?", "¿Cuánto es en total?"]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 13
    {
      id: "u13", title: "Hirian", subtitle: "Moverse por la ciudad", color: "#0284c7",
      tip: `**Hacia dónde:** *-ra*: *Bilbora*, *etxera*, *hondartzara*. Tras consonante, *-era*: *Gasteizera*.
**Desde dónde:** *-tik*: *Bilbotik*, *etxetik*, *Gasteiztik*.

**Ir y venir** (ahora):
- *joan*: *ni noa* (voy), *zu zoaz* (vas), *hura doa* (va)
- *etorri*: *ni nator* (vengo), *zu zatoz* (vienes), *hura dator* (viene)

**En qué medio:** *-z*: *autobusez* (en autobús), *trenez* (en tren), *autoz* (en coche), *oinez* (a pie).

**Direcciones:** *eskuinera* (a la derecha), *ezkerrera* (a la izquierda), *zuzen* (recto).`,
      recap: {
        points: [
          ["Bilbora · etxera · Gasteizera", "Hacia dónde: *-ra* (tras consonante, *-era*)."],
          ["Bilbotik · lanetik · Gasteiztik", "Desde dónde: *-tik*."],
          ["noa · zoaz · doa", "*Joan* (ir), ahora: voy, vas, va."],
          ["nator · zatoz · dator", "*Etorri* (venir): vengo, vienes, viene."],
          ["autobusez · trenez · oinez", "En qué medio: *-z*."]
        ],
        words: ["u13l1:w1", "u13l2:w1", "u13l4:w1", "u13l4:w2", "u13l4:w3", "u13l4:w4", "u13l4:w5", "u13l3:w6"],
        phrases: ["u13l1:s1", "u13l1:s2", "u13l2:s1", "u13l3:s1", "u13l4:s1"]
      },
      lessons: [
        {
          id: "u13l1", title: "Nora zoaz?", es: "¿Adónde vas?",
          fact: "El Camino de Santiago del Norte entra por Irun y recorre toda la costa vasca, pasando por Donostia y Bilbao.",
          words: [
            ["nora", "adónde|a dónde"],
            ["noa", "voy", "ahora: Bilbora noa"],
            ["zoaz", "vas|va"],
            ["doa", "va"],
            ["Bilbora", "a Bilbao"],
            ["Donostiara", "a San Sebastián|a Donostia"],
            ["hondartzara", "a la playa"]
          ],
          sentences: [
            ["Nora zoaz?", "¿Adónde vas?|¿A dónde vas?"],
            ["Bilbora noa.", "Voy a Bilbao."],
            ["Ane Donostiara doa.", "Ane va a San Sebastián.|Ane va a Donostia."],
            ["Hondartzara noa, eta zu?", "Voy a la playa, ¿y tú?"],
            ["Etxera noa.", "Voy a casa."]
          ]
        },
        {
          id: "u13l2", title: "Nondik zatoz?", es: "¿De dónde vienes?",
          fact: "El Puente de Bizkaia, entre Portugalete y Getxo, es el puente transbordador más antiguo del mundo (1893) y es Patrimonio de la Humanidad.",
          words: [
            ["nondik", "de dónde", "procedencia: ¿de dónde vienes?"],
            ["nator", "vengo"],
            ["zatoz", "vienes|viene"],
            ["dator", "viene"],
            ["lanetik", "del trabajo"],
            ["Bilbotik", "de Bilbao|desde Bilbao", "procedencia: vengo de Bilbao"]
          ],
          sentences: [
            ["Nondik zatoz?", "¿De dónde vienes?|¿De dónde viene?"],
            ["Lanetik nator.", "Vengo del trabajo."],
            ["Bilbotik nator.", "Vengo de Bilbao."],
            ["Mikel Gasteiztik dator.", "Mikel viene de Vitoria.|Mikel viene de Gasteiz."],
            ["Eskolatik etxera noa.", "Voy de la escuela a casa.|Voy del colegio a casa."]
          ]
        },
        {
          id: "u13l3", title: "Autobusez", es: "En autobús",
          fact: "El museo Guggenheim de Bilbao, diseñado por Frank Gehry, se inauguró en 1997 y cambió la imagen de la ciudad.",
          words: [
            ["autobusez", "en autobús"],
            ["trenez", "en tren"],
            ["autoz", "en coche"],
            ["oinez", "a pie|andando"],
            ["bizikletaz", "en bicicleta|en bici"],
            ["geltokia", "estación|la estación|parada|la parada", "de tren o autobús"]
          ],
          sentences: [
            ["Lanera autobusez joaten naiz.", "Voy al trabajo en autobús."],
            ["Donostiara trenez noa.", "Voy a San Sebastián en tren.|Voy a Donostia en tren."],
            ["Eskolara oinez joaten gara.", "Vamos a la escuela a pie.|Vamos a la escuela andando.|Vamos al colegio andando.|Vamos al colegio a pie."],
            ["Non dago tren geltokia?", "¿Dónde está la estación de tren?"],
            ["Bizikletaz zatoz?", "¿Vienes en bicicleta?|¿Vienes en bici?"]
          ]
        },
        {
          id: "u13l4", title: "Eskuinera", es: "A la derecha",
          fact: "*Ezker* es «izquierda», y *ezkerra* también es «zurdo» o «zurda»: *ezkerra naiz* = soy zurdo.",
          words: [
            ["eskuinera|eskuinetara", "a la derecha"],
            ["ezkerrera|ezkerretara", "a la izquierda"],
            ["zuzen", "recto|todo recto"],
            ["gertu", "cerca"],
            ["urrun", "lejos"],
            ["lehenengo", "primero|primera"],
            ["gero", "luego|después"]
          ],
          sentences: [
            ["Barkatu, non dago geltokia?", "Perdón, ¿dónde está la estación?|Disculpa, ¿dónde está la estación?"],
            ["Lehenengo kalea ezkerrera.", "La primera calle a la izquierda."],
            ["Eskuinera eta gero zuzen.", "A la derecha y luego recto.|A la derecha y después recto."],
            ["Hondartza urrun dago?", "¿La playa está lejos?|¿Está lejos la playa?"],
            ["Ez, oso gertu dago.", "No, está muy cerca."]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 14
    {
      id: "u14", title: "Osasuna", subtitle: "El cuerpo y la salud", color: "#e11d48",
      tip: `**Tener** (algo singular): *dut* (tengo), *duzu* (tienes), *du* (tiene). Con plural: *ditut*, *dituzu*, *ditu*: *Begi urdinak ditut* (Tengo los ojos azules).

**Me duele…** se dice «tengo dolor de…»: parte del cuerpo + **-ko mina dut**:
- *buruko mina dut* — me duele la cabeza
- *sabeleko mina* — dolor de tripa
- *eztarriko mina* — dolor de garganta

**¿Qué te pasa?** — *Zer gertatzen zaizu?*

**Hábitos** con el presente habitual: *kirola egiten dut* (hago deporte), *lo egiten dut* (duermo), *jaten dut* (como), *edaten dut* (bebo).`,
      recap: {
        points: [
          ["dut · duzu · du", "Tener: tengo, tienes, tiene."],
          ["Begi urdinak ditut.", "Si lo que tienes es plural: *ditut*, *dituzu*, *ditu*."],
          ["Buruko mina dut.", "«Me duele…»: parte del cuerpo + *-ko mina dut*."],
          ["Zer gertatzen zaizu?", "Para preguntar qué le pasa a alguien."],
          ["Egunero kirola egiten dut.", "Los hábitos, con el presente habitual: *egiten dut*, *jaten dut*, *edaten dut*."]
        ],
        words: ["u14l1:w1", "u14l1:w2", "u14l1:w4", "u14l2:w1", "u14l3:w2", "u14l3:w3", "u14l3:w5", "u14l4:w1"],
        phrases: ["u14l3:s1", "u14l2:s1", "u14l3:s2", "u14l3:s4", "u14l4:s1"]
      },
      lessons: [
        {
          id: "u14l1", title: "Gorputza", es: "El cuerpo",
          fact: "Muchas palabras del cuerpo son compuestos transparentes: *betazal* (párpado) es *begi* (ojo) + *azal* (piel), «la piel del ojo».",
          words: [
            ["burua", "cabeza|la cabeza"],
            ["eskua", "mano|la mano"],
            ["hanka", "pierna|la pierna"],
            ["begiak", "ojos|los ojos"],
            ["ilea", "pelo|el pelo"],
            ["dut", "tengo", "con singular: ile beltza dut"]
          ],
          sentences: [
            ["Begi urdinak ditut.", "Tengo los ojos azules.|Tengo ojos azules."],
            ["Ile beltza dut.", "Tengo el pelo negro."],
            ["Nire ahizpak ile horia du.", "Mi hermana tiene el pelo rubio."],
            ["Zure begiak oso politak dira.", "Tus ojos son muy bonitos."],
            ["Esku txikiak dituzu.", "Tienes las manos pequeñas.|Tienes manos pequeñas."]
          ]
        },
        {
          id: "u14l2", title: "Buruko mina", es: "Me duele la cabeza",
          fact: "*Osasuna* significa «salud» (y también «fuerza, vigor»): de ahí toma su nombre el club de fútbol de Pamplona, fundado en 1920. Y para brindar se dice *Topa!*",
          words: [
            ["mina", "dolor|el dolor"],
            ["buruko mina", "dolor de cabeza"],
            ["sabeleko mina", "dolor de tripa|dolor de estómago|dolor de barriga"],
            ["hortzetako mina|haginetako mina", "dolor de muelas|dolor de dientes"],
            ["eztarriko mina", "dolor de garganta"],
            ["hotzeria", "resfriado|catarro"]
          ],
          sentences: [
            ["Buruko mina dut.", "Me duele la cabeza.|Tengo dolor de cabeza."],
            ["Sabeleko mina duzu?", "¿Te duele la tripa?|¿Tienes dolor de tripa?|¿Te duele el estómago?"],
            ["Hotzeria dut.", "Tengo un resfriado.|Estoy resfriado.|Estoy resfriada.|Tengo catarro."],
            ["Amak hortzetako mina du.|Amak haginetako mina du.", "Mi madre tiene dolor de muelas.|A mamá le duelen las muelas.|Mamá tiene dolor de muelas."],
            ["Eztarriko mina dut.", "Me duele la garganta.|Tengo dolor de garganta."]
          ]
        },
        {
          id: "u14l3", title: "Zer gertatzen zaizu?", es: "¿Qué te pasa?",
          fact: "*Sendagile* (médico) viene de *sendatu* (curar) + *-gile* («el que hace»): literalmente, «el que cura».",
          words: [
            ["zer gertatzen zaizu", "qué te pasa|qué le pasa"],
            ["sendagilea|medikua", "médico|el médico|médica|la médica"],
            ["sukarra", "fiebre|la fiebre"],
            ["ospitalea", "hospital|el hospital"],
            ["hobeto", "mejor"],
            ["botika", "medicina|la medicina|medicamento"]
          ],
          sentences: [
            ["Zer gertatzen zaizu?", "¿Qué te pasa?|¿Qué le pasa?"],
            ["Sukarra dut.", "Tengo fiebre."],
            ["Sendagilea ospitalean dago.", "El médico está en el hospital.|La médica está en el hospital."],
            ["Gaur hobeto nago.", "Hoy estoy mejor."],
            ["Botika hau oso ona da.", "Esta medicina es muy buena.|Este medicamento es muy bueno."]
          ]
        },
        {
          id: "u14l4", title: "Osasuntsu", es: "Hábitos sanos",
          fact: "La Behobia-San Sebastián es una carrera popular de unos 20 km que cada noviembre reúne a miles de corredores entre Behobia y Donostia.",
          words: [
            ["egunero", "todos los días|cada día"],
            ["kirola egiten dut", "hago deporte"],
            ["lo egiten dut", "duermo"],
            ["jaten dut", "como", "verbo: comer"],
            ["edaten dut", "bebo"],
            ["fruta", "fruta|la fruta"]
          ],
          sentences: [
            ["Egunero kirola egiten dut.", "Hago deporte todos los días.|Todos los días hago deporte."],
            ["Zortzi ordu lo egiten dut.", "Duermo ocho horas."],
            ["Ur asko edaten dut.", "Bebo mucha agua."],
            ["Egunero fruta jaten dut.", "Como fruta todos los días.|Todos los días como fruta."],
            ["Zuk kirola egiten duzu?", "¿Tú haces deporte?|¿Haces deporte?"]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 15
    {
      id: "u15", title: "Iragana", subtitle: "Hablar del pasado", color: "#65a30d",
      tip: `**Lo que has hecho hoy** (o esta semana, este año): participio + *dut / naiz*:
- *Gaur lan egin dut* — Hoy he trabajado
- *Gaur Bilbora joan naiz* — Hoy he ido a Bilbao

El participio suele acabar en **-tu**, **-i** o **-n**: *ikasi*, *erosi*, *ikusi*, *jan*, *edan*, *egin*, *joan*, *etorri*.

**Ayer o antes** se usa el pasado:
- con *naiz* → **nintzen**: *Atzo Bilbora joan nintzen* (Ayer fui a Bilbao)
- con *dut* → **nuen**: *Atzo lan egin nuen* (Ayer trabajé)
- *zu*: *zinen* / *zenuen*; *hura*: *zen* / *zuen*`,
      recap: {
        points: [
          ["Gaur lan egin dut", "Lo que has hecho hoy: participio + *dut* si hay objeto…"],
          ["Gaur Bilbora joan naiz", "…y + *naiz* si no lo hay, como con *joan* o *etorri*."],
          ["ikasi · erosi · jan · egin · joan · etorri", "Los participios suelen acabar en *-tu*, *-i* o *-n*."],
          ["Atzo Donostiara joan nintzen.", "Para ayer o antes, *naiz* pasa a *nintzen*…"],
          ["Atzo lan asko egin nuen.", "…y *dut* pasa a *nuen*."]
        ],
        words: ["u15l3:w1", "u15l3:w2", "u15l2:w5", "u15l2:w6", "u15l1:w1", "u15l2:w1", "u15l3:w5", "u15l3:w3"],
        phrases: ["u15l1:s1", "u15l1:s2", "u15l3:s4", "u15l3:s1", "u15l4:s4"]
      },
      lessons: [
        {
          id: "u15l1", title: "Zer egin duzu?", es: "¿Qué has hecho?",
          fact: "Durante siglos el euskera se escribió poco y se transmitió sobre todo de boca en boca: canciones, cuentos, refranes y bertsos.",
          words: [
            ["egin dut", "he hecho"],
            ["ikasi dut", "he aprendido|he estudiado"],
            ["jan dut", "he comido"],
            ["edan dut", "he bebido|me he tomado"],
            ["erosi dut", "he comprado"],
            ["zer egin duzu", "qué has hecho"]
          ],
          sentences: [
            ["Gaur zer egin duzu?", "¿Qué has hecho hoy?"],
            ["Gaur euskara ikasi dut.", "Hoy he estudiado euskera.|Hoy he aprendido euskera."],
            ["Gaur sagar bat jan dut.", "Hoy he comido una manzana."],
            ["Kafe bat edan dut.", "Me he tomado un café.|He bebido un café."],
            ["Ogia erosi dut.", "He comprado el pan.|He comprado pan."]
          ]
        },
        {
          id: "u15l2", title: "Gaur joan naiz", es: "Hoy he ido",
          fact: ["Además del batua, el euskera tiene dialectos (*euskalkiak*). Según la clasificación del lingüista Koldo Zuazo son seis: occidental (*bizkaiera*), central (*gipuzkera*), navarro, navarro-labortano, suletino (*zuberera*) y navarro oriental, hoy desaparecido. Se notan hasta en lo más básico: «he comido» es *jan dut* en batua, *jan dot* en Bizkaia y *jan det* en buena parte de Gipuzkoa. El batua no los sustituye: es el puente para que nos entendamos todos.", "Euskaltzaindia, la Real Academia de la Lengua Vasca, se fundó en 1919. En 1968 puso las bases del euskera unificado (*batua*)."],
          words: [
            ["joan naiz", "he ido|me he ido"],
            ["joan zara", "has ido|te has ido"],
            ["etorri naiz", "he venido|he llegado"],
            ["etorri da", "ha venido|ha llegado"],
            ["gaur goizean", "esta mañana"],
            ["aste honetan", "esta semana"]
          ],
          sentences: [
            ["Gaur goizean lanera joan naiz.", "Esta mañana he ido al trabajo."],
            ["Aste honetan Bilbora joan naiz.", "Esta semana he ido a Bilbao."],
            ["Mikel etorri da?", "¿Ha venido Mikel?|¿Ha llegado Mikel?"],
            ["Bai, gaur etorri da.", "Sí, ha venido hoy.|Sí, hoy ha venido."],
            ["Nora joan zara?", "¿Adónde has ido?|¿A dónde has ido?"]
          ]
        },
        {
          id: "u15l3", title: "Atzo", es: "Ayer",
          fact: "Durante el franquismo el euskera estuvo prohibido en la vida pública. Las *ikastolak*, escuelas en euskera, siguieron enseñando, muchas veces de forma clandestina.",
          words: [
            ["atzo", "ayer"],
            ["iaz", "el año pasado"],
            ["joan nintzen", "fui", "verbo ir"],
            ["joan zinen", "fuiste|fue"],
            ["egin nuen", "hice"],
            ["zen", "era|fue|estaba"]
          ],
          sentences: [
            ["Atzo Donostiara joan nintzen.", "Ayer fui a San Sebastián.|Ayer fui a Donostia."],
            ["Atzo lan asko egin nuen.", "Ayer trabajé mucho."],
            ["Atzo igandea zen.", "Ayer era domingo.|Ayer fue domingo."],
            ["Nora joan zinen atzo?", "¿Adónde fuiste ayer?|¿A dónde fuiste ayer?"],
            ["Iaz Iruñean bizi nintzen.", "El año pasado vivía en Pamplona.|El año pasado vivía en Iruña."]
          ]
        },
        {
          id: "u15l4", title: "Asteburuan", es: "El fin de semana pasado",
          fact: "Hoy los jóvenes son el grupo de edad que más euskera sabe: gracias a la escuela, la lengua ha ganado hablantes en las últimas décadas.",
          words: [
            ["joan den asteburuan", "el fin de semana pasado"],
            ["ikusi nuen", "vi"],
            ["afaldu nuen", "cené"],
            ["lagunekin", "con amigos|con amigas|con los amigos|con las amigas|con mis amigos|con mis amigas"],
            ["pelikula|filma", "película|la película"],
            ["ondo pasatu nuen", "me lo pasé bien|lo pasé bien"]
          ],
          sentences: [
            ["Joan den asteburuan mendira joan nintzen.", "El fin de semana pasado fui al monte."],
            ["Lagunekin afaldu nuen.", "Cené con mis amigos.|Cené con mis amigas.|Cené con los amigos.|Cené con amigos."],
            ["Pelikula bat ikusi nuen.", "Vi una película."],
            ["Oso ondo pasatu nuen.", "Me lo pasé muy bien.|Lo pasé muy bien."],
            ["Zer egin zenuen asteburuan?", "¿Qué hiciste el fin de semana?|¿Qué hiciste el fin de semana pasado?|¿Qué hizo usted el fin de semana?"]
          ]
        }
      ]
    },

    // ───────────────────────────────────────────── 16
    {
      id: "u16", title: "Etorkizuna", subtitle: "Planes y fiestas", color: "#9333ea",
      tip: `**Futuro:** participio + **-ko** (o **-go** si acaba en *-n*) + *dut / naiz*:
- *ikasi* → *ikasiko dut* (aprenderé)
- *etorri* → *etorriko naiz* (vendré)
- *joan* → *joango naiz* (iré)
- *egin* → *egingo dut* (haré)

**Planes:** *…-ko asmoa dut* (tengo intención de…, pienso…): *Udan hondartzara joateko asmoa dut*.

**Cuándo:** *bihar* (mañana), *datorren astean* (la semana que viene), *udan* (en verano), *neguan* (en invierno).`,
      recap: {
        points: [
          ["ikasiko dut · etorriko naiz", "Futuro: participio + *-ko* + *dut* / *naiz*."],
          ["joango naiz · egingo dut", "Si el participio acaba en *-n*, se añade *-go*."],
          ["Udan hondartzara joateko asmoa dut.", "Planes: *…-ko asmoa dut* (pienso…, tengo intención de…)."],
          ["bihar · datorren astean · udan · neguan", "Cuándo: mañana, la semana que viene, en verano, en invierno."],
          ["Pixkanaka ikasten ari naiz.", "*Ari naiz* es «estar haciendo algo»: *ikasten ari naiz*, «estoy aprendiendo»."]
        ],
        words: ["u16l2:w1", "u16l2:w3", "u16l3:w1", "u16l3:w4", "u16l3:w5", "u16l4:w1", "u16l4:w4", "u16l4:w5"],
        phrases: ["u16l1:s2", "u16l1:s1", "u16l2:s4", "u16l3:s5", "u16l4:s1"]
      },
      lessons: [
        {
          id: "u16l1", title: "Bihar", es: "Mañana",
          fact: "*Bihar* es «mañana» y *etzi*, «pasado mañana»: una palabra para un día que en castellano necesita dos.",
          words: [
            ["joango naiz", "iré|voy a ir"],
            ["etorriko naiz", "vendré|voy a venir"],
            ["egingo dut", "haré|voy a hacer"],
            ["ikusiko dut", "veré|voy a ver"],
            ["datorren astean", "la semana que viene|la próxima semana"]
          ],
          sentences: [
            ["Bihar Bilbora joango naiz.", "Mañana iré a Bilbao.|Mañana voy a ir a Bilbao."],
            ["Zer egingo duzu bihar?", "¿Qué harás mañana?|¿Qué vas a hacer mañana?"],
            ["Datorren astean etorriko naiz.", "Vendré la semana que viene.|Vendré la próxima semana.|La semana que viene vendré."],
            ["Gero ikusiko dut.", "Lo veré luego.|Luego lo veré."],
            ["Bihar lan egingo dut.", "Mañana trabajaré.|Mañana voy a trabajar."]
          ]
        },
        {
          id: "u16l2", title: "Oporrak", es: "Las vacaciones",
          fact: "El monte es casi una religión en Euskal Herria: hay cientos de clubes de montaña (*mendi taldeak*) y subir al monte el domingo es toda una tradición.",
          words: [
            ["oporrak", "vacaciones|las vacaciones"],
            ["oporretan", "en vacaciones"],
            ["udan", "en verano"],
            ["neguan", "en invierno"],
            ["bidaiatuko dut", "viajaré|voy a viajar"],
            ["asmoa dut", "tengo intención|pienso", "…-ko asmoa dut"]
          ],
          sentences: [
            ["Udan oporrak izango ditut.", "En verano tendré vacaciones."],
            ["Neguan mendira joango naiz.", "En invierno iré al monte.|En invierno voy a ir al monte."],
            ["Oporretan asko bidaiatuko dut.", "En vacaciones viajaré mucho.|En vacaciones voy a viajar mucho."],
            ["Udan hondartzara joateko asmoa dut.", "En verano pienso ir a la playa.|En verano tengo intención de ir a la playa."],
            ["Zer egingo duzu oporretan?", "¿Qué harás en vacaciones?|¿Qué vas a hacer en vacaciones?"]
          ]
        },
        {
          id: "u16l3", title: "Jaiak", es: "Las fiestas",
          fact: "Los Sanfermines de Iruñea terminan el 14 de julio a medianoche, cuando la gente canta el *Pobre de mí* con velas encendidas.",
          words: [
            ["jaiak", "fiestas|las fiestas"],
            ["herriko jaiak", "las fiestas del pueblo"],
            ["Gabonetan", "en Navidad"],
            ["urtebetetzea", "cumpleaños|el cumpleaños"],
            ["oparia", "regalo|el regalo"],
            ["abuztuan", "en agosto"]
          ],
          sentences: [
            ["Herriko jaiak abuztuan dira.", "Las fiestas del pueblo son en agosto."],
            ["Gabonetan Olentzero etortzen da.", "En Navidad viene Olentzero."],
            ["Bihar nire urtebetetzea da.", "Mañana es mi cumpleaños."],
            ["Oparia zuretzat da.", "El regalo es para ti.|El regalo es para usted."],
            ["Zorionak eta urte askotarako!", "¡Felicidades y por muchos años!|¡Felicidades y que cumplas muchos más!"]
          ]
        },
        {
          id: "u16l4", title: "Aurrera!", es: "¡Adelante!",
          fact: "Si has llegado hasta aquí, ya tienes una buena base. El siguiente paso es el nivel A2, en un euskaltegi o por tu cuenta. Ikasi, erabili eta gozatu!",
          words: [
            ["euskaraz", "en euskera"],
            ["hitz egiten dut", "hablo"],
            ["ikasten ari naiz", "estoy aprendiendo|estoy estudiando"],
            ["pixkanaka|poliki-poliki", "poco a poco"],
            ["laster arte", "hasta pronto"],
            ["aurrera", "adelante|ánimo"]
          ],
          sentences: [
            ["Euskaraz hitz egiten duzu?", "¿Hablas euskera?|¿Hablas en euskera?"],
            ["Bai, pixka bat.", "Sí, un poco."],
            ["Pixkanaka ikasten ari naiz.|Poliki-poliki ikasten ari naiz.", "Estoy aprendiendo poco a poco."],
            ["Laster arte!", "¡Hasta pronto!"],
            ["Aurrera, eta laster arte!", "¡Ánimo, y hasta pronto!|¡Adelante, y hasta pronto!"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 17
    {
      id: "u17", title: "Tabernan", subtitle: "En el bar", color: "#b45309", beta: true,
      tip: `**Pedir:** *nahi dut* (quiero) o, más educado, *nahi nuke* (querría):
- *Kafe bat nahi nuke, mesedez.*
- *Zer hartuko duzu?* — ¿Qué vas a tomar?
- *Garagardo bat hartuko dut.* — Tomaré una cerveza.

**Uno o varios:** con plural, el verbo cambia: *pintxo bat hartuko **dut*** → *bi pintxo hartuko **ditut***.

**Pagar:** *Kontua, mesedez* (la cuenta, por favor) · *Zenbat da?* (¿cuánto es?) · *txartelez* (con tarjeta) · *eskudirutan* (en efectivo).`,
      recap: {
        points: [
          ["Kafe bat nahi nuke.", "*Nahi nuke* (querría) es más educado que *nahi dut* (quiero)."],
          ["Zer hartuko duzu?", "Para pedir: *hartuko dut* (tomaré), *hartuko duzu?* (¿tomarás?)."],
          ["pintxo bat hartuko dut · bi pintxo hartuko ditut", "Con varias cosas, *dut* pasa a *ditut*."],
          ["Kontua, mesedez. Zenbat da?", "La cuenta, por favor. ¿Cuánto es?"],
          ["txartelez · eskudirutan", "Con tarjeta · en efectivo."]
        ],
        words: ["u17l1:w1", "u17l1:w2", "u17l2:w1", "u17l2:w2", "u17l3:w1", "u17l3:w2", "u17l4:w1", "u17l4:w2"],
        phrases: ["u17l1:s1", "u17l2:s1", "u17l3:s1", "u17l4:s1", "u17l1:s2"]
      },
      lessons: [
        {
          id: "u17l1", title: "Zer hartuko duzu?", es: "¿Qué vas a tomar?",
          fact: "El *zurito* es un vaso pequeño de cerveza, muy de Bizkaia y Gipuzkoa. Ir de bar en bar con la cuadrilla tomando zuritos o vinos se llama *txikiteo*.",
          words: [
            ["garagardoa", "cerveza|la cerveza"],
            ["ardo beltza", "vino tinto|el vino tinto"],
            ["ura", "agua|el agua"],
            ["zuritoa", "zurito|el zurito", "vaso pequeño de cerveza"],
            ["kafesnea", "café con leche|el café con leche"],
            ["hartuko dut", "tomaré|voy a tomar"]
          ],
          sentences: [
            ["Zer hartuko duzu?", "¿Qué vas a tomar?|¿Qué tomarás?|¿Qué va a tomar?"],
            ["Garagardo bat, mesedez.", "Una cerveza, por favor."],
            ["Nik kafesne bat hartuko dut.", "Yo tomaré un café con leche.|Yo voy a tomar un café con leche."],
            ["Ur botila bat nahi nuke.", "Querría una botella de agua.|Quisiera una botella de agua."],
            ["Bi zurito eta ardo beltz bat.", "Dos zuritos y un vino tinto."]
          ]
        },
        {
          id: "u17l2", title: "Pintxoak", es: "Los pinchos",
          fact: "La *gilda* (guindilla, anchoa y aceituna) nació en Donostia en los años cuarenta. Le pusieron el nombre de la película *Gilda*, de Rita Hayworth: «verde, salada y un poco picante».",
          words: [
            ["pintxoa", "pincho|el pincho"],
            ["tortilla", "tortilla|la tortilla"],
            ["gilda", "gilda|la gilda", "guindilla, anchoa y aceituna"],
            ["beroa", "caliente"],
            ["zein?", "¿cuál?|¿qué?"],
            ["goxoa", "rico|rica|sabroso|sabrosa"]
          ],
          sentences: [
            ["Zein pintxo nahi duzu?", "¿Qué pincho quieres?|¿Cuál pincho quieres?"],
            ["Tortilla pintxo bat, mesedez.", "Un pincho de tortilla, por favor."],
            ["Hau beroa da?", "¿Esto se come caliente?|¿Esto se toma caliente?|¿Esto se sirve caliente?|¿Esto es caliente?"],
            ["Gilda hau oso goxoa da.", "Esta gilda está muy rica.|Esta gilda es muy rica."],
            ["Bi pintxo hartuko ditut.", "Tomaré dos pinchos.|Voy a tomar dos pinchos."]
          ]
        },
        {
          id: "u17l3", title: "Kontua, mesedez", es: "La cuenta, por favor",
          fact: "En muchos bares de pintxos se paga al final: dices al camarero lo que has tomado y te cobra. ¡Funciona gracias a la confianza!",
          words: [
            ["kontua", "la cuenta|cuenta"],
            ["zenbat da?", "¿cuánto es?"],
            ["guztira", "en total"],
            ["txartelez|txartelarekin", "con tarjeta"],
            ["eskudirutan", "en efectivo"],
            ["ordaindu", "pagar"]
          ],
          sentences: [
            ["Kontua, mesedez.", "La cuenta, por favor."],
            ["Zenbat da guztira?", "¿Cuánto es en total?"],
            ["Txartelez ordain dezaket?", "¿Puedo pagar con tarjeta?"],
            ["Eskudirutan ordainduko dut.", "Pagaré en efectivo.|Voy a pagar en efectivo."],
            ["Hamabi euro dira.", "Son doce euros."]
          ]
        },
        {
          id: "u17l4", title: "Mahai bat", es: "Una mesa",
          fact: "Antes de comer se dice *On egin!*: ¡que aproveche! Y quien está a la mesa responde *Baita zuri ere!* (¡igualmente!).",
          words: [
            ["mahaia", "mesa|la mesa"],
            ["erreserba", "reserva|la reserva"],
            ["lehenengo platera", "primer plato|el primer plato"],
            ["bigarren platera", "segundo plato|el segundo plato"],
            ["postrea", "postre|el postre"],
            ["eguneko menua", "menú del día|el menú del día"]
          ],
          sentences: [
            ["Bi lagunentzako mahaia nahi nuke.", "Querría una mesa para dos personas.|Quisiera una mesa para dos personas.|Querría una mesa para dos."],
            ["Erreserba bat dut.|Erreserba bat daukat.", "Tengo una reserva."],
            ["Eguneko menua hartuko dugu.", "Tomaremos el menú del día.|Vamos a tomar el menú del día."],
            ["Zer dago postrerako?", "¿Qué hay de postre?"],
            ["On egin!", "¡Que aproveche!|¡Buen provecho!"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 18
    {
      id: "u18", title: "Lagunekin", subtitle: "Quedar con amigos", color: "#0e7490", beta: true,
      tip: `**Nosotros en futuro:** *-ko gara* / *-ko dugu*:
- *geratuko gara* (quedaremos) · *joango gara* (iremos)
- *afalduko dugu* (cenaremos) · *ikusiko dugu* (veremos)

**Invitar:** *…etorri nahi duzu?* (¿quieres venir…?) · *…-ko gogoa dut* (tengo ganas de…).

**Decir que no, con cariño:** *Gaur ezin dut* (hoy no puedo) · *Beste egun batean?* (¿otro día?) · *Hurrengoan bai!* (¡la próxima sí!).`,
      recap: {
        points: [
          ["Zer ordutan geratuko gara?", "*Geratu* es quedar; en futuro con «nosotros»: *geratuko gara*."],
          ["Zinemara etorri nahi duzu?", "Invitar: *…etorri nahi duzu?*, ¿quieres venir…?"],
          ["Gaur ezin dut, lanpetuta nago.", "*Ezin dut*: no puedo. *Lanpetuta*: ocupado/a."],
          ["Larunbatean mendira joango gara.", "*Joango gara*: iremos. *-ra* marca adónde: *mendira*, *hondartzara*."],
          ["Ondo pasatu!", "¡Pásalo bien! Para despedirse antes de un plan."]
        ],
        words: ["u18l1:w1", "u18l1:w2", "u18l2:w1", "u18l2:w2", "u18l3:w1", "u18l3:w2", "u18l4:w1", "u18l4:w2"],
        phrases: ["u18l1:s1", "u18l2:s1", "u18l3:s1", "u18l4:s1", "u18l1:s2"]
      },
      lessons: [
        {
          id: "u18l1", title: "Geratuko gara?", es: "¿Quedamos?",
          fact: "La *kuadrilla* (cuadrilla) es el grupo de amigos de toda la vida: en Euskal Herria suele formarse de niños y dura décadas.",
          words: [
            ["geratu|gelditu", "quedar"],
            ["gaur arratsaldean", "esta tarde"],
            ["zer ordutan?", "¿a qué hora?"],
            ["elkarrekin", "juntos|juntas"],
            ["ados", "de acuerdo|vale"],
            ["kuadrilla", "cuadrilla|la cuadrilla", "grupo de amigos"]
          ],
          sentences: [
            ["Gaur arratsaldean geratuko gara?", "¿Quedamos esta tarde?|¿Quedaremos esta tarde?"],
            ["Zer ordutan geratuko gara?", "¿A qué hora quedamos?|¿A qué hora quedaremos?"],
            ["Zortzietan plazan.", "A las ocho en la plaza."],
            ["Ados, gero arte!", "¡De acuerdo, hasta luego!|¡Vale, hasta luego!"],
            ["Kuadrillarekin afalduko dugu.", "Cenaremos con la cuadrilla.|Vamos a cenar con la cuadrilla."]
          ]
        },
        {
          id: "u18l2", title: "Zinemara?", es: "¿Al cine?",
          fact: "El Festival de Cine de San Sebastián (*Donostiako Zinemaldia*) se celebra cada septiembre desde 1953.",
          words: [
            ["zinema", "cine|el cine"],
            ["filma|pelikula", "película|la película"],
            ["kontzertua", "concierto|el concierto"],
            ["sarrera", "entrada|la entrada"],
            ["etorri nahi duzu?", "¿quieres venir?"],
            ["gogoa dut", "tengo ganas", "…-ko gogoa dut"]
          ],
          sentences: [
            ["Zinemara etorri nahi duzu?", "¿Quieres venir al cine?"],
            ["Bai, gogo handia dut.", "Sí, tengo muchas ganas."],
            ["Sarrerak erosiko ditut.", "Compraré las entradas.|Voy a comprar las entradas."],
            ["Filma zortzi eta erdietan hasten da.", "La película empieza a las ocho y media."],
            ["Kontzertua oso ona izan da.", "El concierto ha sido muy bueno."]
          ]
        },
        {
          id: "u18l3", title: "Gaur ezin dut", es: "Hoy no puedo",
          fact: "*Agian* y *beharbada* significan «quizás». En Iparralde *agian* también expresa deseo: *Agian!*, «¡ojalá!».",
          words: [
            ["ezin dut", "no puedo"],
            ["beste egun batean", "otro día"],
            ["lanpetuta", "ocupado|ocupada"],
            ["berandu", "tarde"],
            ["agian|beharbada", "quizás|a lo mejor|tal vez"],
            ["hurrengoan", "la próxima vez"]
          ],
          sentences: [
            ["Gaur ezin dut, lanpetuta nago.", "Hoy no puedo, estoy ocupado.|Hoy no puedo, estoy ocupada."],
            ["Beste egun batean?", "¿Otro día?"],
            ["Agian bihar.", "Quizás mañana.|A lo mejor mañana.|Tal vez mañana."],
            ["Barkatu, berandu iritsiko naiz.", "Perdona, llegaré tarde.|Perdón, llegaré tarde.|Perdona, voy a llegar tarde."],
            ["Hurrengoan bai!", "¡La próxima vez sí!|¡La próxima sí!"]
          ]
        },
        {
          id: "u18l4", title: "Asteburuko plana", es: "El plan del fin de semana",
          fact: "Un plan muy vasco de domingo: subir al monte por la mañana y bajar a comer al pueblo. Muchas cimas tienen un buzón montañero donde se dejan tarjetas.",
          words: [
            ["mendira", "al monte"],
            ["hondartzara", "a la playa"],
            ["txangoa", "excursión|la excursión"],
            ["autoz", "en coche"],
            ["goizean goiz", "temprano por la mañana|por la mañana temprano"],
            ["ondo pasatu", "pásalo bien|que lo pases bien|pasarlo bien"]
          ],
          sentences: [
            ["Larunbatean mendira joango gara.", "El sábado iremos al monte.|El sábado vamos a ir al monte."],
            ["Goizean goiz aterako gara.", "Saldremos temprano por la mañana.|Saldremos por la mañana temprano."],
            ["Autoz joango gara.", "Iremos en coche.|Vamos a ir en coche."],
            ["Zu ere etorriko zara?", "¿Tú también vendrás?|¿Vendrás tú también?"],
            ["Ondo pasatu!", "¡Pásalo bien!|¡Que lo pases bien!|¡Pasadlo bien!"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 19
    {
      id: "u19", title: "Iritziak", subtitle: "Dar tu opinión", color: "#4d7c0f", beta: true,
      tip: `**Opinar:**
- *Nire ustez…* — en mi opinión…
- *…-(e)la uste dut* — creo que…: *ona **da*** → *ona **dela** uste dut* (creo que es bueno).
- *Zer uste duzu?* — ¿qué crees?

**Acuerdo y desacuerdo:** *ados nago* (estoy de acuerdo) · *ez nago ados* · *arrazoia duzu* (tienes razón).

**Por qué:** *zergatik?* (¿por qué?) → *…-lako* (porque): *garestia **da*** → *garestia **delako*** (porque es caro).

**Comparar:** *-ago* = más: *merke* → *merkeago* (más barato), *azkar* → *azkarrago* (más rápido). *Hobea*: mejor.`,
      recap: {
        points: [
          ["Nire ustez, filma ona da.", "*Nire ustez*: en mi opinión."],
          ["Ona dela uste dut.", "Creo que…: el verbo se vuelve *-(e)la*: *da* → *dela*."],
          ["Ez nago ados. Arrazoia duzu.", "No estoy de acuerdo · Tienes razón."],
          ["Garestia delako.", "Porque: *-lako*. *Da* → *delako*."],
          ["merkeago · azkarrago · hobea", "Comparar: *-ago* (más…). *Hobea* es «mejor»."]
        ],
        words: ["u19l1:w1", "u19l1:w2", "u19l2:w1", "u19l2:w2", "u19l3:w1", "u19l3:w2", "u19l4:w1", "u19l4:w2"],
        phrases: ["u19l1:s1", "u19l2:s1", "u19l3:s1", "u19l4:s1", "u19l1:s2"]
      },
      lessons: [
        {
          id: "u19l1", title: "Nire ustez", es: "En mi opinión",
          fact: "En euskera la opinión va antes del verbo «creer»: *ona dela uste dut* es, palabra por palabra, «que es bueno creo».",
          words: [
            ["uste dut", "creo|pienso"],
            ["nire ustez", "en mi opinión|a mi parecer"],
            ["ona", "bueno|buena"],
            ["txarra", "malo|mala"],
            ["interesgarria", "interesante"],
            ["aspergarria", "aburrido|aburrida"]
          ],
          sentences: [
            ["Nire ustez, filma ona da.", "En mi opinión, la película es buena.|A mi parecer, la película es buena."],
            ["Liburu hau oso interesgarria da.", "Este libro es muy interesante."],
            ["Ona dela uste dut.", "Creo que es bueno.|Creo que es buena.|Pienso que es bueno.|Pienso que es buena."],
            ["Aspergarria dela uste dut.", "Creo que es aburrido.|Creo que es aburrida.|Pienso que es aburrido."],
            ["Zer uste duzu?", "¿Qué crees?|¿Qué piensas?|¿Tú qué piensas?"]
          ]
        },
        {
          id: "u19l2", title: "Ados nago", es: "Estoy de acuerdo",
          fact: "De *ados* salen *adostu* (ponerse de acuerdo) y *adostasuna* (acuerdo, consenso).",
          words: [
            ["ados nago", "estoy de acuerdo"],
            ["ez nago ados", "no estoy de acuerdo"],
            ["arrazoia duzu", "tienes razón"],
            ["noski", "claro|por supuesto"],
            ["egia da", "es verdad|es cierto"],
            ["baina", "pero"]
          ],
          sentences: [
            ["Zurekin ados nago.", "Estoy de acuerdo contigo.|Estoy de acuerdo con usted."],
            ["Ez nago ados.", "No estoy de acuerdo."],
            ["Arrazoia duzu.", "Tienes razón.|Tiene razón."],
            ["Egia da, baina garestia da.", "Es verdad, pero es caro.|Es cierto, pero es caro.|Es verdad, pero es cara."],
            ["Noski, zergatik ez?", "Claro, ¿por qué no?|Por supuesto, ¿por qué no?"]
          ]
        },
        {
          id: "u19l3", title: "Zergatik?", es: "¿Por qué?",
          fact: "*Zergatik* (¿por qué?) es literalmente «por qué cosa»: *zer* (qué) + *-gatik* (por).",
          words: [
            ["zergatik?", "¿por qué?"],
            ["delako", "porque es|porque está"],
            ["garestia", "caro|cara"],
            ["merkea", "barato|barata"],
            ["erraza", "fácil"],
            ["zaila", "difícil"]
          ],
          sentences: [
            ["Zergatik ez zaizu gustatzen?", "¿Por qué no te gusta?"],
            ["Garestia delako.", "Porque es caro.|Porque es cara."],
            ["Euskara ez da hain zaila.", "El euskera no es tan difícil."],
            ["Hau merkeagoa da.", "Esto es más barato.|Este es más barato.|Esta es más barata."],
            ["Tren hau hobea da, azkarragoa delako.", "Este tren es mejor, porque es más rápido."]
          ]
        },
        {
          id: "u19l4", title: "Alde ala aurka?", es: "¿A favor o en contra?",
          fact: "En euskera, *alde* (a favor) y *aurka* (en contra) van detrás de lo que se apoya: *zure alde*, «a tu favor».",
          words: [
            ["alde", "a favor", "…-ren alde"],
            ["aurka", "en contra", "…-ren aurka"],
            ["arazoa", "problema|el problema"],
            ["irtenbidea", "solución|la solución"],
            ["garrantzitsua", "importante"],
            ["beharbada|agian", "quizás|tal vez"]
          ],
          sentences: [
            ["Ideia horren alde nago.", "Estoy a favor de esa idea."],
            ["Ni aurka nago.|Ni kontra nago.", "Yo estoy en contra."],
            ["Hori ez da arazoa.", "Eso no es un problema.|Eso no es problema."],
            ["Oso garrantzitsua da.", "Es muy importante."],
            ["Beharbada arrazoia duzu.", "Quizás tienes razón.|Tal vez tienes razón.|Quizás tengas razón."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 20
    {
      id: "u20", title: "Sentimenduak", subtitle: "Emociones", color: "#be185d", beta: true,
      tip: `**Cómo estás:** *nago* + adjetivo: *pozik nago* (estoy contento/a), *nekatuta nago* (estoy cansado/a).

**Lo que tienes:** muchas sensaciones van con *dut* (tengo): *gosea dut* (tengo hambre), *egarria dut* (tengo sed), *beldurra dut* (tengo miedo), *logura dut* (tengo sueño).

**Querer a alguien:** *maite zaitut* (te quiero) · *maite dut* (lo quiero, me encanta).

**Animar:** *Animo!* · *Ez kezkatu* (no te preocupes) · *Zorte on!* (¡buena suerte!).`,
      recap: {
        points: [
          ["Gaur oso pozik nago.", "Estados: adjetivo + *nago*."],
          ["Gosea dut. Beldurra dut.", "Hambre, sed, miedo, sueño… se «tienen»: *dut*."],
          ["Maite zaitut.", "Te quiero."],
          ["Ez kezkatu, ondo aterako da.", "No te preocupes, saldrá bien."],
          ["Sentitzen dut.", "Lo siento."]
        ],
        words: ["u20l1:w1", "u20l1:w2", "u20l2:w1", "u20l2:w2", "u20l3:w1", "u20l3:w2", "u20l4:w1", "u20l4:w2"],
        phrases: ["u20l1:s1", "u20l2:s1", "u20l3:s1", "u20l4:s1", "u20l1:s2"]
      },
      lessons: [
        {
          id: "u20l1", title: "Nola zaude?", es: "¿Cómo estás?",
          fact: "*Pozik* viene de *poza* (alegría) con *-ik*. Igual se forman *bizirik* (vivo) o *isilik* (callado).",
          words: [
            ["pozik", "contento|contenta|feliz"],
            ["triste", "triste"],
            ["haserre", "enfadado|enfadada"],
            ["nekatuta", "cansado|cansada"],
            ["urduri", "nervioso|nerviosa"],
            ["lasai", "tranquilo|tranquila"]
          ],
          sentences: [
            ["Gaur oso pozik nago.", "Hoy estoy muy contento.|Hoy estoy muy contenta.|Hoy estoy muy feliz."],
            ["Zergatik zaude triste?", "¿Por qué estás triste?"],
            ["Nekatuta nago.", "Estoy cansado.|Estoy cansada."],
            ["Urduri nago azterketagatik.", "Estoy nervioso por el examen.|Estoy nerviosa por el examen."],
            ["Lasai, dena ondo dago.", "Tranquilo, todo está bien.|Tranquila, todo está bien.|Tranquilo, todo va bien."]
          ]
        },
        {
          id: "u20l2", title: "Gosea dut", es: "Tengo hambre",
          fact: "*Logura* (sueño, ganas de dormir) es distinto de *ametsa* (el sueño que tienes mientras duermes).",
          words: [
            ["beldurra", "miedo|el miedo"],
            ["lotsa", "vergüenza|la vergüenza"],
            ["gosea", "hambre|el hambre"],
            ["egarria", "sed|la sed"],
            ["logura", "sueño|el sueño", "ganas de dormir"],
            ["ohera", "a la cama"]
          ],
          sentences: [
            ["Beldurra dut.", "Tengo miedo."],
            ["Gosea dut, jan dezagun!", "Tengo hambre, ¡comamos!|Tengo hambre, ¡vamos a comer!"],
            ["Egarria dut.|Egarria daukat.", "Tengo sed."],
            ["Logura dut, ohera noa.", "Tengo sueño, me voy a la cama.|Tengo sueño, voy a la cama."],
            ["Lotsa ematen dit.", "Me da vergüenza."]
          ]
        },
        {
          id: "u20l3", title: "Maite zaitut", es: "Te quiero",
          fact: "*Maitea* significa «querido/a», y también se usa para hablar con cariño: *Kaixo, maitea!*",
          words: [
            ["maite zaitut", "te quiero"],
            ["maite dut", "lo quiero|la quiero|me encanta"],
            ["lagun mina", "mejor amigo|mejor amiga|amigo íntimo|amiga íntima"],
            ["bihotza", "corazón|el corazón"],
            ["poza", "alegría|la alegría"],
            ["musu", "beso|un beso"]
          ],
          sentences: [
            ["Maite zaitut.", "Te quiero."],
            ["Euskara maite dut.", "Me encanta el euskera.|Amo el euskera."],
            ["Ane nire lagun mina da.", "Ane es mi mejor amiga.|Ane es mi amiga íntima."],
            ["Musu handi bat!", "¡Un beso grande!|¡Un gran beso!|¡Un besazo!"],
            ["Zer poza!", "¡Qué alegría!"]
          ]
        },
        {
          id: "u20l4", title: "Animo!", es: "¡Ánimo!",
          fact: "*Zorionak* sirve para felicitar de todo: cumpleaños, una boda, un aprobado… *Zorte on* es «buena suerte».",
          words: [
            ["animo", "ánimo"],
            ["ez kezkatu", "no te preocupes|no se preocupe"],
            ["zorte on", "buena suerte"],
            ["sentitzen dut", "lo siento"],
            ["laguntza", "ayuda|la ayuda"],
            ["ulertzen dut", "entiendo|lo entiendo|te entiendo"]
          ],
          sentences: [
            ["Animo, zu gai zara!", "¡Ánimo, tú puedes!|¡Ánimo, eres capaz!"],
            ["Ez kezkatu, ondo aterako da.", "No te preocupes, saldrá bien."],
            ["Benetan sentitzen dut.", "Lo siento de verdad.|Lo siento mucho."],
            ["Laguntza behar duzu?", "¿Necesitas ayuda?"],
            ["Zorte on azterketan!", "¡Buena suerte en el examen!"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 21
    {
      id: "u21", title: "Barkatu!", subtitle: "Disculpas, favores y quejas", color: "#475569", beta: true,
      tip: `**Disculparse:** *Barkatu* (perdón, perdona) · *nire errua da* (es culpa mía) · *Ez da ezer* (no es nada, no pasa nada).

**Pedir un favor:** *…dezakezu, mesedez?* (¿puedes…, por favor?): *leihoa ireki dezakezu?* (¿puedes abrir la ventana?).

**Quejarse:** *-egi* = demasiado: *hotz* → *hotzegi* (demasiado frío), *garesti* → *garestiegi*. *Ez dabil*: no funciona.

**Agradecer:** *Mila esker!* · respuesta: *Ez horregatik!* (¡de nada!).`,
      recap: {
        points: [
          ["Barkatu, nire errua da.", "Perdona, es culpa mía."],
          ["Leihoa ireki dezakezu, mesedez?", "¿Puedes…?: *…dezakezu?*"],
          ["Zopa hotzegi dago.", "*-egi*: demasiado. *Hotzegi*: demasiado frío."],
          ["Berogailua ez dabil.", "*Ez dabil*: no funciona."],
          ["Mila esker! — Ez horregatik!", "¡Mil gracias! — ¡De nada!"]
        ],
        words: ["u21l1:w1", "u21l1:w2", "u21l2:w1", "u21l2:w2", "u21l3:w1", "u21l3:w2", "u21l4:w1", "u21l4:w2"],
        phrases: ["u21l1:s1", "u21l2:s1", "u21l3:s1", "u21l4:s1", "u21l1:s2"]
      },
      lessons: [
        {
          id: "u21l1", title: "Barkatu", es: "Perdón",
          fact: "*Barkatu* sirve para pedir perdón y también para llamar la atención con educación: *Barkatu, non dago geltokia?*",
          words: [
            ["barkatu", "perdón|perdona|disculpa"],
            ["errua", "la culpa|culpa"],
            ["nire errua da", "es culpa mía|es mi culpa"],
            ["ez da ezer", "no es nada|no pasa nada"],
            ["berriro", "otra vez|de nuevo"],
            ["ez dut ulertzen", "no entiendo|no lo entiendo"]
          ],
          sentences: [
            ["Barkatu, nire errua da.", "Perdona, es culpa mía.|Perdón, es mi culpa.|Perdona, es mi culpa."],
            ["Ez da ezer, lasai.", "No es nada, tranquilo.|No es nada, tranquila.|No pasa nada, tranquilo.|No pasa nada, tranquila."],
            ["Barkatu berandu iristeagatik.", "Perdona por llegar tarde.|Perdón por llegar tarde."],
            ["Ez da berriro gertatuko.", "No volverá a pasar.|No volverá a ocurrir."],
            ["Barkatu, ez dut ulertzen.", "Perdona, no entiendo.|Perdón, no lo entiendo.|Perdona, no lo entiendo."]
          ]
        },
        {
          id: "u21l2", title: "Mesede bat", es: "Un favor",
          fact: "*Mesedez* (por favor) viene de *mesede* (favor): literalmente «por favor», igual que en castellano.",
          words: [
            ["mesede bat", "un favor"],
            ["lagundu", "ayudar"],
            ["dezakezu?", "¿puedes?", "…dezakezu, mesedez?"],
            ["ireki", "abrir"],
            ["itxi", "cerrar"],
            ["pozik", "encantado|encantada|con mucho gusto"]
          ],
          sentences: [
            ["Mesede bat egingo didazu?", "¿Me haces un favor?|¿Me harás un favor?"],
            ["Leihoa ireki dezakezu, mesedez?", "¿Puedes abrir la ventana, por favor?"],
            ["Atea itxi dezakezu?", "¿Puedes cerrar la puerta?"],
            ["Lagundu didazu, mila esker!", "Me has ayudado, ¡mil gracias!"],
            ["Noski, pozik!", "¡Claro, encantado!|¡Claro, encantada!|¡Claro, con mucho gusto!"]
          ]
        },
        {
          id: "u21l3", title: "Kexak", es: "Quejas",
          fact: "*-egi* (demasiado) se añade a casi cualquier adjetivo: *handiegi* (demasiado grande), *txikiegi* (demasiado pequeño), *beranduegi* (demasiado tarde).",
          words: [
            ["ez dabil", "no funciona"],
            ["hotzegi", "demasiado frío|demasiado fría"],
            ["garestiegi", "demasiado caro|demasiado cara"],
            ["zarata", "ruido|el ruido"],
            ["konpondu", "arreglar"],
            ["gehiegi", "demasiado|demasiados|demasiadas"]
          ],
          sentences: [
            ["Berogailua ez dabil.", "La calefacción no funciona."],
            ["Zopa hotzegi dago.", "La sopa está demasiado fría."],
            ["Zarata gehiegi dago.", "Hay demasiado ruido."],
            ["Noiz konponduko duzue?", "¿Cuándo lo arreglaréis?|¿Cuándo lo vais a arreglar?|¿Cuándo lo arreglarán?"],
            ["Hau garestiegia da.", "Esto es demasiado caro.|Esto es demasiado cara."]
          ]
        },
        {
          id: "u21l4", title: "Mila esker!", es: "¡Mil gracias!",
          fact: "*Jatorra* es una palabra muy querida: alguien majo, auténtico, buena gente. *Oso jatorra da!*",
          words: [
            ["mila esker", "mil gracias|muchas gracias"],
            ["ez horregatik", "de nada|no hay de qué"],
            ["jatorra", "majo|maja|amable"],
            ["eskertzen dut", "lo agradezco|te lo agradezco"],
            ["lagungarria", "útil|de gran ayuda"],
            ["benetan", "de verdad|realmente"]
          ],
          sentences: [
            ["Mila esker laguntzagatik.", "Mil gracias por la ayuda.|Muchas gracias por la ayuda.|Mil gracias por tu ayuda."],
            ["Ez horregatik!", "¡De nada!|¡No hay de qué!"],
            ["Oso jatorra zara.", "Eres muy majo.|Eres muy maja.|Eres muy amable."],
            ["Benetan eskertzen dut.", "Te lo agradezco de verdad.|Lo agradezco de verdad."],
            ["Zure laguntza oso lagungarria izan da.", "Tu ayuda ha sido muy útil."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 22
    {
      id: "u22", title: "Bidaiak", subtitle: "De viaje", color: "#1d4ed8", beta: true,
      tip: `**Adónde, desde dónde, hasta dónde:**
- *-ra* (a): *Donostiara*, *Bilbora*; tras consonante, *-era*: *Gasteizera*.
- *-tik* (desde, de): *Bilbotik*, *hemendik* (desde aquí); tras consonante, *-etik*: *Gasteizetik*.
- *-raino* (hasta): *Donostiaraino*.

**Cómo:** *-z*: *trenez* (en tren), *autoz* (en coche), *hegazkinez* (en avión), *oinez* (a pie).

**Lejos o cerca:** *urrun* · *gertu*.`,
      recap: {
        points: [
          ["Txartel bat Donostiara, mesedez.", "*-ra*: a (destino)."],
          ["Bilbotik Gasteizera ordubete da.", "*-tik*: desde. Tras consonante, *-era* y *-etik*."],
          ["Donostiaraino joango gara.", "*-raino*: hasta."],
          ["trenez · autoz · hegazkinez · oinez", "Medio de transporte: *-z*."],
          ["Bidaia on!", "¡Buen viaje!"]
        ],
        words: ["u22l1:w1", "u22l1:w2", "u22l2:w1", "u22l2:w2", "u22l3:w1", "u22l3:w2", "u22l4:w1", "u22l4:w2"],
        phrases: ["u22l1:s1", "u22l2:s1", "u22l3:s1", "u22l4:s1", "u22l1:s2"]
      },
      lessons: [
        {
          id: "u22l1", title: "Trenez", es: "En tren",
          fact: "El *Topo* de Euskotren une Donostia con Hendaia: un tren de cercanías que cruza la muga entre Gipuzkoa y Lapurdi.",
          words: [
            ["trena", "tren|el tren"],
            ["geltokia", "estación|la estación", "de tren o autobús"],
            ["txartela", "billete|el billete"],
            ["joan-etorria", "ida y vuelta"],
            ["nasa", "andén|el andén"],
            ["irteera", "salida|la salida"]
          ],
          sentences: [
            ["Txartel bat Donostiara, mesedez.", "Un billete a Donostia, por favor.|Un billete a San Sebastián, por favor."],
            ["Joan-etorria nahi dut.", "Quiero ida y vuelta.|Quiero un billete de ida y vuelta."],
            ["Zein nasatatik irteten da trena?", "¿De qué andén sale el tren?"],
            ["Trena hamarretan irteten da.", "El tren sale a las diez."],
            ["Geltokia hemendik gertu dago.", "La estación está cerca de aquí."]
          ]
        },
        {
          id: "u22l2", title: "Hegazkinez", es: "En avión",
          fact: "El aeropuerto de Bilbao está en Loiu, y su terminal blanca, con forma de pájaro, es obra de Santiago Calatrava.",
          words: [
            ["hegazkina", "avión|el avión"],
            ["aireportua", "aeropuerto|el aeropuerto"],
            ["maleta", "maleta|la maleta"],
            ["pasaportea", "pasaporte|el pasaporte"],
            ["hegaldia", "vuelo|el vuelo"],
            ["atzeratuta", "retrasado|con retraso"]
          ],
          sentences: [
            ["Hegaldia atzeratuta dago.", "El vuelo está retrasado.|El vuelo va con retraso."],
            ["Nire maleta non dago?", "¿Dónde está mi maleta?"],
            ["Pasaportea, mesedez.", "El pasaporte, por favor."],
            ["Aireportura autobusez joango naiz.", "Iré al aeropuerto en autobús.|Voy a ir al aeropuerto en autobús."],
            ["Hegazkina Bilbotik Parisera doa.", "El avión va de Bilbao a París."]
          ]
        },
        {
          id: "u22l3", title: "Nondik nora?", es: "¿De dónde a dónde?",
          fact: "*Nondik nora?* (¿de dónde a dónde?) también se usa para preguntar «¿y eso a qué viene?».",
          words: [
            ["hemendik", "desde aquí|de aquí"],
            ["hara", "allí|hacia allí", "a ese lugar"],
            ["arte", "hasta"],
            ["urrun", "lejos"],
            ["gertu", "cerca"],
            ["kilometro", "kilómetros|kilómetro"]
          ],
          sentences: [
            ["Bilbotik Gasteizera ordubete da.", "De Bilbao a Vitoria es una hora.|De Bilbao a Gasteiz es una hora.|De Bilbao a Vitoria hay una hora."],
            ["Hemendik urrun dago?", "¿Está lejos de aquí?"],
            ["Ez, oso gertu dago.", "No, está muy cerca."],
            ["Donostiaraino joango gara.", "Iremos hasta Donostia.|Iremos hasta San Sebastián.|Vamos a ir hasta Donostia."],
            ["Berrogei kilometro dira.", "Son cuarenta kilómetros."]
          ]
        },
        {
          id: "u22l4", title: "Bidaia on!", es: "¡Buen viaje!",
          fact: "Hay vascos por todo el mundo: en Boise (Idaho) se celebra cada cinco años el gran festival vasco *Jaialdi*.",
          words: [
            ["bidaia", "viaje|el viaje"],
            ["bidaiatu", "viajar"],
            ["atzerrira", "al extranjero"],
            ["motxila", "mochila|la mochila"],
            ["mapa", "mapa|el mapa"],
            ["bidaia on!", "¡buen viaje!"]
          ],
          sentences: [
            ["Udan atzerrira bidaiatuko dut.", "En verano viajaré al extranjero.|En verano voy a viajar al extranjero."],
            ["Motxila prest daukat.", "Tengo la mochila preparada.|Tengo la mochila lista."],
            ["Mapari begiratuko diot.", "Miraré el mapa.|Voy a mirar el mapa."],
            ["Nola joango zara?", "¿Cómo irás?|¿Cómo vas a ir?"],
            ["Bidaia on!", "¡Buen viaje!"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 23
    {
      id: "u23", title: "Ahaideak", subtitle: "La familia extensa", color: "#9a3412", beta: true,
      tip: `**De quién (genitivo):** *-en* (tras consonante) / *-ren* (tras vocal):
- *Mikel* → *Mikel**en** autoa* (el coche de Mikel)
- *ama* → *ama**ren** etxea* (la casa de la madre)
- *Norena da?* — ¿De quién es? → *Nirea da* (es mío/mía) · *zurea* (tuyo/tuya).

**Familia:** *aitona* y *amona* (abuelos), *osaba* e *izeba* (tíos), *lehengusua* (primo; prima: *lehengusina*), *biloba* (nieto/a).`,
      recap: {
        points: [
          ["aitona · amona · osaba · izeba", "Abuelo, abuela, tío, tía."],
          ["Auto hori Mikelena da.", "De quién: *-en* / *-ren*. *Mikelena*: el de Mikel."],
          ["Hau amaren etxea da.", "*ama* + *-ren*: *amaren* (de la madre)."],
          ["Norena da? — Nirea da.", "¿De quién es? — Es mío."],
          ["Bi anai-arreba ditut.", "*Anai-arrebak*: hermanos y hermanas."]
        ],
        words: ["u23l1:w1", "u23l1:w2", "u23l2:w1", "u23l2:w2", "u23l3:w1", "u23l3:w2", "u23l4:w1", "u23l4:w2"],
        phrases: ["u23l1:s1", "u23l2:s1", "u23l3:s1", "u23l4:s1", "u23l1:s2"]
      },
      lessons: [
        {
          id: "u23l1", title: "Aitona eta amona", es: "Abuelo y abuela",
          fact: "En euskera la hermana de una chica es *ahizpa*, pero la de un chico es *arreba*. ¡Depende de quién hable!",
          words: [
            ["aitona", "abuelo|el abuelo"],
            ["amona", "abuela|la abuela"],
            ["biloba", "nieto|nieta"],
            ["osaba", "tío|el tío"],
            ["izeba", "tía|la tía"],
            ["lehengusua", "primo|prima|el primo|la prima", "prima: lehengusina"]
          ],
          sentences: [
            ["Nire amonak laurogei urte ditu.", "Mi abuela tiene ochenta años."],
            ["Aitona herrian bizi da.", "El abuelo vive en el pueblo."],
            ["Osaba eta izeba Gasteizen bizi dira.", "El tío y la tía viven en Vitoria.|Mis tíos viven en Vitoria.|El tío y la tía viven en Gasteiz."],
            ["Lehengusuekin jolasten dut.|Lehengusuekin jolasten naiz.", "Juego con los primos.|Juego con las primas.|Juego con mis primos.|Juego con mis primas."],
            ["Amonak bost biloba ditu.", "La abuela tiene cinco nietos.|La abuela tiene cinco nietas."]
          ]
        },
        {
          id: "u23l2", title: "Norena da?", es: "¿De quién es?",
          fact: "Los apellidos vascos suelen hablar de la casa o el lugar: *Etxeberria* es «casa nueva» y *Goikoetxea*, «la casa de arriba».",
          words: [
            ["norena?", "¿de quién?"],
            ["nirea", "mío|mía|el mío|la mía"],
            ["zurea", "tuyo|tuya|el tuyo|la tuya"],
            ["Mikelena", "de Mikel|el de Mikel"],
            ["amaren", "de la madre|de mi madre"],
            ["gurea", "nuestro|nuestra", "solo: hau gurea da"]
          ],
          sentences: [
            ["Norena da liburu hau?", "¿De quién es este libro?"],
            ["Liburua nirea da.", "El libro es mío."],
            ["Auto hori Mikelena da.", "Ese coche es de Mikel."],
            ["Hau amaren etxea da.", "Esta es la casa de mi madre.|Esta es la casa de la madre."],
            ["Etxe hau gurea da.", "Esta casa es nuestra."]
          ]
        },
        {
          id: "u23l3", title: "Ezkontza", es: "La boda",
          fact: "En las bodas vascas es tradición el *aurresku*: un baile de honor que se ofrece a los novios.",
          words: [
            ["senarra", "marido|el marido"],
            ["emaztea", "esposa|la esposa|mujer"],
            ["bikotea", "pareja|la pareja"],
            ["ezkondu", "casarse"],
            ["ezkontza", "boda|la boda"],
            ["haurra", "niño|niña|bebé"]
          ],
          sentences: [
            ["Nire bikotea Mikel da.", "Mi pareja es Mikel."],
            ["Iaz ezkondu ginen.", "Nos casamos el año pasado."],
            ["Ezkontza ekainean izango da.", "La boda será en junio."],
            ["Haur bat izango dugu!", "¡Vamos a tener un bebé!|¡Tendremos un bebé!|¡Vamos a tener un niño!"],
            ["Nire senarra sukaldaria da.", "Mi marido es cocinero."]
          ]
        },
        {
          id: "u23l4", title: "Familia osoa", es: "Toda la familia",
          fact: "*Anai-arrebak* son los hermanos y hermanas juntos. Igual se dice *seme-alabak* (hijos e hijas) y *aita-amak* (padre y madre).",
          words: [
            ["familia osoa", "toda la familia|la familia entera"],
            ["gurasoak", "padres|los padres"],
            ["anai-arrebak", "hermanos|los hermanos", "chicos y chicas"],
            ["koinatua", "cuñado|el cuñado"],
            ["suhia", "yerno|el yerno"],
            ["erraina", "nuera|la nuera"]
          ],
          sentences: [
            ["Igandean familia osoa elkartuko da.", "El domingo se reunirá toda la familia.|El domingo se juntará toda la familia."],
            ["Nire gurasoak Iruñean bizi dira.", "Mis padres viven en Pamplona.|Mis padres viven en Iruñea."],
            ["Bi anai-arreba ditut.|Bi neba ditut.", "Tengo dos hermanos."],
            ["Nire koinatua oso jatorra da.", "Mi cuñado es muy majo."],
            ["Familia handia dugu.", "Tenemos una familia grande.|Tenemos una gran familia."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 24
    {
      id: "u24", title: "Medikuarenean", subtitle: "En el médico", color: "#dc2626", beta: true,
      tip: `**Dónde duele:** *…-ko mina dut*: *buruko mina* (de cabeza), *eztarriko mina* (de garganta), *bizkarreko mina* (de espalda).
Otra forma: *…-k min ematen dit* (me duele): *belaunak min ematen dit*.

**Pedir cita:** *Medikuarekin hitzordua nahi nuke.*

**Hay que…:** *…behar da*: *jan ondoren hartu behar da* (hay que tomarlo después de comer).

**Emergencias:** el número es el **112**.`,
      recap: {
        points: [
          ["Medikuarekin hitzordua nahi nuke.", "Pedir cita con el médico."],
          ["Eztarriko mina dut.", "*…-ko mina dut*: me duele…"],
          ["Belaunak min ematen dit.", "Otra forma: *…-k min ematen dit*."],
          ["Jan ondoren hartu behar da.", "*Behar da*: hay que."],
          ["Lagundu, mesedez! Deitu anbulantzia bati!", "¡Ayuda! ¡Llama a una ambulancia! (112)"]
        ],
        words: ["u24l1:w1", "u24l1:w2", "u24l2:w1", "u24l2:w2", "u24l3:w1", "u24l3:w2", "u24l4:w1", "u24l4:w2"],
        phrases: ["u24l1:s1", "u24l2:s1", "u24l3:s1", "u24l4:s1", "u24l1:s2"]
      },
      lessons: [
        {
          id: "u24l1", title: "Hitzordua", es: "La cita",
          fact: "El centro de salud es *osasun zentroa* (también *osasun etxea*, «casa de la salud») y el hospital, *ospitalea*.",
          words: [
            ["medikua|sendagilea", "médico|el médico|médica"],
            ["hitzordua", "cita|la cita"],
            ["osasun zentroa", "centro de salud|el centro de salud"],
            ["gaixorik", "enfermo|enferma"],
            ["sukarra", "fiebre|la fiebre"],
            ["eztula", "tos|la tos"]
          ],
          sentences: [
            ["Medikuarekin hitzordua nahi nuke.", "Querría una cita con el médico.|Querría una cita con la médica.|Quisiera una cita con el médico.|Quisiera una cita con la médica."],
            ["Gaixorik nago.", "Estoy enfermo.|Estoy enferma."],
            ["Sukarra eta eztula ditut.", "Tengo fiebre y tos."],
            ["Bihar hamarretan etor zaitezke.", "Puede venir mañana a las diez.|Puedes venir mañana a las diez."],
            ["Osasun zentroa itxita dago.", "El centro de salud está cerrado."]
          ]
        },
        {
          id: "u24l2", title: "Non duzu mina?", es: "¿Dónde te duele?",
          fact: "*Mina* es dolor; *min* también aparece en *lagun mina* (amigo íntimo): lo que llega muy adentro.",
          words: [
            ["eztarria", "garganta|la garganta"],
            ["sabela", "tripa|vientre|barriga|la tripa"],
            ["bizkarra", "espalda|la espalda"],
            ["belauna", "rodilla|la rodilla"],
            ["min ematen dit", "me duele|me hace daño"],
            ["zorabiatuta", "mareado|mareada"]
          ],
          sentences: [
            ["Non duzu mina?", "¿Dónde te duele?|¿Dónde le duele?"],
            ["Eztarriko mina dut.", "Me duele la garganta.|Tengo dolor de garganta."],
            ["Belaunak min ematen dit.", "Me duele la rodilla."],
            ["Bizkarreko mina dut.", "Me duele la espalda.|Tengo dolor de espalda."],
            ["Zorabiatuta nago.", "Estoy mareado.|Estoy mareada."]
          ]
        },
        {
          id: "u24l3", title: "Farmazian", es: "En la farmacia",
          fact: "*Botika* (medicina) se usa muchísimo en euskera. Y *botikina* es el botiquín de casa.",
          words: [
            ["farmazia", "farmacia|la farmacia"],
            ["botika", "medicina|medicamento|la medicina"],
            ["pilula", "pastilla|la pastilla"],
            ["errezeta", "receta|la receta"],
            ["egunean hiru aldiz", "tres veces al día"],
            ["jan ondoren", "después de comer"]
          ],
          sentences: [
            ["Buruko minerako zerbait duzu?", "¿Tiene algo para el dolor de cabeza?|¿Tienes algo para el dolor de cabeza?"],
            ["Hartu pilula bat egunean hiru aldiz.", "Tome una pastilla tres veces al día.|Toma una pastilla tres veces al día."],
            ["Jan ondoren hartu behar da.", "Hay que tomarla después de comer.|Hay que tomarlo después de comer."],
            ["Errezeta behar duzu.", "Necesitas receta.|Necesita receta."],
            ["Zaintzako farmazia non dago?", "¿Dónde está la farmacia de guardia?"]
          ]
        },
        {
          id: "u24l4", title: "Larrialdiak", es: "Urgencias",
          fact: "En Euskal Herria, como en toda Europa, el número de emergencias es el **112**: sirve para ambulancias, bomberos y policía.",
          words: [
            ["larrialdiak", "urgencias|emergencias"],
            ["anbulantzia", "ambulancia|la ambulancia"],
            ["ospitalea", "hospital|el hospital"],
            ["istripua", "accidente|el accidente"],
            ["lagundu!", "¡ayuda!|¡socorro!"],
            ["deitu", "llamar"]
          ],
          sentences: [
            ["Lagundu, mesedez!", "¡Ayuda, por favor!|¡Socorro, por favor!"],
            ["Deitu anbulantzia bati!", "¡Llama a una ambulancia!|¡Llamad a una ambulancia!|¡Llame a una ambulancia!"],
            ["Istripu bat egon da.", "Ha habido un accidente."],
            ["Ospitalera eraman behar dugu.", "Tenemos que llevarlo al hospital.|Hay que llevarlo al hospital.|Tenemos que llevarla al hospital."],
            ["Larrialdietako zenbakia 112 da.", "El número de emergencias es el 112."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 25
    {
      id: "u25", title: "Etxeko lanak", subtitle: "Las tareas de casa", color: "#0f766e", beta: true,
      tip: `**Tengo que…:** verbo + *behar dut*: *garbitu behar dut* (tengo que limpiar).
Si lo que hay que hacer es plural, *ditut*: *ontziak garbitu behar **ditut*** (tengo que fregar los platos).
*Behar da*: hay que. *Behar dugu*: tenemos que.

**Todos los días, cada semana:** *egunero* · *astero*.

**Ojo:** *garbi* (limpio) y *zikin* (sucio). Repetirlo intensifica: *garbi-garbi* (limpísimo).`,
      recap: {
        points: [
          ["Ontziak garbitu behar ditut.", "*Behar dut* / *ditut*: tengo que (con plural, *ditut*)."],
          ["Zaborra atera behar da.", "*Behar da*: hay que."],
          ["Etxea garbi-garbi dago.", "Repetir el adjetivo lo intensifica."],
          ["Gaur zure txanda da.", "Hoy es tu turno, hoy te toca."],
          ["egunero · astero", "Cada día · cada semana."]
        ],
        words: ["u25l1:w1", "u25l1:w2", "u25l2:w1", "u25l2:w2", "u25l3:w1", "u25l3:w2", "u25l4:w1", "u25l4:w2"],
        phrases: ["u25l1:s1", "u25l2:s1", "u25l3:s1", "u25l4:s1", "u25l1:s2"]
      },
      lessons: [
        {
          id: "u25l1", title: "Garbitu", es: "Limpiar",
          fact: "*Garbitu* vale para limpiar y para lavar: *etxea garbitu* (limpiar la casa), *arropa garbitu* (lavar la ropa).",
          words: [
            ["garbitu", "limpiar|lavar"],
            ["ontziak", "platos|los platos|la vajilla"],
            ["arropa", "ropa|la ropa"],
            ["garbigailua", "lavadora|la lavadora"],
            ["xukatu", "secar"],
            ["lisatu", "planchar"]
          ],
          sentences: [
            ["Ontziak garbitu behar ditut.", "Tengo que lavar los platos.|Tengo que fregar los platos."],
            ["Arropa garbigailuan dago.", "La ropa está en la lavadora."],
            ["Nork lisatuko du?", "¿Quién va a planchar?|¿Quién planchará?"],
            ["Zuk xukatu eta nik garbitu.", "Tú secas y yo lavo.|Tú secas y yo friego."],
            ["Gaur arropa garbitu behar dut.", "Hoy tengo que lavar la ropa."]
          ]
        },
        {
          id: "u25l2", title: "Sukaldean", es: "En la cocina",
          fact: "Las sociedades gastronómicas (*txokoak*) son clubes donde los socios cocinan y comen juntos. La más antigua de Donostia es de 1870.",
          words: [
            ["sukaldea", "cocina|la cocina"],
            ["sukaldatu", "cocinar"],
            ["janaria prestatu", "preparar la comida|hacer la comida"],
            ["hozkailua", "nevera|frigorífico|la nevera"],
            ["labea", "horno|el horno"],
            ["zartagina", "sartén|la sartén"]
          ],
          sentences: [
            ["Gaur nik sukaldatuko dut.", "Hoy cocinaré yo.|Hoy voy a cocinar yo."],
            ["Esnea hozkailuan dago.", "La leche está en la nevera.|La leche está en el frigorífico."],
            ["Oilaskoa labean dago.", "El pollo está en el horno."],
            ["Janaria prestatu behar dugu.", "Tenemos que preparar la comida.|Tenemos que hacer la comida."],
            ["Zartagina zikina dago.", "La sartén está sucia."]
          ]
        },
        {
          id: "u25l3", title: "Jaso zure gela!", es: "¡Recoge tu cuarto!",
          fact: "*Ohea egin* es «hacer la cama», igual que en castellano: *ohea* es la cama.",
          words: [
            ["jaso", "recoger"],
            ["zikina", "sucio|sucia"],
            ["garbia", "limpio|limpia"],
            ["zaborra", "basura|la basura"],
            ["atera", "sacar"],
            ["ohea egin", "hacer la cama"]
          ],
          sentences: [
            ["Jaso zure gela!", "¡Recoge tu habitación!|¡Recoge tu cuarto!"],
            ["Zaborra atera behar da.", "Hay que sacar la basura."],
            ["Ohea egin dut.", "He hecho la cama."],
            ["Etxea garbi-garbi dago.", "La casa está limpísima.|La casa está muy limpia."],
            ["Gela hau oso zikina dago.", "Esta habitación está muy sucia."]
          ]
        },
        {
          id: "u25l4", title: "Lanak banatu", es: "Repartir las tareas",
          fact: "En euskera no hay género gramatical: *nork* (¿quién?) sirve igual para un chico que para una chica.",
          words: [
            ["banatu", "repartir"],
            ["txanda", "turno|el turno"],
            ["astero", "cada semana|todas las semanas"],
            ["egunero", "cada día|todos los días"],
            ["erosketak egin", "hacer la compra"],
            ["etxeko lanak", "tareas de casa|las tareas domésticas"]
          ],
          sentences: [
            ["Etxeko lanak banatu behar ditugu.", "Tenemos que repartir las tareas de casa.|Tenemos que repartir las tareas domésticas."],
            ["Gaur zure txanda da.", "Hoy es tu turno.|Hoy te toca a ti."],
            ["Astero erosketak egiten ditut.", "Hago la compra cada semana.|Hago la compra todas las semanas."],
            ["Egunero ontziak garbitzen ditugu.", "Fregamos los platos todos los días.|Lavamos los platos cada día."],
            ["Lagunduko didazu?", "¿Me ayudas?|¿Me ayudarás?"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 26
    {
      id: "u26", title: "Urtaroak", subtitle: "Estaciones y tiempo", color: "#0284c7", beta: true,
      tip: `**Estaciones** y «en…»: *udaberria* → *udaberrian*, *uda* → *udan*, *udazkena* → *udazkenean*, *negua* → *neguan*.

**Tiempo:** *euria ari du* (está lloviendo) · *elurra ari du* (está nevando) · *haize handia dabil* (hace mucho viento) · *eguzkia egingo du* (hará sol).

**Comparar:** *A B baino …-ago*: *Gaur atzo **baino** hotz**ago** dago* (hoy hace más frío que ayer). *Gehiago* (más), *gutxiago* (menos).`,
      recap: {
        points: [
          ["udaberrian · udan · udazkenean · neguan", "Las estaciones con *-(e)an*: en primavera, verano, otoño, invierno."],
          ["Gaur euria ari du.", "*Ari du*: está (lloviendo, nevando…)."],
          ["Gaur atzo baino hotzago dago.", "Comparar: *…baino …-ago*."],
          ["Hartu aterkia!", "¡Coge el paraguas!"],
          ["Hogeita bost gradu daude.", "Hay veinticinco grados."]
        ],
        words: ["u26l1:w1", "u26l1:w2", "u26l2:w1", "u26l2:w2", "u26l3:w1", "u26l3:w2", "u26l4:w1", "u26l4:w2"],
        phrases: ["u26l1:s1", "u26l2:s1", "u26l3:s1", "u26l4:s1", "u26l1:s2"]
      },
      lessons: [
        {
          id: "u26l1", title: "Lau urtaroak", es: "Las cuatro estaciones",
          fact: "*Udazkena* (otoño) viene de *uda* (verano) + *azken* (último): «el final del verano».",
          words: [
            ["udaberria", "primavera|la primavera"],
            ["uda", "verano|el verano"],
            ["udazkena", "otoño|el otoño"],
            ["negua", "invierno|el invierno"],
            ["urtaroa", "estación|la estación del año", "del año"],
            ["gogokoena", "favorito|favorita|el favorito"]
          ],
          sentences: [
            ["Udaberrian loreak ateratzen dira.", "En primavera salen las flores."],
            ["Uda da nire urtaro gogokoena.", "El verano es mi estación favorita."],
            ["Udazkenean hostoak erortzen dira.", "En otoño caen las hojas."],
            ["Neguan elurra egiten du mendian.", "En invierno nieva en el monte."],
            ["Zein da zure urtaro gogokoena?", "¿Cuál es tu estación favorita?"]
          ]
        },
        {
          id: "u26l2", title: "Euria ari du", es: "Está lloviendo",
          fact: "La lluvia fina y constante tiene nombre vasco: *zirimiri* (en castellano, *sirimiri*).",
          words: [
            ["euria ari du", "está lloviendo|llueve"],
            ["elurra", "nieve|la nieve"],
            ["haizea", "viento|el viento"],
            ["lainoa", "niebla|la niebla"],
            ["ekaitza", "tormenta|la tormenta"],
            ["aterkia", "paraguas|el paraguas"]
          ],
          sentences: [
            ["Gaur euria ari du.", "Hoy está lloviendo.|Hoy llueve."],
            ["Hartu aterkia!", "¡Coge el paraguas!|¡Toma el paraguas!|¡Llévate el paraguas!"],
            ["Haize handia dabil.", "Hace mucho viento.|Sopla mucho viento."],
            ["Lainoa dago mendian.", "Hay niebla en el monte."],
            ["Ekaitza dator.", "Viene una tormenta.|Se acerca una tormenta."]
          ]
        },
        {
          id: "u26l3", title: "Hotzago", es: "Más frío",
          fact: "Llueve más en Bilbao que en Gasteiz: la costa recibe de media bastante más lluvia que la Llanada Alavesa.",
          words: [
            ["hotzago", "más frío|más fría"],
            ["beroago", "más calor|más caliente"],
            ["baino", "que", "al comparar"],
            ["gehiago", "más"],
            ["gutxiago", "menos"],
            ["berdin", "igual"]
          ],
          sentences: [
            ["Gaur atzo baino hotzago dago.|Gaur atzo baino hotzago egiten du.", "Hoy hace más frío que ayer."],
            ["Udan neguan baino gehiago bidaiatzen dut.", "En verano viajo más que en invierno."],
            ["Bilbon Gasteizen baino euri gehiago egiten du.", "En Bilbao llueve más que en Vitoria.|En Bilbao llueve más que en Gasteiz."],
            ["Gaur gutxiago ari du.", "Hoy llueve menos."],
            ["Bi hiriak berdin politak dira.", "Las dos ciudades son igual de bonitas."]
          ]
        },
        {
          id: "u26l4", title: "Graduak", es: "Los grados",
          fact: "En verano, el viento del sur (*hego haizea*) puede subir la temperatura de golpe en la costa vasca.",
          words: [
            ["gradu", "grados|grado"],
            ["tenperatura", "temperatura|la temperatura"],
            ["eguzkia", "sol|el sol"],
            ["hodeia", "nube|la nube"],
            ["oskarbi", "despejado"],
            ["iragarpena", "previsión|pronóstico|el pronóstico"]
          ],
          sentences: [
            ["Hogeita bost gradu daude.", "Hay veinticinco grados.|Estamos a veinticinco grados."],
            ["Bihar eguzkia egingo du.", "Mañana hará sol."],
            ["Zerua oskarbi dago.", "El cielo está despejado."],
            ["Eguraldiaren iragarpena ikusi duzu?", "¿Has visto el pronóstico del tiempo?|¿Has visto la previsión del tiempo?"],
            ["Hodei asko daude gaur.", "Hoy hay muchas nubes."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 27
    {
      id: "u27", title: "Lana", subtitle: "El trabajo", color: "#57534e", beta: true,
      tip: `**Preguntar por el trabajo:** *Zertan egiten duzu lan?* (¿en qué trabajas?) → *Irakaslea naiz* (soy profesor/a).

**Trabajar:** *lan egin*: *lan egiten dut* (trabajo), *ez dut lan egiten* (no trabajo). Dónde: *ospitalean egiten dut lan*.

**Cuándo:** *goizez* (por las mañanas), *arratsaldez* (por las tardes), *asteburuetan* (los fines de semana).

Las profesiones acaban en *-a* y valen para hombre y mujer: *erizaina* (enfermero/a), *ingeniaria* (ingeniero/a).`,
      recap: {
        points: [
          ["Zertan egiten duzu lan?", "¿En qué trabajas?"],
          ["Ospitalean egiten dut lan.", "*Lan egin*: trabajar. Dónde: *-(e)an*."],
          ["Goizez lan egiten dut.", "*Goizez*, *arratsaldez*: por las mañanas, por las tardes."],
          ["Hamarretan bilera dut.", "Tengo una reunión a las diez."],
          ["Hiru hizkuntza hitz egiten ditut.", "Hablo tres idiomas."]
        ],
        words: ["u27l1:w1", "u27l1:w2", "u27l2:w1", "u27l2:w2", "u27l3:w1", "u27l3:w2", "u27l4:w1", "u27l4:w2"],
        phrases: ["u27l1:s1", "u27l2:s1", "u27l3:s1", "u27l4:s1", "u27l1:s2"]
      },
      lessons: [
        {
          id: "u27l1", title: "Zertan egiten duzu lan?", es: "¿En qué trabajas?",
          fact: "Mondragon (Arrasate) es la cuna de uno de los grupos cooperativos más grandes del mundo, nacido en 1956. ¡Como Danok, cooperativo!",
          words: [
            ["lana", "trabajo|el trabajo"],
            ["lanbidea", "profesión|la profesión|oficio"],
            ["irakaslea", "profesor|profesora"],
            ["erizaina", "enfermero|enfermera"],
            ["dendaria", "dependiente|dependienta"],
            ["ingeniaria", "ingeniero|ingeniera"]
          ],
          sentences: [
            ["Zertan egiten duzu lan?", "¿En qué trabajas?|¿De qué trabajas?"],
            ["Irakaslea naiz.", "Soy profesor.|Soy profesora."],
            ["Ospitalean egiten dut lan.", "Trabajo en el hospital.|Trabajo en un hospital."],
            ["Nire ahizpa erizaina da.", "Mi hermana es enfermera."],
            ["Langabezian nago.", "Estoy en el paro.|Estoy desempleado.|Estoy desempleada."]
          ]
        },
        {
          id: "u27l2", title: "Bulegoan", es: "En la oficina",
          fact: "*Ordenagailua* (ordenador) viene de *ordenatu* (ordenar): la máquina que pone las cosas en orden.",
          words: [
            ["bulegoa", "oficina|la oficina"],
            ["bilera", "reunión|la reunión"],
            ["ordenagailua", "ordenador|el ordenador"],
            ["nagusia", "jefe|jefa"],
            ["lankidea", "compañero de trabajo|compañera de trabajo"],
            ["posta elektronikoa", "correo electrónico|el correo electrónico"]
          ],
          sentences: [
            ["Hamarretan bilera dut.", "Tengo una reunión a las diez."],
            ["Nire lankidea gaixorik dago.", "Mi compañero está enfermo.|Mi compañera está enferma."],
            ["Ordenagailua ez dabil.", "El ordenador no funciona."],
            ["Mezu elektroniko bat bidaliko dizut.", "Te enviaré un correo electrónico.|Te mandaré un correo."],
            ["Nagusia bileran dago.", "El jefe está en la reunión.|La jefa está en la reunión."]
          ]
        },
        {
          id: "u27l3", title: "Lanaldia", es: "La jornada",
          fact: "*Lanaldia* es «la jornada de trabajo»: *lan* (trabajo) + *aldi* (periodo, vez).",
          words: [
            ["lanaldia", "jornada|la jornada"],
            ["goizez", "por las mañanas"],
            ["arratsaldez", "por las tardes"],
            ["atsedena", "descanso|el descanso"],
            ["soldata", "sueldo|el sueldo|salario"],
            ["lanera", "al trabajo"]
          ],
          sentences: [
            ["Goizez lan egiten dut.", "Trabajo por las mañanas."],
            ["Zortzietan joaten naiz lanera.", "Voy al trabajo a las ocho.|A las ocho voy a trabajar."],
            ["Lanaldi osoa dut.", "Tengo jornada completa."],
            ["Ordu biak arte atsedena dugu.", "Tenemos descanso hasta las dos."],
            ["Asteburuetan ez dut lan egiten.", "Los fines de semana no trabajo."]
          ]
        },
        {
          id: "u27l4", title: "Lan elkarrizketa", es: "La entrevista de trabajo",
          fact: "En muchos trabajos públicos de Euskadi se pide un nivel de euskera acreditado (los llamados *perfiles lingüísticos*).",
          words: [
            ["elkarrizketa", "entrevista|la entrevista"],
            ["curriculuma", "currículum|el currículum"],
            ["esperientzia", "experiencia|la experiencia"],
            ["hizkuntzak", "idiomas|los idiomas"],
            ["ikasketak", "estudios|los estudios"],
            ["kontratua", "contrato|el contrato"]
          ],
          sentences: [
            ["Bihar lan elkarrizketa bat dut.", "Mañana tengo una entrevista de trabajo."],
            ["Zer esperientzia duzu?", "¿Qué experiencia tienes?|¿Qué experiencia tiene?"],
            ["Hiru hizkuntza hitz egiten ditut.", "Hablo tres idiomas."],
            ["Curriculuma bidali dut.", "He enviado el currículum.|He mandado el currículum."],
            ["Kontratua sinatuko dugu.", "Firmaremos el contrato.|Vamos a firmar el contrato."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 28
    {
      id: "u28", title: "Mezuak eta deiak", subtitle: "Teléfono y mensajes", color: "#7c3aed", beta: true,
      tip: `**A ti, a mí:** el verbo dice a quién:
- *dizut*: (yo) a ti → *Gero deituko dizut* (luego te llamo), *mezu bat bidaliko dizut* (te enviaré un mensaje).
- *didazu*: (tú) a mí → *Ez didazu erantzun!* (¡no me has contestado!).

**Al teléfono:** *Bai, esan?* (¿sí, dígame?) · *Nor da?* (¿quién es?) · *Itxaron momentu bat* (espera un momento).

**Redes:** *partekatu* (compartir), *jarraitu* (seguir), *iruzkina* (comentario).`,
      recap: {
        points: [
          ["Bai, esan?", "Al coger el teléfono: ¿sí, dígame?"],
          ["Gero deituko dizut.", "*Dizut*: yo a ti."],
          ["Ez didazu erantzun!", "*Didazu*: tú a mí."],
          ["Bideo hau partekatuko dut.", "*Partekatu*: compartir."],
          ["Mugikorra kargatu behar dut.", "Tengo que cargar el móvil."]
        ],
        words: ["u28l1:w1", "u28l1:w2", "u28l2:w1", "u28l2:w2", "u28l3:w1", "u28l3:w2", "u28l4:w1", "u28l4:w2"],
        phrases: ["u28l1:s1", "u28l2:s1", "u28l3:s1", "u28l4:s1", "u28l1:s2"]
      },
      lessons: [
        {
          id: "u28l1", title: "Telefonoz", es: "Por teléfono",
          fact: "Al coger el teléfono, muchos vascos dicen *Bai?* o *Bai, esan?*: «¿sí? ¿dime?».",
          words: [
            ["telefonoa", "teléfono|el teléfono"],
            ["deitu", "llamar"],
            ["bai, esan?", "¿sí, dígame?|¿diga?"],
            ["nor da?", "¿quién es?"],
            ["itxaron", "esperar"],
            ["zenbakia", "número|el número"]
          ],
          sentences: [
            ["Bai, esan?", "¿Sí, dígame?|¿Diga?|¿Dígame?"],
            ["Ane naiz. Mikel hor dago?", "Soy Ane. ¿Está Mikel?|Soy Ane. ¿Está ahí Mikel?"],
            ["Itxaron momentu bat, mesedez.", "Espera un momento, por favor.|Espere un momento, por favor."],
            ["Gero deituko dizut.", "Te llamaré luego.|Luego te llamo."],
            ["Zein da zure telefono zenbakia?", "¿Cuál es tu número de teléfono?"]
          ]
        },
        {
          id: "u28l2", title: "Mezuak", es: "Mensajes",
          fact: "*Mugikorra* (el móvil) viene de *mugitu* (moverse): el teléfono que se mueve contigo.",
          words: [
            ["mezua", "mensaje|el mensaje"],
            ["idatzi", "escribir"],
            ["bidali", "enviar|mandar"],
            ["erantzun", "responder|contestar"],
            ["ahots mezua", "mensaje de voz|audio"],
            ["argazkia", "foto|la foto"]
          ],
          sentences: [
            ["Mezu bat bidaliko dizut.", "Te enviaré un mensaje.|Te mando un mensaje.|Te mandaré un mensaje."],
            ["Ez didazu erantzun!", "¡No me has contestado!|¡No me has respondido!"],
            ["Argazkia bidali dizut.", "Te he enviado la foto.|Te he mandado la foto."],
            ["Ahots mezu bat utzi dut.", "He dejado un mensaje de voz."],
            ["Idatzi euskaraz!", "¡Escribe en euskera!"]
          ]
        },
        {
          id: "u28l3", title: "Sare sozialak", es: "Redes sociales",
          fact: "Danok también está en las redes: búscanos como *danok.euskaraz* y comparte lo que aprendes.",
          words: [
            ["sare sozialak", "redes sociales|las redes sociales"],
            ["jarraitu", "seguir"],
            ["partekatu", "compartir"],
            ["iruzkina", "comentario|el comentario"],
            ["bideoa", "vídeo|el vídeo"],
            ["atsegin dut", "me gusta", "en redes"]
          ],
          sentences: [
            ["Danok sare sozialetan jarraitzen duzu?", "¿Sigues a Danok en las redes sociales?"],
            ["Bideo hau partekatuko dut.", "Compartiré este vídeo.|Voy a compartir este vídeo."],
            ["Iruzkin polita idatzi duzu.", "Has escrito un comentario bonito."],
            ["Argazki hau asko gustatzen zait.", "Esta foto me gusta mucho."],
            ["Bideo hori ikusi duzu?", "¿Has visto ese vídeo?"]
          ]
        },
        {
          id: "u28l4", title: "Bideodeia", es: "La videollamada",
          fact: "*Bideodeia* = *bideo* + *deia* (llamada). Igual que *ahots mezua* = mensaje de voz.",
          words: [
            ["bideodeia", "videollamada|la videollamada"],
            ["entzuten didazu?", "¿me oyes?|¿me escuchas?"],
            ["konexioa", "conexión|la conexión"],
            ["bateria", "batería|la batería"],
            ["kargatu", "cargar"],
            ["mugikorra", "móvil|el móvil|el teléfono móvil"]
          ],
          sentences: [
            ["Entzuten didazu?", "¿Me oyes?|¿Me escuchas?"],
            ["Ez da ondo entzuten.", "No se oye bien."],
            ["Konexioa oso txarra da.", "La conexión es muy mala."],
            ["Bateriarik gabe nago.", "Me he quedado sin batería.|Estoy sin batería."],
            ["Mugikorra kargatu behar dut.", "Tengo que cargar el móvil."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 29
    {
      id: "u29", title: "Euskal Herria mapan", subtitle: "Euskal Herria en el mapa", color: "#15803d", beta: true,
      tip: `**Los siete territorios** (*Zazpiak Bat*, «las siete, una»):
- **Hegoaldea** (sur): Bizkaia, Gipuzkoa, Araba y Nafarroa.
- **Iparraldea** (norte): Lapurdi, Nafarroa Beherea y Zuberoa.

**De dónde:** *-ko* (+ *-a*): *Gipuzkoa**ko**a naiz* (soy de Gipuzkoa), *Arabako hiriburua* (la capital de Araba).

**Puntos cardinales:** *iparraldean* (norte), *hegoaldean* (sur), *ekialdean* (este), *mendebaldean* (oeste).

**Lo más:** *-rik …-ena*: *herrialde**rik** handi**ena*** (el territorio más grande).`,
      recap: {
        points: [
          ["Euskal Herriak zazpi herrialde ditu.", "*Zazpiak Bat*: siete territorios, una tierra."],
          ["Gasteiz Arabako hiriburua da.", "*-ko*: de (lugar). *Arabako*: de Araba."],
          ["Nafarroa herrialderik handiena da.", "Superlativo: *…-rik …-ena*."],
          ["iparraldean · hegoaldean · ekialdean · mendebaldean", "Norte, sur, este, oeste."],
          ["Eibar Bilbo eta Donostia artean dago.", "*Artean*: entre."]
        ],
        words: ["u29l1:w1", "u29l1:w2", "u29l2:w1", "u29l2:w2", "u29l3:w1", "u29l3:w2", "u29l4:w1", "u29l4:w2"],
        phrases: ["u29l1:s1", "u29l2:s1", "u29l3:s1", "u29l4:s1", "u29l1:s2"]
      },
      lessons: [
        {
          id: "u29l1", title: "Zazpi herrialdeak", es: "Los siete territorios",
          fact: "*Zazpiak Bat* («las siete, una») es el lema que une los siete territorios. Aparece en escudos y camisetas desde el siglo XIX.",
          words: [
            ["herrialdea", "territorio|el territorio|provincia"],
            ["Bizkaia", "Bizkaia|Vizcaya"],
            ["Gipuzkoa", "Gipuzkoa|Guipúzcoa"],
            ["Araba", "Araba|Álava"],
            ["Nafarroa", "Nafarroa|Navarra"],
            ["Iparraldea", "Iparralde|el País Vasco francés", "Lapurdi, Nafarroa Beherea, Zuberoa"]
          ],
          sentences: [
            ["Euskal Herriak zazpi herrialde ditu.", "Euskal Herria tiene siete territorios.|El País Vasco tiene siete territorios."],
            ["Lapurdi, Nafarroa Beherea eta Zuberoa Iparraldean daude.", "Lapurdi, Baja Navarra y Zuberoa están en Iparralde.|Labort, Baja Navarra y Sola están en Iparralde."],
            ["Nafarroa herrialderik handiena da.", "Navarra es el territorio más grande.|Nafarroa es el territorio más grande."],
            ["Zein herrialdetakoa zara?", "¿De qué territorio eres?"],
            ["Ni Gipuzkoakoa naiz.", "Yo soy de Gipuzkoa.|Soy de Guipúzcoa.|Soy de Gipuzkoa."]
          ]
        },
        {
          id: "u29l2", title: "Hiriburuak", es: "Las capitales",
          fact: "Vitoria-Gasteiz es la capital de la Comunidad Autónoma Vasca y fue Capital Verde Europea en 2012.",
          words: [
            ["hiriburua", "capital|la capital"],
            ["Gasteiz", "Vitoria|Vitoria-Gasteiz|Gasteiz"],
            ["Iruñea", "Pamplona|Iruñea"],
            ["Baiona", "Bayona"],
            ["Maule", "Mauleón"],
            ["Donibane Garazi", "San Juan de Pie de Puerto"]
          ],
          sentences: [
            ["Gasteiz Arabako hiriburua da.", "Vitoria es la capital de Álava.|Gasteiz es la capital de Araba.|Vitoria-Gasteiz es la capital de Álava."],
            ["Iruñea Nafarroako hiriburua da.", "Pamplona es la capital de Navarra.|Iruñea es la capital de Nafarroa."],
            ["Maule Zuberoako hiriburua da.", "Mauleón es la capital de Zuberoa.|Maule es la capital de Zuberoa.|Mauleón es la capital de Sola."],
            ["Bilbo hiririk handiena da.", "Bilbao es la ciudad más grande."],
            ["Donostia itsasoaren ondoan dago.", "Donostia está junto al mar.|San Sebastián está junto al mar."]
          ]
        },
        {
          id: "u29l3", title: "Ibaiak eta itsasoa", es: "Ríos y mar",
          fact: "El Bidasoa hace de frontera en su último tramo. En él está la Isla de los Faisanes, que cambia de país cada seis meses.",
          words: [
            ["ibaia", "río|el río"],
            ["itsasoa", "mar|el mar"],
            ["kostaldea", "costa|la costa"],
            ["iparraldean", "en el norte|al norte"],
            ["hegoaldean", "en el sur|al sur"],
            ["muga", "frontera|la frontera|límite"]
          ],
          sentences: [
            ["Nerbioi ibaia Bilbotik pasatzen da.", "El río Nervión pasa por Bilbao."],
            ["Bidasoa ibaia muga da.", "El río Bidasoa es frontera.|El río Bidasoa hace de frontera."],
            ["Bizkaiko golkoa iparraldean dago.", "El golfo de Bizkaia está al norte.|El golfo de Vizcaya está al norte."],
            ["Erribera Nafarroako hegoaldean dago.", "La Ribera está en el sur de Navarra."],
            ["Kostaldea oso polita da.", "La costa es muy bonita."]
          ]
        },
        {
          id: "u29l4", title: "Non dago?", es: "¿Dónde está?",
          fact: "Zuberoa, al este, es el territorio con menos habitantes, pero tiene sus propias danzas y su propio teatro popular: las *maskaradak* y las *pastoralak*.",
          words: [
            ["ekialdean", "en el este|al este"],
            ["mendebaldean", "en el oeste|al oeste"],
            ["ondoan", "al lado|junto a"],
            ["artean", "entre"],
            ["herria", "pueblo|el pueblo"],
            ["hiria", "ciudad|la ciudad"]
          ],
          sentences: [
            ["Hondarribia mugan dago.", "Hondarribia está en la frontera."],
            ["Eibar Bilbo eta Donostia artean dago.", "Eibar está entre Bilbao y Donostia.|Eibar está entre Bilbao y San Sebastián."],
            ["Zuberoa ekialdean dago.", "Zuberoa está en el este.|Sola está al este.|Zuberoa está al este."],
            ["Getxo Bilboren ondoan dago.", "Getxo está al lado de Bilbao.|Getxo está junto a Bilbao."],
            ["Herri txiki batean bizi naiz.", "Vivo en un pueblo pequeño."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 30
    {
      id: "u30", title: "Hotelean", subtitle: "En el hotel", color: "#a16207", beta: true,
      tip: `**Reservar:** *Logela bat nahi nuke bi gauetarako* (querría una habitación para dos noches).
*-tarako* / *-rako*: para (tiempo o fin): *bi gauetarako* (para dos noches), *oparitarako* (para regalo).

**Desde… hasta…:** *-tik …-ra*: *zazpietatik hamarretara* (de siete a diez).

**Pisos:** *lehenengo solairua* (primer piso), *bigarren*, *hirugarren*…

**A nombre de:** *…-ren izenean*: *Mikelen izenean*.`,
      recap: {
        points: [
          ["Logela bat nahi nuke bi gauetarako.", "*-rako*: para. *Bi gauetarako*: para dos noches."],
          ["Gosaria barne dago?", "¿Está incluido el desayuno?"],
          ["Zure logela hirugarren solairuan dago.", "Ordinales: *lehenengo, bigarren, hirugarren*."],
          ["Gosaria zazpietatik hamarretara da.", "*-tik …-ra*: de… a…"],
          ["Oso gustura egon gara.", "Hemos estado muy a gusto."]
        ],
        words: ["u30l1:w1", "u30l1:w2", "u30l2:w1", "u30l2:w2", "u30l3:w1", "u30l3:w2", "u30l4:w1", "u30l4:w2"],
        phrases: ["u30l1:s1", "u30l2:s1", "u30l3:s1", "u30l4:s1", "u30l1:s2"]
      },
      lessons: [
        {
          id: "u30l1", title: "Logela bat", es: "Una habitación",
          fact: "*Logela* = *lo* (dormir) + *gela* (cuarto): «el cuarto para dormir». Igual, *jangela* es el comedor.",
          words: [
            ["hotela", "hotel|el hotel"],
            ["logela", "habitación|la habitación"],
            ["gau bat", "una noche"],
            ["bikoitza", "doble"],
            ["bakarrekoa", "individual"],
            ["gosaria barne", "desayuno incluido|con desayuno incluido"]
          ],
          sentences: [
            ["Logela bat nahi nuke bi gauetarako.", "Querría una habitación para dos noches.|Quisiera una habitación para dos noches."],
            ["Logela bikoitza ala bakarrekoa?|Logela bikoitza edo bakarrekoa?", "¿Habitación doble o individual?"],
            ["Gosaria barne dago?|Gosaria sartuta dago?", "¿Está incluido el desayuno?|¿El desayuno está incluido?"],
            ["Zenbat da gau bat?", "¿Cuánto es una noche?|¿Cuánto cuesta una noche?"],
            ["Erreserba Mikel Etxeberriaren izenean dago.", "La reserva está a nombre de Mikel Etxeberria."]
          ]
        },
        {
          id: "u30l2", title: "Harreran", es: "En recepción",
          fact: "*Pasahitza* (contraseña) es *pasa* + *hitza* (palabra): la palabra que te deja pasar.",
          words: [
            ["harrera", "recepción|la recepción"],
            ["giltza", "llave|la llave"],
            ["solairua", "piso|planta|el piso"],
            ["igogailua", "ascensor|el ascensor"],
            ["wifia", "wifi|el wifi"],
            ["pasahitza", "contraseña|la contraseña"]
          ],
          sentences: [
            ["Hau da zure giltza.", "Esta es tu llave.|Esta es su llave.|Aquí tiene su llave."],
            ["Zure logela hirugarren solairuan dago.", "Tu habitación está en el tercer piso.|Su habitación está en la tercera planta.|Tu habitación está en la tercera planta."],
            ["Igogailua hor dago.", "El ascensor está ahí."],
            ["Zein da wifiaren pasahitza?", "¿Cuál es la contraseña del wifi?"],
            ["Gosaria zazpietatik hamarretara da.", "El desayuno es de siete a diez."]
          ]
        },
        {
          id: "u30l3", title: "Aterpetxean", es: "En el albergue",
          fact: "El Camino de Santiago del Norte recorre toda la costa vasca, de Irun a Muskiz, con albergues para peregrinos.",
          words: [
            ["aterpetxea", "albergue|el albergue"],
            ["kanpina", "camping|el camping"],
            ["denda", "tienda|la tienda", "también de campaña"],
            ["lo egin", "dormir"],
            ["ohea", "cama|la cama"],
            ["dutxa", "ducha|la ducha"]
          ],
          sentences: [
            ["Aterpetxean lo egingo dugu.", "Dormiremos en el albergue.|Vamos a dormir en el albergue."],
            ["Dutxa beroa dago?", "¿Hay ducha caliente?"],
            ["Kanpina hondartzaren ondoan dago.", "El camping está junto a la playa.|El camping está al lado de la playa."],
            ["Lau ohe libre daude.", "Hay cuatro camas libres."],
            ["Denda muntatuko dugu.", "Montaremos la tienda.|Vamos a montar la tienda."]
          ]
        },
        {
          id: "u30l4", title: "Agur, hotela!", es: "¡Adiós, hotel!",
          fact: "*Gustura* (a gusto) viene de *gustu* (gusto). *Gustura nago hemen*: «estoy a gusto aquí».",
          words: [
            ["utzi", "dejar"],
            ["eguerdian", "al mediodía"],
            ["taxia", "taxi|el taxi"],
            ["faktura", "factura|la factura"],
            ["gustura", "a gusto|muy a gusto"],
            ["berriro", "otra vez|de nuevo"]
          ],
          sentences: [
            ["Logela eguerdian utzi behar da.", "Hay que dejar la habitación al mediodía."],
            ["Taxi bat eskatuko didazu?", "¿Me pide un taxi?|¿Me pides un taxi?"],
            ["Faktura behar dut, mesedez.", "Necesito la factura, por favor."],
            ["Oso gustura egon gara.", "Hemos estado muy a gusto."],
            ["Berriro etorriko gara!", "¡Volveremos!|¡Volveremos a venir!"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 31
    {
      id: "u31", title: "Kostaldea eta mendia", subtitle: "Costa y monte", color: "#0369a1", beta: true,
      tip: `**Al mar, al monte:** *hondartzara* (a la playa), *mendira* (al monte), *gailurrera* (a la cima).

**Subir y bajar:** *igo* · *jaitsi*. Futuro: *igoko gara* (subiremos), *jaitsiko gara* (bajaremos).

**Prohibir:** *Ez* + verbo: *Ez bota zaborra!* (¡no tires basura!).

**Duración:** *-ko*: *hiru orduko ibilaldia* (una ruta de tres horas).`,
      recap: {
        points: [
          ["Gailurrera igoko gara.", "*Igo*: subir. *Gailurrera*: a la cima."],
          ["Hiru orduko ibilaldia da.", "*-ko* para la duración: de tres horas."],
          ["Ura eraman behar duzu.", "Tienes que llevar agua."],
          ["Ez bota zaborra mendian!", "Prohibir: *ez* + verbo."],
          ["Jarri eguzkitako krema!", "¡Ponte crema solar!"]
        ],
        words: ["u31l1:w1", "u31l1:w2", "u31l2:w1", "u31l2:w2", "u31l3:w1", "u31l3:w2", "u31l4:w1", "u31l4:w2"],
        phrases: ["u31l1:s1", "u31l2:s1", "u31l3:s1", "u31l4:s1", "u31l1:s2"]
      },
      lessons: [
        {
          id: "u31l1", title: "Hondartzan", es: "En la playa",
          fact: "La ola izquierda de Mundaka, en la ría de Urdaibai, es famosa entre surfistas de todo el mundo.",
          words: [
            ["hondartza", "playa|la playa"],
            ["hondarra", "arena|la arena"],
            ["olatuak", "olas|las olas"],
            ["igeri egin|igeri egitea", "nadar"],
            ["eguzkitako krema", "crema solar|la crema solar"],
            ["surfa", "surf|el surf"]
          ],
          sentences: [
            ["Igeri egingo dugu?", "¿Nadamos?|¿Vamos a nadar?"],
            ["Gaur olatu handiak daude.", "Hoy hay olas grandes."],
            ["Jarri eguzkitako krema!", "¡Ponte crema solar!|¡Pon crema solar!"],
            ["Zarautzen surfa egiten da.", "En Zarautz se hace surf.|En Zarautz se practica surf."],
            ["Hondarra oso beroa dago.", "La arena está muy caliente."]
          ]
        },
        {
          id: "u31l2", title: "Portuan", es: "En el puerto",
          fact: "Juan Sebastián Elkano, de Getaria, terminó en 1522 la primera vuelta al mundo.",
          words: [
            ["portua", "puerto|el puerto"],
            ["arrantzalea", "pescador|pescadora"],
            ["itsasontzia", "barco|el barco"],
            ["arraina", "pescado|pez|el pescado"],
            ["antxoa", "anchoa|la anchoa|boquerón"],
            ["itsasargia", "faro|el faro"]
          ],
          sentences: [
            ["Bermeoko portua oso ezaguna da.", "El puerto de Bermeo es muy conocido."],
            ["Arrantzaleak goizean goiz irteten dira.", "Los pescadores salen temprano por la mañana.|Las pescadoras salen temprano por la mañana."],
            ["Arrain freskoa erosiko dugu.", "Compraremos pescado fresco.|Vamos a comprar pescado fresco."],
            ["Antxoak udaberrian harrapatzen dira.", "Las anchoas se pescan en primavera."],
            ["Itsasargira igoko gara.", "Subiremos al faro.|Vamos a subir al faro."]
          ]
        },
        {
          id: "u31l3", title: "Mendi ibilaldia", es: "Ruta por el monte",
          fact: "En muchas cimas hay un buzón montañero (*postontzia*) donde se dejan tarjetas o se sella la cartilla. ¡Como las cimas de este camino!",
          words: [
            ["ibilaldia", "ruta|caminata|la ruta"],
            ["bidezidorra", "sendero|el sendero"],
            ["gailurra", "cima|cumbre|la cima"],
            ["igo", "subir"],
            ["jaitsi", "bajar"],
            ["poliki", "despacio|poco a poco"]
          ],
          sentences: [
            ["Gailurrera igoko gara.", "Subiremos a la cima.|Vamos a subir a la cumbre.|Vamos a subir a la cima."],
            ["Bidezidor hau Gorbeiara doa.", "Este sendero va al Gorbeia."],
            ["Hiru orduko ibilaldia da.", "Es una ruta de tres horas."],
            ["Ura eraman behar duzu.", "Tienes que llevar agua."],
            ["Jaitsi poliki, mesedez.", "Baja despacio, por favor.|Bajad despacio, por favor."]
          ]
        },
        {
          id: "u31l4", title: "Naturgunea", es: "Espacios naturales",
          fact: "En la cueva de Santimamiñe, en Urdaibai, hay pinturas de bisontes y caballos de hace unos 14.000 años.",
          words: [
            ["parke naturala", "parque natural|el parque natural"],
            ["basoa", "bosque|el bosque"],
            ["harana", "valle|el valle"],
            ["kobazuloa", "cueva|la cueva"],
            ["ikuspegia", "vista|las vistas|panorama"],
            ["bota", "tirar|echar"]
          ],
          sentences: [
            ["Urdaibai biosfera erreserba da.", "Urdaibai es reserva de la biosfera.|Urdaibai es una reserva de la biosfera."],
            ["Baso honetan pagoak daude.", "En este bosque hay hayas."],
            ["Hemendik ikuspegi ederra dago.", "Desde aquí hay unas vistas preciosas.|Desde aquí la vista es preciosa."],
            ["Kobazulo hau oso zaharra da.", "Esta cueva es muy antigua."],
            ["Ez bota zaborra mendian!", "¡No tires basura en el monte!"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 32
    {
      id: "u32", title: "Herriz herri", subtitle: "De pueblo en pueblo", color: "#7c2d12", beta: true,
      tip: `**Lo que hay en el pueblo:** *…-n … dago / daude*: *Plazan frontoi bat dago* (en la plaza hay un frontón), *Kale nagusian denda asko daude*.

**Días que se repiten:** *-etan*: *astelehen**etan*** (los lunes), *igande**etan*** (los domingos).

**Hecho de…:** *…-z egiten da*: *ardi esnez egiten da* (se hace con leche de oveja).

**De pueblo en pueblo:** *herriz herri* (y también *etxez etxe*, de casa en casa).`,
      recap: {
        points: [
          ["Herriko plazan frontoi bat dago.", "*Dago* / *daude*: hay (en un lugar)."],
          ["Astelehenetan azoka dago Gernikan.", "*-etan*: los lunes, los domingos…"],
          ["Idiazabal gazta ardi esnez egiten da.", "*-z egiten da*: se hace con…"],
          ["Herriz herri ibiliko gara.", "*Herriz herri*: de pueblo en pueblo."],
          ["Zenbat balio du?", "¿Cuánto vale?"]
        ],
        words: ["u32l1:w1", "u32l1:w2", "u32l2:w1", "u32l2:w2", "u32l3:w1", "u32l3:w2", "u32l4:w1", "u32l4:w2"],
        phrases: ["u32l1:s1", "u32l2:s1", "u32l3:s1", "u32l4:s1", "u32l1:s2"]
      },
      lessons: [
        {
          id: "u32l1", title: "Herriko plaza", es: "La plaza del pueblo",
          fact: "En casi todos los pueblos vascos la plaza reúne lo esencial: la iglesia, el ayuntamiento y el frontón, donde se juega a pelota.",
          words: [
            ["plaza", "plaza|la plaza"],
            ["eliza", "iglesia|la iglesia"],
            ["udaletxea", "ayuntamiento|el ayuntamiento"],
            ["frontoia", "frontón|el frontón"],
            ["kale nagusia", "calle mayor|la calle mayor"],
            ["zaharra", "viejo|antiguo|vieja|antigua"]
          ],
          sentences: [
            ["Herriko plazan frontoi bat dago.", "En la plaza del pueblo hay un frontón."],
            ["Eliza oso zaharra da.", "La iglesia es muy antigua.|La iglesia es muy vieja."],
            ["Udaletxea plazan dago.", "El ayuntamiento está en la plaza."],
            ["Kale nagusian denda asko daude.", "En la calle mayor hay muchas tiendas."],
            ["Herri hau oso polita da.", "Este pueblo es muy bonito."]
          ]
        },
        {
          id: "u32l2", title: "Azoka", es: "El mercado",
          fact: "Gernika celebra mercado todos los lunes, y el último lunes de octubre, una gran feria agrícola que llena el pueblo.",
          words: [
            ["azoka", "mercado|feria|el mercado"],
            ["baserritarra", "casero|casera|baserritarra", "quien vive en el caserío"],
            ["barazkiak", "verduras|las verduras"],
            ["sagarrak", "manzanas|las manzanas"],
            ["kiloa", "kilo|el kilo"],
            ["astelehenetan", "los lunes"]
          ],
          sentences: [
            ["Astelehenetan azoka dago Gernikan.", "Los lunes hay mercado en Gernika."],
            ["Baserritarrek barazkiak saltzen dituzte.", "Los caseros venden verduras.|Las caseras venden verduras.|Los baserritarras venden verduras."],
            ["Sagar kilo bat, mesedez.", "Un kilo de manzanas, por favor."],
            ["Barazki hauek oso freskoak dira.", "Estas verduras son muy frescas."],
            ["Zenbat balio du?", "¿Cuánto vale?|¿Cuánto cuesta?"]
          ]
        },
        {
          id: "u32l3", title: "Baserria", es: "El caserío",
          fact: "El queso Idiazabal se hace con leche cruda de oveja latxa, una raza autóctona.",
          words: [
            ["baserria", "caserío|el caserío"],
            ["behia", "vaca|la vaca"],
            ["ardia", "oveja|la oveja"],
            ["oiloa", "gallina|la gallina"],
            ["belardia|larrea", "prado|el prado|pradera"],
            ["artzaina", "pastor|pastora"]
          ],
          sentences: [
            ["Aitonaren baserria mendian dago.", "El caserío del abuelo está en el monte."],
            ["Artzainak ardiak zaintzen ditu.", "El pastor cuida las ovejas.|La pastora cuida las ovejas."],
            ["Behiak belardian daude.|Behiak larrean daude.", "Las vacas están en el prado."],
            ["Idiazabal gazta ardi esnez egiten da.", "El queso Idiazabal se hace con leche de oveja."],
            ["Oiloek arrautzak jartzen dituzte.", "Las gallinas ponen huevos."]
          ]
        },
        {
          id: "u32l4", title: "Bisitan", es: "De visita",
          fact: "El Árbol de Gernika (*Gernikako Arbola*) es un roble que simboliza las libertades vascas. El actual se plantó en 2015.",
          words: [
            ["herriz herri", "de pueblo en pueblo"],
            ["bisitatu", "visitar"],
            ["gida", "guía|el guía|la guía"],
            ["museoa", "museo|el museo"],
            ["Erdi Arokoa", "medieval"],
            ["harresia", "muralla|la muralla"]
          ],
          sentences: [
            ["Herriz herri ibiliko gara.", "Iremos de pueblo en pueblo."],
            ["Gernika bisitatu nahi dut.", "Quiero visitar Gernika."],
            ["Hondarribiak harresi zaharra du.", "Hondarribia tiene una muralla antigua."],
            ["Museoa astelehenetan itxita dago.", "El museo está cerrado los lunes."],
            ["Herri hau Erdi Arokoa da.", "Este pueblo es medieval."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 33
    {
      id: "u33", title: "Turismo bulegoan", subtitle: "En la oficina de turismo", color: "#4338ca", beta: true,
      tip: `**Pedir información:** *Non dago…?* · *…nahi nuke* · *Zein da ordutegia?* (¿cuál es el horario?).

**Cómo llegar:** *Nola iritsi naiteke …-ra?* (¿cómo puedo llegar a…?). Respuestas: *zuzen* (recto), *ezkerretara* (a la izquierda), *eskuinetara* (a la derecha), *bidegurutzean* (en el cruce).

**Abierto o cerrado:** *irekita* · *itxita*. ¡Ya los conoces de *Kaleko euskara*!

**Para quién:** *-rentzat*: *zure amarentzat* (para tu madre).`,
      recap: {
        points: [
          ["Nola iritsi naiteke Guggenheimera?", "¿Cómo puedo llegar a…?"],
          ["Zuzen jarraitu eta gero ezkerretara.", "Recto y luego a la izquierda."],
          ["Museoa irekita dago gaur?", "*Irekita* / *itxita*: abierto / cerrado."],
          ["Bisita ordubete irauten du.", "*Iraun*: durar."],
          ["Kamiseta hau zure amarentzat da.", "*-rentzat*: para (alguien)."]
        ],
        words: ["u33l1:w1", "u33l1:w2", "u33l2:w1", "u33l2:w2", "u33l3:w1", "u33l3:w2", "u33l4:w1", "u33l4:w2"],
        phrases: ["u33l1:s1", "u33l2:s1", "u33l3:s1", "u33l4:s1", "u33l1:s2"]
      },
      lessons: [
        {
          id: "u33l1", title: "Informazioa", es: "Información",
          fact: "En Euskadi, Navarra e Iparralde la información turística suele estar en euskera además de en castellano o francés. ¡Fíjate en los carteles!",
          words: [
            ["turismo bulegoa", "oficina de turismo|la oficina de turismo"],
            ["informazioa", "información|la información"],
            ["liburuxka", "folleto|el folleto"],
            ["doan", "gratis|gratuito"],
            ["irekita", "abierto|abierta"],
            ["itxita", "cerrado|cerrada"]
          ],
          sentences: [
            ["Non dago turismo bulegoa?", "¿Dónde está la oficina de turismo?"],
            ["Hiriko mapa bat nahi nuke.", "Querría un mapa de la ciudad.|Quisiera un plano de la ciudad.|Querría un plano de la ciudad."],
            ["Liburuxka hauek doakoak dira.", "Estos folletos son gratis.|Estos folletos son gratuitos."],
            ["Museoa irekita dago gaur?", "¿Está abierto el museo hoy?|¿El museo está abierto hoy?"],
            ["Igandeetan itxita dago.", "Los domingos está cerrado.|Los domingos está cerrada."]
          ]
        },
        {
          id: "u33l2", title: "Nola iritsi?", es: "¿Cómo llegar?",
          fact: "El Museo Guggenheim de Bilbao, de Frank Gehry, abrió en 1997 y cambió la imagen de la ciudad.",
          words: [
            ["zuzen", "recto|todo recto"],
            ["ezkerretara|ezkerrera", "a la izquierda"],
            ["eskuinetara|eskuinera", "a la derecha"],
            ["bigarren kalea", "la segunda calle"],
            ["bidegurutzea", "cruce|el cruce"],
            ["oinez", "a pie|andando"]
          ],
          sentences: [
            ["Nola iritsi naiteke Guggenheimera?", "¿Cómo puedo llegar al Guggenheim?"],
            ["Zuzen jarraitu eta gero ezkerretara.", "Sigue recto y luego a la izquierda.|Siga recto y luego a la izquierda."],
            ["Bigarren kalea eskuinetara.", "La segunda calle a la derecha."],
            ["Oinez hamar minutu dira.", "A pie son diez minutos.|Andando son diez minutos."],
            ["Bidegurutzean, ezkerretara.", "En el cruce, a la izquierda."]
          ]
        },
        {
          id: "u33l3", title: "Bisita gidatua", es: "La visita guiada",
          fact: "*Iraun* (durar) da *iraunkorra* (duradero) e *iraunkortasuna* (sostenibilidad).",
          words: [
            ["bisita gidatua", "visita guiada|la visita guiada"],
            ["txartelak", "entradas|las entradas|los billetes"],
            ["ordutegia", "horario|el horario"],
            ["hizkuntza", "idioma|el idioma|lengua"],
            ["hasi", "empezar"],
            ["iraun", "durar"]
          ],
          sentences: [
            ["Badago bisita gidaturik euskaraz?", "¿Hay visita guiada en euskera?"],
            ["Bisitak ordubete irauten du.", "La visita dura una hora."],
            ["Bisita hamaiketan hasten da.", "La visita empieza a las once."],
            ["Bi txartel, mesedez.", "Dos entradas, por favor."],
            ["Zein da ordutegia?", "¿Cuál es el horario?"]
          ]
        },
        {
          id: "u33l4", title: "Oroigarriak", es: "Recuerdos",
          fact: "Al campeón se le pone una boina: por eso campeón se dice *txapelduna*, «el que tiene la txapela».",
          words: [
            ["oroigarria", "recuerdo|souvenir|el recuerdo"],
            ["txapela", "boina|la boina|txapela"],
            ["oparia", "regalo|el regalo"],
            ["eskulana", "artesanía|la artesanía"],
            ["kamiseta", "camiseta|la camiseta"],
            ["poltsa", "bolsa|la bolsa"]
          ],
          sentences: [
            ["Txapela bat erosiko dut.", "Compraré una boina.|Voy a comprar una boina.|Compraré una txapela."],
            ["Oparitarako da.", "Es para regalo.|Es para regalar."],
            ["Poltsa bat nahi duzu?", "¿Quieres una bolsa?|¿Quiere una bolsa?"],
            ["Eskulan hau oso polita da.", "Esta artesanía es muy bonita."],
            ["Kamiseta hau zure amarentzat da.", "Esta camiseta es para tu madre."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 34
    {
      id: "u34", title: "Jaiak eta ohiturak", subtitle: "Fiestas y costumbres", color: "#e11d48", beta: true,
      tip: `**Fechas:** *uztailaren zazpian* (el 7 de julio), *abuztuaren hamabostean* (el 15 de agosto): mes + *-ren* + día + *-(e)an*.

**Desear:** *Jai zoriontsuak!* (¡felices fiestas!) · *Eguberri on!* (¡feliz Navidad!) · *Urte berri on!* (¡feliz año nuevo!).

**Costumbres:** *ohitura da …-tzea*: *ohitura da kantatzea* (es costumbre cantar).

**Se celebra:** *ospatzen da*: *Sanferminak uztailean ospatzen dira*.`,
      recap: {
        points: [
          ["Sanferminak uztailaren seian hasten dira.", "Fechas: mes + *-ren* + día + *-(e)an*."],
          ["Jai zoriontsuak!", "¡Felices fiestas!"],
          ["Olentzerok opariak ekartzen ditu.", "Olentzero trae los regalos en Navidad."],
          ["Eguberri on eta urte berri on!", "¡Feliz Navidad y feliz año nuevo!"],
          ["Inauterietan mozorrotzen gara.", "En carnaval nos disfrazamos."]
        ],
        words: ["u34l1:w1", "u34l1:w2", "u34l2:w1", "u34l2:w2", "u34l3:w1", "u34l3:w2", "u34l4:w1", "u34l4:w2"],
        phrases: ["u34l1:s1", "u34l2:s1", "u34l3:s1", "u34l4:s1", "u34l1:s2"]
      },
      lessons: [
        {
          id: "u34l1", title: "Herriko jaiak", es: "Las fiestas del pueblo",
          fact: "Cada pueblo tiene sus fiestas patronales. En Bilbao, la *Aste Nagusia* (Semana Grande) de agosto tiene como símbolo a *Marijaia*, una muñeca gigante con los brazos en alto.",
          words: [
            ["jaiak", "fiestas|las fiestas"],
            ["txupinazoa", "chupinazo|el chupinazo"],
            ["Aste Nagusia", "Semana Grande|la Semana Grande"],
            ["txosna", "txosna|caseta|la txosna", "barra de fiestas"],
            ["ospatu", "celebrar"],
            ["kalejira", "pasacalles|el pasacalles"]
          ],
          sentences: [
            ["Sanferminak uztailaren seian hasten dira.", "Los Sanfermines empiezan el seis de julio."],
            ["Jaiak txupinazoarekin hasten dira.", "Las fiestas empiezan con el chupinazo."],
            ["Txosnetan afalduko dugu.", "Cenaremos en las txosnas.|Vamos a cenar en las txosnas."],
            ["Kalejira plazan amaitzen da.", "El pasacalles termina en la plaza."],
            ["Jai zoriontsuak!", "¡Felices fiestas!"]
          ]
        },
        {
          id: "u34l2", title: "Danborrada", es: "La tamborrada",
          fact: "El 20 de enero, día de San Sebastián, Donostia toca el tambor durante 24 horas seguidas: empieza a medianoche en la plaza de la Constitución.",
          words: [
            ["danborra", "tambor|el tambor"],
            ["danborrada", "tamborrada|la tamborrada"],
            ["gauerdian", "a medianoche"],
            ["konpainia", "compañía|la compañía", "grupo de la tamborrada"],
            ["sukaldaria", "cocinero|cocinera"],
            ["jo", "tocar|golpear"]
          ],
          sentences: [
            ["Danborrada urtarrilaren hogeian da.", "La tamborrada es el veinte de enero."],
            ["Gauerdian hasten da.", "Empieza a medianoche."],
            ["Hogeita lau orduz danborra jotzen da.", "Se toca el tambor durante veinticuatro horas."],
            ["Haurrek ere danborra jotzen dute.", "Los niños también tocan el tambor.|Las niñas también tocan el tambor."],
            ["Sukaldariz jantzita nago.", "Estoy vestido de cocinero.|Estoy vestida de cocinera.|Voy vestido de cocinero."]
          ]
        },
        {
          id: "u34l3", title: "Olentzero", es: "Olentzero",
          fact: "*Olentzero* es un carbonero que baja del monte en Nochebuena con regalos. En muchos sitios le acompaña *Mari Domingi*.",
          words: [
            ["Gabonak", "Navidad|la Navidad|las Navidades"],
            ["Gabon gaua", "Nochebuena|la Nochebuena"],
            ["ikazkina", "carbonero|el carbonero"],
            ["opariak", "regalos|los regalos"],
            ["Eguberri on", "Feliz Navidad"],
            ["Urte berri on", "Feliz año nuevo|Feliz año"]
          ],
          sentences: [
            ["Olentzerok opariak ekartzen ditu.", "Olentzero trae los regalos.|Olentzero trae regalos."],
            ["Olentzero ikazkina da.", "Olentzero es carbonero.|Olentzero es un carbonero."],
            ["Gabon gauean menditik jaisten da.", "En Nochebuena baja del monte."],
            ["Haurrek Olentzeroren kantak abesten dituzte.", "Los niños cantan canciones de Olentzero.|Las niñas cantan canciones de Olentzero.|Los niños cantan las canciones de Olentzero."],
            ["Eguberri on eta urte berri on!", "¡Feliz Navidad y feliz año nuevo!|¡Feliz Navidad y próspero año nuevo!"]
          ]
        },
        {
          id: "u34l4", title: "Inauteriak", es: "Carnaval",
          fact: "En Ituren y Zubieta (Navarra), los *joaldunak* desfilan en carnaval con pieles de oveja y grandes cencerros a la espalda para despertar a la tierra.",
          words: [
            ["inauteriak", "carnaval|los carnavales"],
            ["mozorroa", "disfraz|el disfraz"],
            ["mozorrotu", "disfrazarse"],
            ["joaldunak", "joaldunak", "llevan cencerros en carnaval"],
            ["ohitura", "costumbre|la costumbre|tradición"],
            ["Santa Ageda", "Santa Águeda|la víspera de Santa Águeda"]
          ],
          sentences: [
            ["Inauterietan mozorrotzen gara.", "En carnaval nos disfrazamos.|En carnavales nos disfrazamos."],
            ["Zer mozorro jantziko duzu?", "¿Qué disfraz te vas a poner?|¿De qué te vas a disfrazar?"],
            ["Joaldunek joareak daramatzate.", "Los joaldunak llevan cencerros."],
            ["Santa Ageda bezperan kantatzen da.", "Se canta la víspera de Santa Águeda."],
            ["Oso ohitura zaharra da.", "Es una costumbre muy antigua.|Es una tradición muy antigua."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 35
    {
      id: "u35", title: "Gastronomia", subtitle: "Gastronomía", color: "#c2410c", beta: true,
      tip: `**Cómo se hace:** *-(e)an* para el modo: *pil-pilean*, *labean* (al horno), *plantxan* (a la plancha).

**De qué es:** *…-zko*: *bakailao**zko** tortilla* (tortilla de bacalao), *txokolate**zko** tarta*.

**Instrucciones de receta** con el infinitivo: *Tipula txikitu* (picar la cebolla), *gatza bota* (echar sal), *egosi* (cocer).

**¡Txotx!** En la sidrería, grito para ir a la *kupela* a llenar el vaso.`,
      recap: {
        points: [
          ["Txotx!", "En la sidrería: ¡vamos a la kupela!"],
          ["Bakailaoa pil-pilean egiten da.", "Modo de cocinar: *-(e)an*."],
          ["Bakailaozko tortilla", "*-zko*: de (material, ingrediente)."],
          ["Tipula txikitu eta olioa bota.", "Recetas con infinitivo: picar, echar…"],
          ["Oso goxoa dago!", "¡Está muy rico!"]
        ],
        words: ["u35l1:w1", "u35l1:w2", "u35l2:w1", "u35l2:w2", "u35l3:w1", "u35l3:w2", "u35l4:w1", "u35l4:w2"],
        phrases: ["u35l1:s1", "u35l2:s1", "u35l3:s1", "u35l4:s1", "u35l1:s2"]
      },
      lessons: [
        {
          id: "u35l1", title: "Sagardotegian", es: "En la sidrería",
          fact: "La temporada de *txotx* va de enero a abril. Al grito de *Txotx!* todos se levantan a llenar el vaso directamente de la *kupela* (barrica).",
          words: [
            ["sagardoa", "sidra|la sidra"],
            ["sagardotegia", "sidrería|la sidrería"],
            ["kupela", "barrica|kupela|la barrica"],
            ["txuleta", "chuletón|chuleta|el chuletón"],
            ["intxaurrak", "nueces|las nueces"],
            ["edalontzia", "vaso|el vaso"]
          ],
          sentences: [
            ["Txotx!", "¡Txotx!"],
            ["Sagardotegira joango gara larunbatean.", "Iremos a la sidrería el sábado.|El sábado vamos a ir a la sidrería."],
            ["Bakailaozko tortilla eta txuleta jango ditugu.", "Comeremos tortilla de bacalao y chuletón."],
            ["Gazta intxaurrekin postrerako.", "Queso con nueces de postre.|De postre, queso con nueces."],
            ["Ekarri edalontzia!", "¡Trae el vaso!"]
          ]
        },
        {
          id: "u35l2", title: "Euskal sukaldaritza", es: "La cocina vasca",
          fact: "El *marmitako* era la comida de los arrantzales en el barco: patata, pimiento y bonito, cocinados en una olla (*marmita*).",
          words: [
            ["marmitakoa", "marmitako|el marmitako"],
            ["bakailaoa", "bacalao|el bacalao"],
            ["txipiroiak", "chipirones|los chipirones"],
            ["babarrunak", "alubias|las alubias|judías"],
            ["piperrak", "pimientos|los pimientos"],
            ["pil-pilean", "al pil-pil"]
          ],
          sentences: [
            ["Bakailaoa pil-pilean egiten da.", "El bacalao se hace al pil-pil."],
            ["Txipiroiak bere tintan.", "Chipirones en su tinta."],
            ["Tolosako babarrunak oso famatuak dira.", "Las alubias de Tolosa son muy famosas."],
            ["Gaur marmitakoa egingo dut.", "Hoy haré marmitako.|Hoy voy a hacer marmitako."],
            ["Gernikako piperrak frijituta.", "Pimientos de Gernika fritos."]
          ]
        },
        {
          id: "u35l3", title: "Gozoak", es: "Los dulces",
          fact: "El *pastel vasco* (*etxeko bixkotxa*, *gâteau basque*) es típico de Iparralde: se rellena de crema o de mermelada de cereza negra de Itxassou.",
          words: [
            ["gozoak|goxokiak", "dulces|los dulces"],
            ["bizkotxoa|bixkotxa", "bizcocho|el bizcocho"],
            ["krema", "crema|la crema"],
            ["gereziak", "cerezas|las cerezas"],
            ["txokolatea", "chocolate|el chocolate"],
            ["goxoa", "rico|rica|dulce"]
          ],
          sentences: [
            ["Euskal pastela kremaz beteta dago.", "El pastel vasco está relleno de crema."],
            ["Itsasuko gereziak oso ezagunak dira.", "Las cerezas de Itxassou son muy conocidas.|Las cerezas de Itsasu son muy conocidas."],
            ["Txokolate beroa nahi dut.", "Quiero chocolate caliente.|Quiero un chocolate caliente."],
            ["Gozo hau Gasteizkoa da.", "Este dulce es de Vitoria.|Este dulce es de Gasteiz."],
            ["Oso goxoa dago!", "¡Está muy rico!|¡Está buenísimo!"]
          ]
        },
        {
          id: "u35l4", title: "Errezeta", es: "La receta",
          fact: "La alta cocina vasca es famosa en el mundo: desde los años setenta, la *Nueva Cocina Vasca* renovó los platos de siempre.",
          words: [
            ["errezeta", "receta|la receta"],
            ["tipula", "cebolla|la cebolla"],
            ["baratxuria", "ajo|el ajo"],
            ["olioa", "aceite|el aceite"],
            ["gatza", "sal|la sal"],
            ["egosi", "cocer|hervir"]
          ],
          sentences: [
            ["Tipula eta baratxuria txikitu.", "Picar la cebolla y el ajo.|Pica la cebolla y el ajo."],
            ["Olioa zartaginean bota.", "Echar el aceite en la sartén.|Echa el aceite en la sartén."],
            ["Patatak hogei minutuz egosi.", "Cocer las patatas veinte minutos.|Cuece las patatas veinte minutos."],
            ["Gatz pixka bat bota.", "Echar un poco de sal.|Echa un poco de sal."],
            ["Errezeta hau amonarena da.", "Esta receta es de la abuela.|Esta receta es de mi abuela."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 36
    {
      id: "u36", title: "Herri kirolak eta pilota", subtitle: "Deporte rural y pelota", color: "#166534", beta: true,
      tip: `**Ganar y perder:** *irabazi* · *galdu* · *berdindu* (empatar). *Nork irabazi du?* (¿quién ha ganado?).

**Quien lo hace:** *-lari* / *-ari*: *pilota* → *pilotari*, *arraun* (remo) → *arraunlari*, *aizkora* (hacha) → *aizkolari*.

**Animar:** *Aupa!* · *Hori da!* (¡eso es!) · *Gora …!* (¡viva…!).

**Con qué:** *-z*: *eskuz* (a mano), *palaz* (con pala).`,
      recap: {
        points: [
          ["Pilotariak eskuz jokatzen du.", "*-lari / -ari*: quien practica. *Eskuz*: a mano."],
          ["Nork irabazi du?", "*Irabazi*, *galdu*, *berdindu*: ganar, perder, empatar."],
          ["Aizkolariak enborrak mozten ditu.", "*Aizkolari*: cortador de troncos."],
          ["Kontxako bandera irailean jokatzen da.", "Regatas de traineras en septiembre."],
          ["Aupa, Athletic!", "Para animar: *Aupa!* · *Hori da!*"]
        ],
        words: ["u36l1:w1", "u36l1:w2", "u36l2:w1", "u36l2:w2", "u36l3:w1", "u36l3:w2", "u36l4:w1", "u36l4:w2"],
        phrases: ["u36l1:s1", "u36l2:s1", "u36l3:s1", "u36l4:s1", "u36l1:s2"]
      },
      lessons: [
        {
          id: "u36l1", title: "Pilota", es: "La pelota",
          fact: "La *zesta-punta* (cesta punta) se exportó a América como *jai alai*, «fiesta alegre», nombre de muchos frontones de Florida y México.",
          words: [
            ["pilota", "pelota|la pelota"],
            ["pilotaria", "pelotari|el pelotari"],
            ["eskuz", "a mano"],
            ["partida", "partido|la partida|el partido"],
            ["irabazi", "ganar"],
            ["galdu", "perder"]
          ],
          sentences: [
            ["Pilotariak eskuz jokatzen du.", "El pelotari juega a mano."],
            ["Partida frontoian da gaur.", "El partido es hoy en el frontón.|Hoy hay partido en el frontón."],
            ["Nork irabazi du?", "¿Quién ha ganado?"],
            ["Gorriak irabazi du, urdinak galdu du.", "Ha ganado el rojo, ha perdido el azul."],
            ["Hogeita bi tantora jokatzen da.", "Se juega a veintidós tantos."]
          ]
        },
        {
          id: "u36l2", title: "Herri kirolak", es: "Deporte rural",
          fact: "Los *herri kirolak* nacieron del trabajo en el caserío: cortar troncos, levantar piedras, segar hierba… y apostar sobre quién lo hacía mejor.",
          words: [
            ["aizkolaria", "aizkolari|cortador de troncos"],
            ["harri-jasotzailea", "levantador de piedras|levantadora de piedras|harrijasotzaile"],
            ["sokatira", "soga-tira|tira de cuerda|sokatira"],
            ["enborra", "tronco|el tronco"],
            ["harria", "piedra|la piedra"],
            ["indartsua", "fuerte"]
          ],
          sentences: [
            ["Aizkolariak enborrak mozten ditu.", "El aizkolari corta troncos.|El aizkolari corta los troncos."],
            ["Harri hau oso astuna da.", "Esta piedra es muy pesada."],
            ["Sokatiran zortzi lagun daude talde bakoitzean.", "En la soga-tira hay ocho personas en cada equipo."],
            ["Oso indartsua da!", "¡Es muy fuerte!"],
            ["Aupa, hori da!", "¡Aúpa, eso es!|¡Vamos, eso es!"]
          ]
        },
        {
          id: "u36l3", title: "Estropadak", es: "Las regatas",
          fact: "La Bandera de La Concha (*Kontxako bandera*) se disputa en Donostia desde 1879, los dos primeros domingos de septiembre.",
          words: [
            ["estropada", "regata|la regata"],
            ["trainerua", "trainera|la trainera"],
            ["arraunlaria", "remero|remera"],
            ["arrauna", "remo|el remo"],
            ["bandera", "bandera|la bandera"],
            ["azkarra", "rápido|rápida"]
          ],
          sentences: [
            ["Kontxako bandera irailean jokatzen da.", "La Bandera de La Concha se disputa en septiembre."],
            ["Traineruak hamahiru arraunlari ditu.", "La trainera tiene trece remeros.|La trainera tiene trece remeras."],
            ["Gure herriko trainerua azkarrena da.", "La trainera de nuestro pueblo es la más rápida."],
            ["Arraunlariak oso nekatuta daude.", "Los remeros están muy cansados.|Las remeras están muy cansadas."],
            ["Bandera irabazi dugu!", "¡Hemos ganado la bandera!"]
          ]
        },
        {
          id: "u36l4", title: "Futbola", es: "El fútbol",
          fact: "El Athletic de Bilbao solo juega con futbolistas formados en Euskal Herria. Su estadio, San Mamés, es *La Catedral*.",
          words: [
            ["futbola", "fútbol|el fútbol"],
            ["taldea", "equipo|el equipo"],
            ["gola", "gol|el gol"],
            ["zalea", "aficionado|aficionada|hincha"],
            ["berdindu", "empatar"],
            ["zelaia", "campo|el campo|estadio"]
          ],
          sentences: [
            ["Zein taldetakoa zara?", "¿De qué equipo eres?"],
            ["Realaren zalea naiz.", "Soy de la Real.|Soy aficionado de la Real.|Soy aficionada de la Real."],
            ["Gola!", "¡Gol!"],
            ["Osasunak eta Athleticek berdindu dute.", "Osasuna y el Athletic han empatado."],
            ["Aupa, Athletic!", "¡Aúpa, Athletic!|¡Vamos, Athletic!"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 37
    {
      id: "u37", title: "Mitologia", subtitle: "Mitología vasca", color: "#6d28d9", beta: true,
      tip: `**Contar un cuento:** *Behin batean…* o *Bazen behin…* (érase una vez). El final clásico: *Hala bazan ala ez bazan, sar dadila kalabazan.*

**Pasado (él/ella):** *zen* (era, fue), *zuen* (tenía), *zegoen* (estaba), *bizi zen* (vivía): *Mari Anbotoko kobazuloan bizi zen*.

**Dicen que:** *…omen*: *Mari Anboton bizi omen da* (dicen que Mari vive en Anboto).`,
      recap: {
        points: [
          ["Behin batean…", "Érase una vez…"],
          ["Mari Anbotoko kobazuloan bizi zen.", "*Bizi zen*: vivía."],
          ["Lamiek urrezko orrazia zuten.", "*Zuten*: tenían. *Urrezko*: de oro."],
          ["Mari ekaitzekin etortzen omen da.", "*Omen*: dicen que, al parecer."],
          ["Eguzki-lorea atean jartzen da.", "La flor del sol protege la casa."]
        ],
        words: ["u37l1:w1", "u37l1:w2", "u37l2:w1", "u37l2:w2", "u37l3:w1", "u37l3:w2", "u37l4:w1", "u37l4:w2"],
        phrases: ["u37l1:s1", "u37l2:s1", "u37l3:s1", "u37l4:s1", "u37l1:s2"]
      },
      lessons: [
        {
          id: "u37l1", title: "Mari", es: "Mari",
          fact: "*Mari* es la gran diosa de la mitología vasca. Vive en cuevas de montaña, sobre todo en Anboto, y viaja por el cielo como una bola de fuego.",
          words: [
            ["jainkosa", "diosa|la diosa"],
            ["mitologia", "mitología|la mitología"],
            ["Anboto", "Anboto|el Anboto"],
            ["sua", "fuego|el fuego"],
            ["zerua", "cielo|el cielo"],
            ["omen", "dicen que|al parecer"]
          ],
          sentences: [
            ["Mari euskal jainkosa da.", "Mari es una diosa vasca.|Mari es la diosa vasca."],
            ["Mari Anbotoko kobazuloan bizi zen.", "Mari vivía en la cueva de Anboto."],
            ["Su-bola bat bezala hegan egiten zuen.", "Volaba como una bola de fuego."],
            ["Mari ekaitzekin etortzen omen da.", "Dicen que Mari viene con las tormentas."],
            ["Euskal mitologia oso aberatsa da.", "La mitología vasca es muy rica."]
          ]
        },
        {
          id: "u37l2", title: "Basajauna eta lamiak", es: "Basajaun y las lamias",
          fact: "Las *lamiak* tienen patas de pato o de cabra y se peinan junto a los ríos con un peine de oro. ¡Ay de quien se lo robe!",
          words: [
            ["basajauna", "basajaun|señor del bosque"],
            ["lamia", "lamia|la lamia"],
            ["orrazia", "peine|el peine"],
            ["urrezkoa", "de oro"],
            ["artzaina", "pastor|pastora"],
            ["babestu", "proteger"]
          ],
          sentences: [
            ["Basajauna basoko jauna da.", "Basajaun es el señor del bosque."],
            ["Basajaunak artzainak babesten zituen.", "Basajaun protegía a los pastores.|Basajaun protegía a las pastoras."],
            ["Lamiak ibaiaren ondoan bizi ziren.", "Las lamias vivían junto al río."],
            ["Lamiek urrezko orrazia zuten.", "Las lamias tenían un peine de oro."],
            ["Ez ukitu lamiaren orrazia!", "¡No toques el peine de la lamia!"]
          ]
        },
        {
          id: "u37l3", title: "Sorginak", es: "Las brujas",
          fact: "*Akelarre* viene de *aker* (macho cabrío) + *larre* (prado). En 1610 la Inquisición juzgó en Logroño a decenas de personas de Zugarramurdi.",
          words: [
            ["sorgina", "bruja|la bruja"],
            ["akelarrea", "aquelarre|el aquelarre"],
            ["gaua", "noche|la noche"],
            ["ilargia", "luna|la luna"],
            ["eguzki-lorea", "eguzki-lore|flor del sol"],
            ["atea", "puerta|la puerta"]
          ],
          sentences: [
            ["Sorginak gauez biltzen ziren.", "Las brujas se reunían de noche."],
            ["Zugarramurdiko kobazuloa oso ezaguna da.", "La cueva de Zugarramurdi es muy conocida."],
            ["Ilargi betea dago gaur.", "Hoy hay luna llena."],
            ["Eguzki-lorea atean jartzen da.", "El eguzki-lore se pone en la puerta."],
            ["Eguzki-loreak etxea babesten du.", "El eguzki-lore protege la casa."]
          ]
        },
        {
          id: "u37l4", title: "Bazen behin", es: "Érase una vez",
          fact: "Los cuentos vascos acaban a menudo así: *Hala bazan ala ez bazan, sar dadila kalabazan*: «si fue así o no fue así, que se meta en la calabaza».",
          words: [
            ["ipuina", "cuento|el cuento"],
            ["bazen behin", "érase una vez|había una vez"],
            ["behin batean", "una vez|érase una vez"],
            ["kontatu", "contar"],
            ["erregea", "rey|el rey"],
            ["herensugea", "dragón|el dragón"]
          ],
          sentences: [
            ["Bazen behin errege bat.", "Érase una vez un rey.|Había una vez un rey."],
            ["Herensugeak zazpi buru zituen.", "El dragón tenía siete cabezas."],
            ["Amonak ipuin bat kontatu digu.", "La abuela nos ha contado un cuento."],
            ["Kontatu beste ipuin bat, mesedez!", "¡Cuenta otro cuento, por favor!|¡Cuéntame otro cuento, por favor!"],
            ["Eta hala bukatu zen ipuina.", "Y así terminó el cuento.|Y así acabó el cuento."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 38
    {
      id: "u38", title: "Musika eta bertsoak", subtitle: "Música y bertsos", color: "#0891b2", beta: true,
      tip: `**Tocar un instrumento:** *jo*: *txistua jotzen du* (toca el txistu), *gitarra jotzen dut*.

**Cantar y bailar:** *abestu* o *kantatu* · *dantzatu* / *dantza egin*.

**Me gusta + verbo:** *-tzea gustatzen zait*: *dantzatzea gustatzen zait* (me gusta bailar), *kantatzea gustatzen zaio* (le gusta cantar).

**Bertsolaritza:** improvisar versos cantados con una melodía (*doinua*) y rima (*puntua*), sobre un tema (*gaia*) que se da en el momento.`,
      recap: {
        points: [
          ["Txistua jotzen du.", "Tocar un instrumento: *jo*."],
          ["Dantzatzea gustatzen zait.", "Me gusta + verbo: *-tzea gustatzen zait*."],
          ["Txalaparta bi lagunek jotzen dute.", "La txalaparta se toca entre dos."],
          ["Bertsolariak gaia jaso du.", "El bertsolari recibe un tema e improvisa."],
          ["Aurreskua ohorezko dantza da.", "El aurresku es la danza de honor."]
        ],
        words: ["u38l1:w1", "u38l1:w2", "u38l2:w1", "u38l2:w2", "u38l3:w1", "u38l3:w2", "u38l4:w1", "u38l4:w2"],
        phrases: ["u38l1:s1", "u38l2:s1", "u38l3:s1", "u38l4:s1", "u38l1:s2"]
      },
      lessons: [
        {
          id: "u38l1", title: "Abestiak", es: "Canciones",
          fact: "*Txoria txori* (Mikel Laboa, poema de Joxean Artze) es una de las canciones vascas más conocidas: habla de la libertad de un pájaro.",
          words: [
            ["abestia", "canción|la canción"],
            ["abestu|abestea", "cantar"],
            ["abeslaria", "cantante|el cantante|la cantante"],
            ["musika", "música|la música"],
            ["entzun", "escuchar|oír"],
            ["ahotsa", "voz|la voz"]
          ],
          sentences: [
            ["Abesti hau asko gustatzen zait.", "Esta canción me gusta mucho."],
            ["Zer musika entzuten duzu?", "¿Qué música escuchas?"],
            ["Abeslari horrek ahots ederra du.", "Esa cantante tiene una voz preciosa.|Ese cantante tiene una voz preciosa."],
            ["Kantatzea gustatzen zait.", "Me gusta cantar."],
            ["Abestu dezagun elkarrekin!", "¡Cantemos juntos!|¡Vamos a cantar juntos!"]
          ]
        },
        {
          id: "u38l2", title: "Musika tresnak", es: "Instrumentos",
          fact: "La *txalaparta* se toca entre dos personas con palos sobre tablas de madera: un ritmo que dialoga, de un lado a otro.",
          words: [
            ["txalaparta", "txalaparta|la txalaparta"],
            ["trikitixa", "trikitixa|trikiti|acordeón diatónico"],
            ["txistua", "txistu|el txistu"],
            ["alboka", "alboka|la alboka"],
            ["panderoa", "pandero|pandereta|el pandero"],
            ["jo", "tocar", "un instrumento"]
          ],
          sentences: [
            ["Txalaparta bi lagunek jotzen dute.", "La txalaparta la tocan dos personas.|La txalaparta se toca entre dos."],
            ["Txistulariak txistua jotzen du.", "El txistulari toca el txistu."],
            ["Trikitixa eta panderoa beti elkarrekin.", "La trikitixa y el pandero, siempre juntos."],
            ["Albokak soinu berezia du.", "La alboka tiene un sonido especial."],
            ["Zer musika tresna jotzen duzu?", "¿Qué instrumento tocas?"]
          ]
        },
        {
          id: "u38l3", title: "Bertsolaritza", es: "Bertsolaritza",
          fact: "La final del campeonato de bertsolaris (cada cuatro años) llena el BEC de Barakaldo con unas 15.000 personas. En 2009, Maialen Lujanbio fue la primera mujer campeona.",
          words: [
            ["bertsoa", "verso|bertso|el bertso"],
            ["bertsolaria", "bertsolari|versolari"],
            ["gaia", "tema|el tema"],
            ["doinua", "melodía|la melodía"],
            ["inprobisatu", "improvisar"],
            ["txapelketa", "campeonato|el campeonato"]
          ],
          sentences: [
            ["Bertsolariak gaia jaso du.", "El bertsolari ha recibido el tema.|La bertsolari ha recibido el tema."],
            ["Bertsoak bat-batean egiten dira.", "Los bertsos se hacen de improviso.|Los bertsos se improvisan."],
            ["Doinu ezagun bat aukeratu du.", "Ha elegido una melodía conocida."],
            ["Txapelketa nagusia lau urtean behin da.", "El campeonato principal es una vez cada cuatro años."],
            ["Txapeldunak txapela jantzi du.", "El campeón se ha puesto la txapela.|La campeona se ha puesto la txapela."]
          ]
        },
        {
          id: "u38l4", title: "Dantzak", es: "Danzas",
          fact: "El *aurresku* es la danza de honor: se baila ante quien se quiere homenajear, sin darle nunca la espalda.",
          words: [
            ["dantza", "danza|baile|la danza"],
            ["dantzatu|dantzatzea", "bailar"],
            ["dantzaria", "bailarín|bailarina|dantzari"],
            ["aurreskua", "aurresku|el aurresku"],
            ["ezpata-dantza", "danza de espadas|ezpata-dantza"],
            ["plaza", "plaza|la plaza"]
          ],
          sentences: [
            ["Dantzatzea gustatzen zait.", "Me gusta bailar."],
            ["Aurreskua ohorezko dantza da.", "El aurresku es la danza de honor.|El aurresku es una danza de honor."],
            ["Dantzariak plazan daude.", "Los dantzaris están en la plaza.|Los bailarines están en la plaza."],
            ["Ezpata-dantzan ezpatak erabiltzen dira.", "En la ezpata-dantza se usan espadas."],
            ["Dantzatuko duzu nirekin?", "¿Bailarás conmigo?|¿Bailas conmigo?"]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 39
    {
      id: "u39", title: "Esaerak", subtitle: "Refranes y expresiones", color: "#854d0e", beta: true,
      tip: `**Refranes** (*esaera zaharrak*): cortos y con ritmo, a menudo sin verbo: *Zahar hitz, zuhur hitz.*

**Expresiones con *-z*:** *buruz* (de memoria), *ahoz aho* (de boca en boca), *eskuz esku* (de mano en mano), *bihotzez* (de corazón).

**Repetir para intensificar:** *poliki-poliki* (muy despacito), *goiz-goiz* (muy temprano).

**«Como»:** *bezala*: *ama bezala* (como la madre).`,
      recap: {
        points: [
          ["Zahar hitz, zuhur hitz.", "Refrán: lo que dicen los mayores es sabio."],
          ["Nolako egurra, halako sua.", "Según la leña, así el fuego: de tal palo, tal astilla."],
          ["Abesti hau buruz dakit.", "*Buruz*: de memoria."],
          ["Bihotzez eskertzen dizut.", "*Bihotzez*: de corazón."],
          ["Euskara, jalgi hadi plazara!", "Etxepare, 1545: ¡euskera, sal a la plaza!"]
        ],
        words: ["u39l1:w1", "u39l1:w2", "u39l2:w1", "u39l2:w2", "u39l3:w1", "u39l3:w2", "u39l4:w1", "u39l4:w2"],
        phrases: ["u39l1:s1", "u39l2:s1", "u39l3:s1", "u39l4:s1", "u39l1:s2"]
      },
      lessons: [
        {
          id: "u39l1", title: "Esaera zaharrak", es: "Refranes",
          fact: "*Zahar hitz, zuhur hitz* (palabra vieja, palabra sabia) es el refrán que defiende a todos los refranes.",
          words: [
            ["esaera", "refrán|dicho|el refrán"],
            ["zuhurra", "sabio|sabia|prudente"],
            ["egurra", "madera|la madera|leña"],
            ["sua", "fuego|el fuego"],
            ["nolako… halako", "tal… cual|de tal… tal"],
            ["bezala", "como", "al comparar"]
          ],
          sentences: [
            ["Zahar hitz, zuhur hitz.", "Palabra vieja, palabra sabia."],
            ["Nolako egurra, halako sua.", "Según la leña, así el fuego.|Tal leña, tal fuego.|De tal palo, tal astilla."],
            ["Ama bezalakoa da.", "Es como su madre.|Es como la madre."],
            ["Esaera hau ez dut ezagutzen.", "No conozco este refrán.|No conozco este dicho."],
            ["Aitonak esaera asko daki.", "El abuelo sabe muchos refranes."]
          ]
        },
        {
          id: "u39l2", title: "Esamoldeak", es: "Expresiones",
          fact: "*Ahoz aho* (de boca en boca) es como han llegado hasta hoy muchas canciones, cuentos y bertsos.",
          words: [
            ["buruz", "de memoria"],
            ["ahoz aho", "de boca en boca"],
            ["eskuz esku", "de mano en mano"],
            ["bihotzez", "de corazón|de todo corazón"],
            ["poliki-poliki|pixkanaka", "poco a poco|despacito"],
            ["begi-bistan", "a la vista"]
          ],
          sentences: [
            ["Abesti hau buruz dakit.", "Me sé esta canción de memoria."],
            ["Istorioa ahoz aho zabaldu zen.", "La historia se extendió de boca en boca."],
            ["Bihotzez eskertzen dizut.", "Te lo agradezco de corazón."],
            ["Poliki-poliki ikasten ari naiz.|Pixkanaka ikasten ari naiz.", "Estoy aprendiendo poco a poco."],
            ["Mendia begi-bistan dago.", "El monte está a la vista."]
          ]
        },
        {
          id: "u39l3", title: "Hitz bereziak", es: "Palabras especiales",
          fact: "*Auzolana* es el trabajo comunitario que hacen los vecinos juntos y sin cobrar: arreglar un camino, ayudar en la cosecha…",
          words: [
            ["auzolana", "auzolan|trabajo comunitario"],
            ["bizipoza", "alegría de vivir"],
            ["gogoa", "ganas|las ganas"],
            ["etxekoa", "de casa|casero|uno de casa"],
            ["zorionak", "felicidades|enhorabuena"],
            ["jakin-mina", "curiosidad|la curiosidad"]
          ],
          sentences: [
            ["Bidea auzolanean konpondu dugu.", "Hemos arreglado el camino en auzolan.|Hemos arreglado el camino entre todos los vecinos."],
            ["Bizipoza kutsatzen du.", "Contagia alegría de vivir.|Contagia las ganas de vivir."],
            ["Ikasteko gogoa daukat.|Ikasteko gogoa dut.", "Tengo ganas de aprender."],
            ["Hau etxeko ogia da.", "Este es pan casero.|Esto es pan casero."],
            ["Jakin-mina dut.", "Tengo curiosidad."]
          ]
        },
        {
          id: "u39l4", title: "Lehen liburua", es: "El primer libro",
          fact: "El primer libro impreso en euskera es *Linguae Vasconum Primitiae* (1545), de Bernat Etxepare. En él se lee: *Euskara, jalgi hadi plazara!* (¡euskera, sal a la plaza!).",
          words: [
            ["liburua", "libro|el libro"],
            ["idazlea", "escritor|escritora"],
            ["olerkia", "poema|el poema|poesía"],
            ["irakurri|irakurtzea", "leer"],
            ["argitaratu", "publicar"],
            ["literatura", "literatura|la literatura"]
          ],
          sentences: [
            ["Etxeparek idatzi zuen euskarazko lehen liburua.", "Etxepare escribió el primer libro en euskera."],
            ["Liburua 1545ean argitaratu zen.", "El libro se publicó en 1545."],
            ["Euskara, jalgi hadi plazara!", "¡Euskera, sal a la plaza!"],
            ["Olerki hau oso ederra da.", "Este poema es precioso.|Este poema es muy bonito."],
            ["Euskaraz irakurtzea gustatzen zait.", "Me gusta leer en euskera."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 40
    {
      id: "u40", title: "Natura eta animaliak", subtitle: "Naturaleza y animales", color: "#3f6212", beta: true,
      tip: `**Animales:** *txakurra* (el perro), *katua* (el gato). Plural: *txakurrak*, *katuak*.

**Tener mascota:** *Txakur bat dut* (tengo un perro). *Ez dut animaliarik* (no tengo animales): en negativo, *-rik*.

**Dónde viven:** *basoan* (en el bosque), *itsasoan* (en el mar), *mendian* (en el monte).

**Cuidar el planeta:** *birziklatu* (reciclar), *zaindu* (cuidar), *aurreztu* (ahorrar).`,
      recap: {
        points: [
          ["Txakur bat dut.", "Tengo un perro."],
          ["Ez dut animaliarik.", "En negativo: *-rik*."],
          ["Hartzak basoan bizi dira.", "*-(e)an*: dónde viven."],
          ["Haritza Euskal Herriko zuhaitza da.", "El roble, símbolo (Gernikako Arbola)."],
          ["Plastikoa birziklatu behar dugu.", "*Birziklatu*: reciclar."]
        ],
        words: ["u40l1:w1", "u40l1:w2", "u40l2:w1", "u40l2:w2", "u40l3:w1", "u40l3:w2", "u40l4:w1", "u40l4:w2"],
        phrases: ["u40l1:s1", "u40l2:s1", "u40l3:s1", "u40l4:s1", "u40l1:s2"]
      },
      lessons: [
        {
          id: "u40l1", title: "Etxeko animaliak", es: "Animales de casa",
          fact: "El *euskal artzain txakurra* (perro pastor vasco) es una raza autóctona que se usaba para guiar los rebaños de ovejas.",
          words: [
            ["txakurra", "perro|el perro"],
            ["katua", "gato|el gato"],
            ["txoria", "pájaro|el pájaro"],
            ["arraina", "pez|el pez"],
            ["animaliak", "animales|los animales"],
            ["zaindu", "cuidar"]
          ],
          sentences: [
            ["Txakur bat dut.|Txakur bat daukat.", "Tengo un perro."],
            ["Katua sofan lo dago.", "El gato está dormido en el sofá.|El gato duerme en el sofá."],
            ["Ez dut animaliarik.", "No tengo animales.|No tengo mascotas."],
            ["Nork zaintzen du txakurra?", "¿Quién cuida al perro?"],
            ["Txoriak kantatzen ari dira.", "Los pájaros están cantando."]
          ]
        },
        {
          id: "u40l2", title: "Basoko animaliak", es: "Animales salvajes",
          fact: "*Otsoa* (el lobo) aparece en muchos apellidos y topónimos vascos: *Otsoa*, *Otxoa*, *Otxotorena*…",
          words: [
            ["otsoa", "lobo|el lobo"],
            ["hartza", "oso|el oso"],
            ["azeria", "zorro|el zorro"],
            ["arranoa", "águila|el águila"],
            ["basurdea", "jabalí|el jabalí"],
            ["saguzarra", "murciélago|el murciélago"]
          ],
          sentences: [
            ["Hartzak Pirinioetan bizi dira.", "Los osos viven en los Pirineos."],
            ["Otsoa gauez ibiltzen da.", "El lobo anda de noche.|El lobo sale de noche."],
            ["Arrano bat ikusi dut zeruan.", "He visto un águila en el cielo."],
            ["Basurdeak basoan daude.", "Los jabalíes están en el bosque."],
            ["Azeria oso azkarra da.", "El zorro es muy listo.|El zorro es muy rápido."]
          ]
        },
        {
          id: "u40l3", title: "Zuhaitzak eta loreak", es: "Árboles y flores",
          fact: "El roble (*haritza*) es el árbol más simbólico: bajo el Árbol de Gernika se reunían las Juntas de Bizkaia.",
          words: [
            ["zuhaitza", "árbol|el árbol"],
            ["haritza", "roble|el roble"],
            ["pagoa", "haya|el haya"],
            ["lorea", "flor|la flor"],
            ["hostoa", "hoja|la hoja"],
            ["belarra", "hierba|la hierba"]
          ],
          sentences: [
            ["Haritza Euskal Herriko zuhaitza da.", "El roble es el árbol de Euskal Herria.|El roble es el árbol del País Vasco."],
            ["Pagadi honetan pago asko daude.", "En este hayedo hay muchas hayas."],
            ["Lore hauek oso politak dira.", "Estas flores son muy bonitas."],
            ["Udazkenean hostoak horiak dira.", "En otoño las hojas son amarillas."],
            ["Belarra oso berdea dago.", "La hierba está muy verde."]
          ]
        },
        {
          id: "u40l4", title: "Ingurumena", es: "El medio ambiente",
          fact: "*Ingurumena* (medio ambiente) viene de *inguru*: lo que nos rodea.",
          words: [
            ["ingurumena", "medio ambiente|el medio ambiente"],
            ["birziklatu", "reciclar"],
            ["plastikoa", "plástico|el plástico"],
            ["kutsadura", "contaminación|la contaminación"],
            ["klima aldaketa", "cambio climático|el cambio climático"],
            ["aurreztu", "ahorrar"]
          ],
          sentences: [
            ["Plastikoa birziklatu behar dugu.", "Tenemos que reciclar el plástico.|Hay que reciclar el plástico."],
            ["Ingurumena zaindu behar da.", "Hay que cuidar el medio ambiente."],
            ["Hirian kutsadura handia dago.", "En la ciudad hay mucha contaminación."],
            ["Ura aurreztu!", "¡Ahorra agua!|¡Ahorrad agua!"],
            ["Klima aldaketa arazo larria da.", "El cambio climático es un problema grave."]
          ]
        }
      ]
    },
    // ───────────────────────────────────────────── 41
    {
      id: "u41", title: "Teknologia", subtitle: "Tecnología", color: "#334155", beta: true,
      tip: `**Órdenes (tú):** el verbo solo basta: *Gorde!* (¡guarda!), *Ireki fitxategia* (abre el archivo), *Sakatu hemen* (pulsa aquí).

**Ya lo he hecho:** *-tu dut*: *gorde dut* (lo he guardado), *bidali dut*. Con plural, *ditut*: *argazkiak ezabatu ditut*.

**Palabras nuevas:** muchas son vascas: *ordenagailua* (ordenador), *sagua* (ratón, ¡como el animal!), *pantaila*, *teklatua*.

**IA:** *adimen artifiziala* (inteligencia artificial).`,
      recap: {
        points: [
          ["Sakatu hemen.", "Órdenes: el verbo solo. *Sakatu*: pulsar."],
          ["Fitxategia gorde dut.", "*Gorde dut*: lo he guardado."],
          ["Argazkiak ezabatu ditut.", "Con plural: *ditut*."],
          ["Aplikazioa eguneratu behar da.", "Hay que actualizar la aplicación."],
          ["Adimen artifizialak itzulpena egin du.", "*Adimen artifiziala*: inteligencia artificial."]
        ],
        words: ["u41l1:w1", "u41l1:w2", "u41l2:w1", "u41l2:w2", "u41l3:w1", "u41l3:w2", "u41l4:w1", "u41l4:w2"],
        phrases: ["u41l1:s1", "u41l2:s1", "u41l3:s1", "u41l4:s1", "u41l1:s2"]
      },
      lessons: [
        {
          id: "u41l1", title: "Ordenagailua", es: "El ordenador",
          fact: "Al ratón del ordenador se le llama *sagua*, igual que al animal. ¡Y hacer clic es *klik egin*!",
          words: [
            ["pantaila", "pantalla|la pantalla"],
            ["teklatua", "teclado|el teclado"],
            ["sagua", "ratón|el ratón"],
            ["fitxategia", "archivo|el archivo|fichero"],
            ["gorde", "guardar"],
            ["ezabatu", "borrar|eliminar"]
          ],
          sentences: [
            ["Fitxategia gorde dut.", "He guardado el archivo."],
            ["Ez ezabatu, mesedez!", "¡No lo borres, por favor!"],
            ["Pantaila beltza dago.", "La pantalla está negra."],
            ["Teklatua ez dabil.", "El teclado no funciona."],
            ["Sakatu hemen.", "Pulsa aquí.|Haz clic aquí."]
          ]
        },
        {
          id: "u41l2", title: "Interneten", es: "En internet",
          fact: "El dominio *.eus* existe desde 2014 para webs en euskera o sobre la cultura vasca.",
          words: [
            ["internet", "internet"],
            ["webgunea", "página web|la web|sitio web"],
            ["bilatu", "buscar"],
            ["deskargatu", "descargar"],
            ["esteka", "enlace|el enlace"],
            ["sartu", "entrar"]
          ],
          sentences: [
            ["Interneten bilatuko dut.", "Lo buscaré en internet.|Lo voy a buscar en internet."],
            ["Esteka bat bidaliko dizut.", "Te enviaré un enlace.|Te mando un enlace."],
            ["Webgune hau euskaraz dago.", "Esta web está en euskera.|Esta página está en euskera."],
            ["Ez deskargatu fitxategi hori!", "¡No descargues ese archivo!"],
            ["Ezin naiz sartu.", "No puedo entrar."]
          ]
        },
        {
          id: "u41l3", title: "Aplikazioak", es: "Aplicaciones",
          fact: "Danok es una aplicación web: no hace falta tienda de aplicaciones, se instala desde el navegador.",
          words: [
            ["aplikazioa", "aplicación|la aplicación|app"],
            ["instalatu", "instalar"],
            ["eguneratu", "actualizar"],
            ["jakinarazpena", "notificación|la notificación|aviso"],
            ["kamera", "cámara|la cámara"],
            ["ezarpenak", "ajustes|configuración"]
          ],
          sentences: [
            ["Aplikazio hau instalatu dut.", "He instalado esta aplicación."],
            ["Aplikazioa eguneratu behar da.", "Hay que actualizar la aplicación."],
            ["Jakinarazpen bat jaso dut.", "He recibido una notificación."],
            ["Ireki ezarpenak.", "Abre los ajustes.|Abre la configuración."],
            ["Kamerak ez du funtzionatzen.", "La cámara no funciona."]
          ]
        },
        {
          id: "u41l4", title: "Adimen artifiziala", es: "Inteligencia artificial",
          fact: "*Adimen* significa inteligencia, entendimiento. *Adimentsua* es alguien muy inteligente.",
          words: [
            ["adimen artifiziala", "inteligencia artificial|la inteligencia artificial"],
            ["robota", "robot|el robot"],
            ["itzulpena", "traducción|la traducción"],
            ["galdetu", "preguntar"],
            ["erantzuna", "respuesta|la respuesta"],
            ["zuzena", "correcto|correcta"]
          ],
          sentences: [
            ["Adimen artifizialak itzulpena egin du.", "La inteligencia artificial ha hecho la traducción."],
            ["Robotari galdera bat egin diot.", "Le he hecho una pregunta al robot."],
            ["Erantzuna ez da zuzena.", "La respuesta no es correcta."],
            ["Itzulpenak ez dira beti onak.", "Las traducciones no siempre son buenas."],
            ["Galdetu euskaraz!", "¡Pregunta en euskera!"]
          ]
        }
      ]
    }

  ]
};
