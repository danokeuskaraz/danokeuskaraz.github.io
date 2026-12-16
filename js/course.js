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
  version: "2026.12.16p",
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

  /** Cimas: una por lección, de la costa al techo de Euskal Herria. [nombre, metros, territorio, nota] */
  summits: [
    ["Lemoatx", 363, "Bizkaia", ""],
    ["Serantes", 451, "Bizkaia", "Vigila la entrada del puerto de Bilbao, entre Santurtzi y Zierbena."],
    ["Jaizkibel", 547, "Gipuzkoa", "Se alza sobre el mar entre Hondarribia y Pasaia."],
    ["Bizkargi", 565, "Bizkaia", ""],
    ["Arno", 628, "Gipuzkoa", ""],
    ["Mandoia", 647, "Bizkaia", ""],
    ["Pagasarri", 673, "Bizkaia", "El monte de los bilbaínos: subir a Pagasarri es un clásico de domingo."],
    ["Urtsumendi", 678, "Lapurdi", ""],
    ["Sollube", 686, "Bizkaia", "Mirador sobre Bermeo y Urdaibai."],
    ["Ganeta", 689, "Bizkaia", ""],
    ["Larla", 706, "Nafarroa Beherea", ""],
    ["Mondarrain", 749, "Lapurdi", ""],
    ["Kalamua", 768, "Gipuzkoa", ""],
    ["Adarra", 811, "Gipuzkoa", ""],
    ["Aiako Harria", 837, "Gipuzkoa", "Sus crestas de granito son de las rocas más antiguas de Euskal Herria."],
    ["Murumendi", 868, "Gipuzkoa", ""],
    ["Kolitza", 879, "Bizkaia", ""],
    ["Baigura", 897, "Nafarroa Beherea", ""],
    ["Ganalto", 900, "Araba", ""],
    ["Larrun", 905, "Lapurdi", "Se puede subir en un tren de cremallera que sale del puerto de Sara."],
    ["Artzamendi", 926, "Lapurdi", ""],
    ["Untzillaitz", 934, "Bizkaia", ""],
    ["Elgeamendi", 943, "Araba", ""],
    ["Saibi", 954, "Bizkaia", ""],
    ["Mugarra", 964, "Bizkaia", ""],
    ["Izazpi", 973, "Gipuzkoa", ""],
    ["Zaldiaran", 978, "Araba", "Mirador de Vitoria-Gasteiz y la Llanada Alavesa."],
    ["Ganekogorta", 998, "Bizkaia", ""],
    ["Arrieta", 1001, "Araba", ""],
    ["Urkiolagirre", 1011, "Bizkaia", ""],
    ["Oiz", 1026, "Bizkaia", ""],
    ["Erlo", 1026, "Gipuzkoa", "Techo del macizo de Izarraitz, sobre Azpeitia."],
    ["Alluitz", 1034, "Bizkaia", ""],
    ["Jurramendi", 1045, "Nafarroa", "También conocido como Montejurra, junto a Estella-Lizarra."],
    ["Arburu", 1045, "Araba", ""],
    ["Iparla", 1046, "Nafarroa Beherea", "Una cresta vertical entre Baztan y Baigorri."],
    ["Hernio", 1075, "Gipuzkoa", "Monte de peregrinación: en la cima hay cruces y una vieja tradición de romería."],
    ["Aitzgorrigane", 1090, "Bizkaia", "Una de las cumbres del laberinto calizo de Itxina, en Gorbeia."],
    ["Udalaitz", 1117, "Gipuzkoa", ""],
    ["Mendaur", 1131, "Nafarroa", "En la cima hay una ermita y un pequeño embalse cerca."],
    ["Abitigarra", 1169, "Araba", ""],
    ["Kruzeta", 1171, "Araba", ""],
    ["Kapildui", 1176, "Araba", ""],
    ["Toloño", 1271, "Araba", "Separa la Rioja Alavesa del resto de Araba."],
    ["Higa de Monreal", 1289, "Nafarroa", ""],
    ["Lekanda", 1309, "Bizkaia", ""],
    ["Anboto", 1331, "Bizkaia", "Según la mitología vasca, en una de sus cuevas vive la diosa **Mari**."],
    ["Txindoki", 1346, "Gipuzkoa", "Por su forma, muchos lo llaman «el Cervino vasco»."],
    ["Joar", 1417, "Nafarroa", "Techo de la sierra de Codés."],
    ["Saioa", 1418, "Nafarroa", ""],
    ["Aratz", 1443, "Araba", ""],
    ["Adi", 1459, "Nafarroa Beherea", ""],
    ["Okabe", 1466, "Nafarroa Beherea", ""],
    ["Gorbeia", 1482, "Araba · Bizkaia", "Su famosa cruz metálica corona la cima desde principios del siglo XX."],
    ["Beriain", 1493, "Nafarroa", "Junto a la cima está la ermita de San Donato, de las más altas de Navarra."],
    ["Aizkorri", 1528, "Gipuzkoa", "Junto a la cima está la ermita del Santo Cristo."],
    ["Aitxuri", 1551, "Gipuzkoa", "El punto más alto de la Comunidad Autónoma Vasca."],
    ["Ortzanzurieta", 1567, "Nafarroa", "Sobre Orreaga-Roncesvalles."],
    ["Bizkarze", 1656, "Nafarroa · Zuberoa", ""],
    ["Lakora", 1877, "Zuberoa", ""],
    ["Otsogorrigaina", 1922, "Zuberoa", ""],
    ["Orhi", 2017, "Nafarroa · Zuberoa", "El primer dosmil del Pirineo viniendo desde el oeste."],
    ["Ezkaurre", 2045, "Nafarroa", "Domina el valle de Erronkari-Roncal."],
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

Para decir de dónde eres se añade **-koa** al lugar: *Bilbokoa naiz* (soy de Bilbao).`,
      recap: {
        points: [
          ["Ni naiz · zu zara · hura da", "El verbo *izan* (ser) va al final: *Ni Jon naiz*. El pronombre se puede omitir: *Jon naiz*."],
          ["gu gara · zuek zarete · haiek dira", "Las formas de plural de *izan*: somos, sois, son."],
          ["ikaslea → ikasleak", "El artículo va pegado al final: *-a* en singular y *-ak* en plural. No hay género: *ikaslea* es «el estudiante» y «la estudiante»."],
          ["Bilbokoa naiz · Nongoa zara?", "Para decir de dónde eres se añade *-koa* al lugar (en plural, *-koak*)."],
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
            ["Bilbokoa", "de Bilbao"],
            ["Donostiakoa", "de San Sebastián|de Donostia"],
            ["Gasteizkoa", "de Vitoria|de Gasteiz|de Vitoria-Gasteiz"],
            ["euskalduna", "vasco|vasca|vascohablante|euskaldun"],
            ["baina", "pero"]
          ],
          sentences: [
            ["Nongoa zara?", "¿De dónde eres?|¿De dónde es usted?"],
            ["Ni Bilbokoa naiz.|Bilbokoa naiz.", "Yo soy de Bilbao.|Soy de Bilbao."],
            ["Miren Donostiakoa da.", "Miren es de San Sebastián.|Miren es de Donostia."],
            ["Ni Gasteizkoa naiz, baina zu Bilbokoa zara.", "Yo soy de Vitoria, pero tú eres de Bilbao.|Yo soy de Gasteiz, pero tú eres de Bilbao."],
            ["Zu euskalduna zara?", "¿Eres vasco?|¿Eres vasca?|¿Tú eres vasco?|¿Tú eres vasca?|¿Es usted vasco?|¿Es usted vasca?|¿Eres vascohablante?|¿Eres euskaldun?"]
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
            ["Bi neba ditut.", "Tengo dos hermanos."],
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
            ["gure", "nuestro|nuestra"],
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
            ["Zure lagunak jatorrak dira.", "Tus amigos son majos.|Tus amigos son simpáticos."],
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
            ["Ordu bata eta erdiak dira.|Ordu bata eta erdiak da.", "Es la una y media."],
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
            ["goxokiak", "dulces|los dulces|golosinas|las golosinas"],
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
            ["irakurtzea", "leer"],
            ["abestea", "cantar"],
            ["dantzatzea", "bailar"],
            ["mendira joatea", "ir al monte"],
            ["igeri egitea", "nadar"],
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
          fact: "De una persona muy buena se dice que es *ogia baino hobea*: «más buena que el pan», ¡igual que en castellano!",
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
            ["txartelarekin", "con tarjeta"],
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
            ["Bilbotik", "de Bilbao|desde Bilbao"]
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
            ["geltokia", "estación|la estación|parada|la parada"]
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
            ["eskuinera", "a la derecha"],
            ["ezkerrera", "a la izquierda"],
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
            ["hortzetako mina", "dolor de muelas"],
            ["eztarriko mina", "dolor de garganta"],
            ["hotzeria", "resfriado|catarro"]
          ],
          sentences: [
            ["Buruko mina dut.", "Me duele la cabeza.|Tengo dolor de cabeza."],
            ["Sabeleko mina duzu?", "¿Te duele la tripa?|¿Tienes dolor de tripa?|¿Te duele el estómago?"],
            ["Hotzeria dut.", "Tengo un resfriado.|Estoy resfriado.|Estoy resfriada.|Tengo catarro."],
            ["Amak hortzetako mina du.", "Mi madre tiene dolor de muelas.|A mamá le duelen las muelas.|Mamá tiene dolor de muelas."],
            ["Eztarriko mina dut.", "Me duele la garganta.|Tengo dolor de garganta."]
          ]
        },
        {
          id: "u14l3", title: "Zer gertatzen zaizu?", es: "¿Qué te pasa?",
          fact: "*Sendagile* (médico) viene de *sendatu* (curar) + *-gile* («el que hace»): literalmente, «el que cura».",
          words: [
            ["zer gertatzen zaizu", "qué te pasa|qué le pasa"],
            ["sendagilea", "médico|el médico|médica|la médica"],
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
            ["jaten dut", "como"],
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
            ["lagunekin", "con amigos|con los amigos|con mis amigos"],
            ["pelikula", "película|la película"],
            ["ondo pasatu nuen", "me lo pasé bien|lo pasé bien"]
          ],
          sentences: [
            ["Joan den asteburuan mendira joan nintzen.", "El fin de semana pasado fui al monte."],
            ["Lagunekin afaldu nuen.", "Cené con mis amigos.|Cené con los amigos.|Cené con amigos."],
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
            ["pixkanaka", "poco a poco"],
            ["laster arte", "hasta pronto"],
            ["aurrera", "adelante|ánimo"]
          ],
          sentences: [
            ["Euskaraz hitz egiten duzu?", "¿Hablas euskera?|¿Hablas en euskera?"],
            ["Bai, pixka bat.", "Sí, un poco."],
            ["Pixkanaka ikasten ari naiz.", "Estoy aprendiendo poco a poco."],
            ["Laster arte!", "¡Hasta pronto!"],
            ["Aurrera, eta laster arte!", "¡Ánimo, y hasta pronto!|¡Adelante, y hasta pronto!"]
          ]
        }
      ]
    }

  ]
};
