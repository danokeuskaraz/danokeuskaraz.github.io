/* Gramatika-txokoa: trucos de gramática cortos (Material extra).
 *
 * - id: nunca cambiar ni reutilizar (el progreso se guarda como «gr:<id>»).
 * - after: unidad que hay que terminar para que se abra.
 * - t / body: título y explicación (texto propio; nada copiado de las gramáticas).
 *   De momento solo en castellano; los demás idiomas caen al castellano hasta traducirlo.
 * - see: frases del curso que se enseñan de ejemplo (con su audio y traducción).
 * - ex: ejercicios de elegir entre dos formas.
 *   { k: id de una frase del curso, a: la forma buena (tal cual sale en la frase), b: la otra }
 *   { eu, es, a, b }: frase propia de la píldora (lleva audio propio en audio/tts).
 */
window.DANOK_GRAMATIKA = [
  {
    id: "da-dago", after: "u5", eu: "Da ala dago?",
    t: { es: "Ser o estar" },
    body: { es: `Las dos son «ser/estar», pero no valen para lo mismo:
- ***izan*** (*naiz, zara, da…*): **qué o cómo es** algo o alguien: nombre, origen, profesión, carácter.
- ***egon*** (*nago, zaude, dago…*): **dónde está** y **cómo está ahora**.
Truco: si en castellano dices «es», casi siempre ***da***; si dices «está», ***dago***.` },
    see: ["u2l2:s4", "u5l2:s2"],
    ex: [{ k: "u2l2:s4", a: "da", b: "dago" }, { k: "u5l2:s2", a: "dago", b: "da" }, { k: "u4l1:s5", a: "da", b: "dago" }, { k: "u5l4:s3", a: "dago", b: "da" }, { k: "u5l3:s5", a: "dago", b: "da" }]
  },
  {
    id: "ni-nik", after: "u6", eu: "Ni ala nik?",
    t: { es: "La -k del sujeto" },
    body: { es: `Mira el verbo que acompaña:
- Con ***naiz, nago, zara…*** el sujeto va tal cual: ***ni, zu***.
- Con ***dut, duzu…*** (*nahi dut, ikasten dut*) el sujeto lleva **-k**: ***nik, zuk***, *Mikel**ek***.
Truco: ***dut*** → ***nik***; ***naiz*** → ***ni***.` },
    see: ["u2l1:s4", "u6l3:s1"],
    ex: [{ k: "u2l1:s4", a: "Ni", b: "Nik" }, { k: "u6l3:s1", a: "Nik", b: "Ni" }, { k: "u5l1:s3", a: "Ni", b: "Nik" }, { k: "u6l3:s2", a: "Zuk", b: "Zu" }, { k: "u2l1:s3", a: "zu", b: "zuk" }]
  },
  {
    id: "dut-ditut", after: "u10", eu: "Dut ala ditut?",
    t: { es: "Una cosa o varias" },
    body: { es: `El verbo cuenta **lo que tienes, quieres o te gusta**:
- Una cosa → ***dut***; varias → ***ditut*** (*Bi neba **ditut***).
- Igual con «gustar»: una cosa → ***zait***; varias → ***zaizkit***.
Ojo: con números la palabra no lleva *-ak* (*hogei urte*), pero el verbo va en plural (*ditut*).` },
    see: ["u4l2:s4", "u10l2:s2"],
    ex: [{ k: "u3l4:s3", a: "ditut", b: "dut" }, { k: "u6l1:s1", a: "dut", b: "ditut" }, { k: "u4l2:s4", a: "ditut", b: "dut" }, { k: "u10l1:s1", a: "zait", b: "zaizkit" }, { k: "u10l2:s2", a: "zaizkit", b: "zait" }]
  },
  {
    id: "rik", after: "u11", eu: "Ez dago ogirik",
    t: { es: "La -rik con «no»" },
    body: { es: `Para decir «no hay» o «no tengo», la palabra cambia la *-a* por ***-rik***:
- *ogia* → *ez dago **ogirik***
- *ura* → *ez dago **urik***
- *esnea* → *ez dago **esnerik***
Si la palabra acaba en consonante, ***-ik***.` },
    see: ["u11l3:s1", "u11l3:s5"],
    ex: [{ k: "u11l3:s1", a: "ogirik", b: "ogia" }, { k: "u11l3:s2", a: "esnerik", b: "esnea" }, { k: "u11l3:s3", a: "urik", b: "ura" }, { k: "u11l3:s5", a: "gazta", b: "gaztarik" }]
  },
  {
    id: "ala-edo", after: "u12", eu: "Ala ala edo?",
    t: { es: "«O» para elegir o para enumerar" },
    body: { es: `«O» tiene dos formas:
- En una **pregunta para elegir** una cosa: ***ala*** (*Hau **ala** hori?*). En la calle también se oye *edo*, y Danok acepta las dos.
- En una **frase normal**: ***edo*** (*Ura **edo** zukua nahi dut*).` },
    see: ["u6l3:s4", "u12l3:s2"],
    ex: [{ eu: "Ura edo zukua nahi dut.", es: "Quiero agua o zumo.", a: "edo", b: "ala" }]
  },
  {
    id: "hau-hori-hura", after: "u12", eu: "Hau, hori, hura",
    t: { es: "Cerca, medio, lejos" },
    body: { es: `- ***hau*** = esto, este (cerca de mí)
- ***hori*** = eso, ese (cerca de ti)
- ***hura*** = aquello, aquel; también «él, ella» (lejos)
En plural: ***hauek, horiek, haiek***. Van **detrás** del nombre: *jaka **hau***, *kamiseta **hori***.` },
    see: ["u12l3:s1", "u12l2:s2"],
    ex: [{ k: "u4l1:s1", a: "Hau", b: "Hauek" }, { k: "u12l3:s1", a: "hori", b: "horiek" }, { k: "u12l2:s2", a: "hauek", b: "hau" }, { k: "u2l2:s5", a: "Hura", b: "Hau" }]
  },
  {
    id: "lekuak", after: "u13", eu: "Bilbon, Bilbora, Bilbotik, Bilbokoa",
    t: { es: "Dónde, adónde, de dónde" },
    body: { es: `Cuatro preguntas, cuatro terminaciones:
- *Non?* (dónde) → ***-n***: *Bilbo**n***, *Donostia**n***
- *Nora?* (adónde) → ***-ra***: *Bilbo**ra***, *Gasteiz**era***
- *Nondik?* (de dónde vienes) → ***-tik***: *Bilbo**tik***, *Gasteiz**tik***
- *Nongoa?* (de dónde eres) → ***-koa***: *Bilbo**koa***, *Gasteiz**koa***` },
    see: ["u5l3:s1", "u2l3:s2"],
    ex: [{ k: "u5l3:s1", a: "Bilbon", b: "Bilbora" }, { k: "u13l1:s2", a: "Bilbora", b: "Bilbon" }, { k: "u13l2:s3", a: "Bilbotik", b: "Bilbokoa" }, { k: "u2l3:s2", a: "Bilbokoa", b: "Bilbotik" }, { k: "u13l2:s4", a: "Gasteiztik", b: "Gasteizen" }]
  },
  {
    id: "galdegaia", after: "u14", eu: "Aditzaren aurrean",
    t: { es: "Lo importante, delante del verbo" },
    body: { es: `En euskera, lo que respondes (o lo que preguntas) va **justo delante del verbo**:
- *Non bizi zara?* → ***Bilbon** bizi naiz.*
- *Zer nahi duzu?* → ***Kafea** nahi dut.*
- *Nora zoaz?* → ***Etxera** noa.*
Con ***ez***, el verbo se adelanta: *Ez **nago** etxean, kalean nago.*` },
    see: ["u5l3:s1", "u6l1:s1", "u5l2:s5"],
    ex: []
  },
  {
    id: "denborak", after: "u16", eu: "Egiten, egin, egingo",
    t: { es: "Hago, he hecho, hice, haré" },
    body: { es: `El mismo verbo en cuatro momentos:
- ***egiten dut***: lo hago normalmente (*egunero*)
- ***egin dut***: lo he hecho hoy (*gaur*)
- ***egin nuen***: lo hice (*atzo, iaz*)
- ***egingo dut***: lo haré (*bihar*)` },
    see: ["u14l4:s1", "u15l1:s3"],
    ex: [{ k: "u14l4:s1", a: "egiten dut", b: "egin dut" }, { k: "u15l1:s3", a: "jan dut", b: "jango dut" }, { k: "u15l3:s2", a: "egin nuen", b: "egin dut" }, { k: "u16l1:s5", a: "egingo dut", b: "egin nuen" }]
  },
  {
    id: "ari", after: "u16", eu: "Ari naiz",
    t: { es: "Estar haciendo algo" },
    body: { es: `***Ari naiz*** = «estoy haciendo» ahora: *Ikasten **ari naiz*** (estoy aprendiendo).
Sin *ari* es lo de siempre: *Euskara ikasten **dut*** (estudio euskera).
Con el tiempo: *Euria **ari du*** (está lloviendo).` },
    see: ["u16l4:s3", "u7l4:s3"],
    ex: [{ k: "u16l4:s3", a: "ari naiz", b: "dut" }, { k: "u8l3:s2", a: "dut", b: "ari naiz" }]
  },
  {
    id: "modalak", after: "u21", eu: "Nahi, behar, ezin",
    t: { es: "Querer, tener que, no poder" },
    body: { es: `Van con ***dut, duzu…***:
- ***nahi dut*** = quiero
- ***behar dut*** = necesito, tengo que
- ***ezin dut*** = no puedo
- *…**dezakezu**?* = ¿puedes…?` },
    see: ["u6l1:s1", "u18l3:s1"],
    ex: [{ k: "u6l1:s1", a: "nahi", b: "behar" }, { k: "u20l4:s4", a: "behar", b: "nahi" }, { k: "u18l3:s1", a: "ezin", b: "nahi" }, { k: "u21l2:s3", a: "dezakezu", b: "nahi duzu" }]
  },
  {
    id: "gure-gurea", after: "u23", eu: "Gure ala gurea?",
    t: { es: "Con nombre o solo" },
    body: { es: `- **Delante de un nombre**, sin *-a*: ***gure** etxea*, ***nire** liburua*.
- **Solo**, sin nombre detrás, con *-a*: *etxea **gurea** da*, *liburua **nirea** da*.
Igual con los nombres: *Mikel**en** autoa* / *autoa Mikel**ena** da*.` },
    see: ["u4l3:s1", "u23l2:s2"],
    ex: [{ k: "u4l3:s1", a: "Gure", b: "Gurea" }, { k: "u23l2:s2", a: "nirea", b: "nire" }, { k: "u23l2:s5", a: "gurea", b: "gure" }, { k: "u23l2:s3", a: "Mikelena", b: "Mikelen" }]
  },
  {
    id: "jolastu", after: "u23", eu: "Jolasten dut ala naiz?",
    t: { es: "Curiosidad: depende de la zona" },
    body: { es: `Algunos verbos van con ***naiz*** en unas zonas y con ***dut*** en otras: *jolastu*, *bazkaldu*, *afaldu*…
Por eso Danok acepta *Lehengusuekin jolasten **dut*** y *jolasten **naiz***. Escucha las dos.` },
    see: ["u23l1:s4"],
    ex: []
  },
  {
    id: "konparatu", after: "u26", eu: "-ago … baino",
    t: { es: "Comparar" },
    body: { es: `- «Más …»: ***-ago*** (*handi**ago**a*, *merke**ago**a*, *hotz**ago***).
- «Que …»: ***baino***, delante: *Gaur atzo **baino** hotzago dago*.
- «Mejor» no es *onago*: es ***hobea***.` },
    see: ["u12l3:s3", "u26l3:s1"],
    ex: [{ k: "u12l3:s3", a: "handiagoa", b: "handia" }, { k: "u19l3:s4", a: "merkeagoa", b: "merkea" }, { k: "u26l3:s1", a: "baino", b: "bezala" }, { k: "u19l3:s5", a: "hobea", b: "onagoa" }]
  }
];
