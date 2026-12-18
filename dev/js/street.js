/* Kaleko euskara: carteles que se ven por la calle en Euskal Herria.
 * id estable (no cambiar ni reutilizar: el progreso usa «st:<id>»),
 * eu: texto del cartel, k: tipo de cartel (estilo), i: icono,
 * t: significado en cada idioma [es, en, fr, it, de, ar]. */
window.DANOK_STREET = [
  ["irteera", "IRTEERA", "exit", "🏃", ["Salida", "Exit", "Sortie", "Uscita", "Ausgang", "مخرج"]],
  ["sarrera", "SARRERA", "info", "➡️", ["Entrada", "Entrance", "Entrée", "Entrata", "Eingang", "مدخل"]],
  ["irekita", "IREKITA", "open", "", ["Abierto", "Open", "Ouvert", "Aperto", "Geöffnet", "مفتوح"]],
  ["itxita", "ITXITA", "closed", "", ["Cerrado", "Closed", "Fermé", "Chiuso", "Geschlossen", "مغلق"]],
  ["komunak", "KOMUNAK", "info", "🚻", ["Aseos", "Toilets", "Toilettes", "Bagni", "Toiletten", "دورات المياه"]],
  ["bultza", "BULTZA", "door", "", ["Empujar", "Push", "Poussez", "Spingere", "Drücken", "ادفع"]],
  ["tira", "TIRA", "door", "", ["Tirar", "Pull", "Tirez", "Tirare", "Ziehen", "اسحب"]],
  ["erretzea-debekatuta", "ERRETZEA DEBEKATUTA", "ban", "🚭", ["Prohibido fumar", "No smoking", "Interdit de fumer", "Vietato fumare", "Rauchen verboten", "ممنوع التدخين"]],
  ["kontuz", "KONTUZ!", "warn", "⚠️", ["¡Cuidado!", "Caution!", "Attention !", "Attenzione!", "Vorsicht!", "احذر!"]],
  ["arriskua", "ARRISKUA", "warn", "⚡", ["Peligro", "Danger", "Danger", "Pericolo", "Gefahr", "خطر"]],
  ["informazioa", "INFORMAZIOA", "info", "ℹ️", ["Información", "Information", "Informations", "Informazioni", "Information", "معلومات"]],
  ["autobus-geltokia", "AUTOBUS GELTOKIA", "info", "🚌", ["Parada de autobús", "Bus stop", "Arrêt de bus", "Fermata dell'autobus", "Bushaltestelle", "موقف الحافلات"]],
  ["udaletxea", "UDALETXEA", "place", "🏛️", ["Ayuntamiento", "Town hall", "Mairie", "Municipio", "Rathaus", "مبنى البلدية"]],
  ["erdigunea", "ERDIGUNEA", "place", "📍", ["Centro (de la ciudad)", "City centre", "Centre-ville", "Centro città", "Stadtzentrum", "وسط المدينة"]],
  ["hondartza", "HONDARTZA", "place", "🏖️", ["Playa", "Beach", "Plage", "Spiaggia", "Strand", "الشاطئ"]],
  ["ospitalea", "OSPITALEA", "place", "🏥", ["Hospital", "Hospital", "Hôpital", "Ospedale", "Krankenhaus", "المستشفى"]],
  ["farmazia", "FARMAZIA", "shop", "⚕️", ["Farmacia", "Pharmacy", "Pharmacie", "Farmacia", "Apotheke", "صيدلية"]],
  ["larrialdiak", "LARRIALDIAK", "ban", "🚑", ["Urgencias", "Emergency department", "Urgences", "Pronto soccorso", "Notaufnahme", "الطوارئ"]],
  ["aparkalekua", "APARKALEKUA", "info", "🅿️", ["Aparcamiento", "Car park", "Parking", "Parcheggio", "Parkplatz", "موقف السيارات"]],
  ["ordutegia", "ORDUTEGIA", "shop", "🕘", ["Horario", "Opening hours", "Horaires", "Orari", "Öffnungszeiten", "مواعيد العمل"]],
  ["salgai", "SALGAI", "sale", "", ["Se vende", "For sale", "À vendre", "Vendesi", "Zu verkaufen", "للبيع"]],
  ["alokairuan", "ALOKAIRUAN", "sale", "", ["Se alquila", "For rent", "À louer", "Affittasi", "Zu vermieten", "للإيجار"]],
  ["doan", "DOAN", "shop", "🎁", ["Gratis", "Free", "Gratuit", "Gratis", "Kostenlos", "مجانًا"]],
  ["ongi-etorri", "ONGI ETORRI", "place", "👋", ["Bienvenidos", "Welcome", "Bienvenue", "Benvenuti", "Willkommen", "أهلًا وسهلًا"]],
  ["igogailua", "IGOGAILUA", "info", "🛗", ["Ascensor", "Lift", "Ascenseur", "Ascensore", "Aufzug", "مصعد"]],
  ["eskailerak", "ESKAILERAK", "info", "🪜", ["Escaleras", "Stairs", "Escaliers", "Scale", "Treppe", "السلالم"]],
  ["okindegia", "OKINDEGIA", "shop", "🥖", ["Panadería", "Bakery", "Boulangerie", "Panetteria", "Bäckerei", "مخبز"]],
  ["jatetxea", "JATETXEA", "shop", "🍽️", ["Restaurante", "Restaurant", "Restaurant", "Ristorante", "Restaurant", "مطعم"]],
  ["liburutegia", "LIBURUTEGIA", "place", "📚", ["Biblioteca", "Library", "Bibliothèque", "Biblioteca", "Bibliothek", "مكتبة"]],
  ["kale-nagusia", "KALE NAGUSIA", "street", "", ["Calle Mayor", "Main Street", "Grand-Rue", "Via principale", "Hauptstraße", "الشارع الرئيسي"]],
  ["txarteldegia", "TXARTELDEGIA", "info", "🎫", ["Taquilla", "Ticket office", "Guichet", "Biglietteria", "Fahrkartenschalter", "شباك التذاكر"]],
  ["beherapenak", "BEHERAPENAK", "sale", "%", ["Rebajas", "Sale", "Soldes", "Saldi", "Schlussverkauf", "تخفيضات"]],
  ["ez-pasatu", "EZ PASATU", "ban", "⛔", ["No pasar", "No entry", "Défense d'entrer", "Vietato l'accesso", "Kein Zutritt", "ممنوع الدخول"]],
  ["zoru-bustia", "ZORU BUSTIA", "warn", "💧", ["Suelo mojado", "Wet floor", "Sol mouillé", "Pavimento bagnato", "Nasser Boden", "أرضية مبللة"]]
].map(([id, eu, k, i, t]) => ({ id, eu, k, i, t: { es: t[0], en: t[1], fr: t[2], it: t[3], de: t[4], ar: t[5] } }));

/* «¿Sabías que…?» al terminar una partida de carteles, en cada idioma. */
window.DANOK_STREET_FACTS = {
  es: [
    "*Irteera* (salida) viene de *irten* (salir), y *sarrera* (entrada), de *sartu* (entrar): la terminación *-era* convierte el verbo en «la acción de».",
    "*Liburutegia*, *okindegia*, *txarteldegia*… La terminación *-tegi* (o *-degi*) significa «lugar de»: el de los libros (*liburu*), el del panadero (*okin*), el de los billetes (*txartel*).",
    "*Udaletxea* es *udal* (municipio) + *etxea* (casa): la casa del municipio. Y *jatetxea* sale de *jan* (comer) + *etxea*: la casa donde se come.",
    "*Aparkalekua* lleva *leku* (lugar): el lugar para aparcar. Con *leku* se forman muchas palabras, como *bizilekua*, el lugar donde vives.",
    "El euskera se escribe casi como se pronuncia: cada letra suena siempre igual. Si sabes leer un cartel, ya sabes decirlo en voz alta."
  ],
  en: [
    "*Irteera* (exit) comes from *irten* (to go out), and *sarrera* (entrance) from *sartu* (to go in): the ending *-era* turns the verb into “the act of”.",
    "*Liburutegia*, *okindegia*, *txarteldegia*… The ending *-tegi* (or *-degi*) means “place of”: of books (*liburu*), of the baker (*okin*), of tickets (*txartel*).",
    "*Udaletxea* is *udal* (municipality) + *etxea* (house): the town's house. And *jatetxea* comes from *jan* (to eat) + *etxea*: the house where you eat.",
    "*Aparkalekua* contains *leku* (place): the place to park. Lots of words are built with *leku*, like *bizilekua*, the place where you live.",
    "Basque is written almost the way it sounds: each letter always sounds the same. If you can read a sign, you can already say it out loud."
  ],
  fr: [
    "*Irteera* (sortie) vient de *irten* (sortir), et *sarrera* (entrée) de *sartu* (entrer) : la terminaison *-era* transforme le verbe en « l'action de ».",
    "*Liburutegia*, *okindegia*, *txarteldegia*… La terminaison *-tegi* (ou *-degi*) veut dire « lieu de » : des livres (*liburu*), du boulanger (*okin*), des billets (*txartel*).",
    "*Udaletxea*, c'est *udal* (commune) + *etxea* (maison) : la maison de la commune. Et *jatetxea* vient de *jan* (manger) + *etxea* : la maison où l'on mange.",
    "*Aparkalekua* contient *leku* (lieu) : le lieu pour se garer. Beaucoup de mots se forment avec *leku*, comme *bizilekua*, le lieu où l'on vit.",
    "Le basque s'écrit presque comme il se prononce : chaque lettre se lit toujours pareil. Si tu sais lire un panneau, tu sais déjà le dire à voix haute."
  ],
  it: [
    "*Irteera* (uscita) viene da *irten* (uscire), e *sarrera* (entrata) da *sartu* (entrare): la desinenza *-era* trasforma il verbo in «l'azione di».",
    "*Liburutegia*, *okindegia*, *txarteldegia*… La desinenza *-tegi* (o *-degi*) significa «luogo di»: dei libri (*liburu*), del fornaio (*okin*), dei biglietti (*txartel*).",
    "*Udaletxea* è *udal* (comune) + *etxea* (casa): la casa del comune. E *jatetxea* viene da *jan* (mangiare) + *etxea*: la casa dove si mangia.",
    "*Aparkalekua* contiene *leku* (luogo): il luogo per parcheggiare. Con *leku* si formano molte parole, come *bizilekua*, il luogo dove vivi.",
    "Il basco si scrive quasi come si pronuncia: ogni lettera suona sempre allo stesso modo. Se sai leggere un cartello, sai già dirlo ad alta voce."
  ],
  de: [
    "*Irteera* (Ausgang) kommt von *irten* (hinausgehen) und *sarrera* (Eingang) von *sartu* (hineingehen): Die Endung *-era* macht aus dem Verb „das Tun“.",
    "*Liburutegia*, *okindegia*, *txarteldegia*… Die Endung *-tegi* (oder *-degi*) bedeutet „Ort für“: für Bücher (*liburu*), für den Bäcker (*okin*), für Fahrkarten (*txartel*).",
    "*Udaletxea* ist *udal* (Gemeinde) + *etxea* (Haus): das Haus der Gemeinde. Und *jatetxea* kommt von *jan* (essen) + *etxea*: das Haus, in dem man isst.",
    "In *aparkalekua* steckt *leku* (Ort): der Ort zum Parken. Mit *leku* werden viele Wörter gebildet, etwa *bizilekua*, der Ort, an dem man wohnt.",
    "Baskisch schreibt man fast so, wie man es spricht: Jeder Buchstabe klingt immer gleich. Wer ein Schild lesen kann, kann es auch laut sagen."
  ],
  ar: [
    "كلمة *Irteera* (مخرج) مشتقة من *irten* (يخرج)، و*sarrera* (مدخل) من *sartu* (يدخل): اللاحقة *-era* تجعل الفعل بمعنى «فعل الشيء».",
    "*Liburutegia* و*okindegia* و*txarteldegia*… اللاحقة *-tegi* (أو *-degi*) تعني «مكان»: مكان الكتب (*liburu*)، ومكان الخبّاز (*okin*)، ومكان التذاكر (*txartel*).",
    "*Udaletxea* هي *udal* (البلدية) + *etxea* (بيت): بيت البلدية. و*jatetxea* من *jan* (يأكل) + *etxea*: البيت الذي يُؤكل فيه.",
    "في *aparkalekua* نجد *leku* (مكان): مكان ركن السيارة. وتُبنى كلمات كثيرة بـ*leku*، مثل *bizilekua*، أي المكان الذي تسكن فيه.",
    "تُكتب الباسكية تقريبًا كما تُنطق: كل حرف له صوت واحد دائمًا. إذا عرفت قراءة لافتة، فأنت تعرف كيف تنطقها."
  ]
};
