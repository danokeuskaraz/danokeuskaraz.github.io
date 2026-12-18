/* Gramatika-txokoa: trucos de gramática cortos (Material extra).
 *
 * - id: nunca cambiar ni reutilizar (el progreso se guarda como «gr:<id>»).
 * - after: unidad que hay que terminar para que se abra.
 * - t / body: título y explicación (texto propio; nada copiado de las gramáticas).
 *   En los 6 idiomas (es, en, fr, it, de, ar); si falta uno, sale en castellano.
 * - see: frases del curso que se enseñan de ejemplo (con su audio y traducción).
 * - ex: ejercicios de elegir entre dos formas.
 *   { k: id de una frase del curso, a: la forma buena (tal cual sale en la frase), b: la otra }
 *   { eu, es: { es, en, … }, a, b }: frase propia de la píldora (lleva audio propio en audio/tts).
 */
window.DANOK_GRAMATIKA = [
  {
    id: "da-dago", after: "u5", eu: "Da ala dago?",
    t: { es: "Ser o estar", en: "“To be”: two verbs", fr: "« Être » : deux verbes", it: "Essere e stare", de: "Zweimal „sein“", ar: "فعلان لمعنى «كان»" },
    body: { es: `Las dos son «ser/estar», pero no valen para lo mismo:
- ***izan*** (*naiz, zara, da…*): **qué o cómo es** algo o alguien: nombre, origen, profesión, carácter.
- ***egon*** (*nago, zaude, dago…*): **dónde está** y **cómo está ahora**.
Truco: si en castellano dices «es», casi siempre ***da***; si dices «está», ***dago***.`,
      en: "Both mean “to be”, but they are not used for the same thing:\n- ***izan*** (*naiz, zara, da…*): **what or how** something or someone **is**: name, origin, job, character.\n- ***egon*** (*nago, zaude, dago…*): **where** it is and **how it is right now**.\nTip: “is (by nature)” → ***da***; “is (right now / located)” → ***dago***.",
      fr: "Les deux veulent dire « être », mais pas pour la même chose :\n- ***izan*** (*naiz, zara, da…*) : **ce qu’est** ou **comment est** quelque chose ou quelqu’un : nom, origine, métier, caractère.\n- ***egon*** (*nago, zaude, dago…*) : **où** il se trouve et **comment il est en ce moment**.\nAstuce : « il est (de nature) » → ***da*** ; « il se trouve / il est en ce moment » → ***dago***.",
      it: "Tutte e due significano «essere», ma non si usano per la stessa cosa:\n- ***izan*** (*naiz, zara, da…*): **che cosa è** o **com’è** qualcosa o qualcuno: nome, origine, lavoro, carattere.\n- ***egon*** (*nago, zaude, dago…*): **dove sta** e **come sta adesso**.\nTrucco: «è (di natura)» → ***da***; «sta / si trova» → ***dago***.",
      de: "Beide heißen „sein“, aber nicht für dasselbe:\n- ***izan*** (*naiz, zara, da…*): **was** oder **wie** etwas oder jemand **ist**: Name, Herkunft, Beruf, Charakter.\n- ***egon*** (*nago, zaude, dago…*): **wo** es ist und **wie es gerade ist**.\nTipp: „ist (von Natur aus)“ → ***da***; „ist gerade / befindet sich“ → ***dago***.",
      ar: "كلاهما يعني «يكون»، لكن ليس للشيء نفسه:\n- ***izan*** (*naiz, zara, da…*): **ما هو** الشيء أو الشخص **وكيف هو**: الاسم، الأصل، المهنة، الطبع.\n- ***egon*** (*nago, zaude, dago…*): **أين يوجد** و**كيف حاله الآن**.\nحيلة: صفة دائمة → ***da***؛ مكان أو حال مؤقتة → ***dago***." },
    see: ["u2l2:s4", "u5l2:s2"],
    ex: [{ k: "u2l2:s4", a: "da", b: "dago" }, { k: "u5l2:s2", a: "dago", b: "da" }, { k: "u4l1:s5", a: "da", b: "dago" }, { k: "u5l4:s3", a: "dago", b: "da" }, { k: "u5l3:s5", a: "dago", b: "da" }]
  },
  {
    id: "ni-nik", after: "u6", eu: "Ni ala nik?",
    t: { es: "La -k del sujeto", en: "The subject’s -k", fr: "Le -k du sujet", it: "La -k del soggetto", de: "Das -k des Subjekts", ar: "حرف -k في الفاعل" },
    body: { es: `Mira el verbo que acompaña:
- Con ***naiz, nago, zara…*** el sujeto va tal cual: ***ni, zu***.
- Con ***dut, duzu…*** (*nahi dut, ikasten dut*) el sujeto lleva **-k**: ***nik, zuk***, *Mikel**ek***.
Truco: ***dut*** → ***nik***; ***naiz*** → ***ni***.`,
      en: "Look at the verb that goes with it:\n- With ***naiz, nago, zara…*** the subject stays as it is: ***ni, zu***.\n- With ***dut, duzu…*** (*nahi dut, ikasten dut*) the subject takes **-k**: ***nik, zuk***, *Mikel**ek***.\nTip: ***dut*** → ***nik***; ***naiz*** → ***ni***.",
      fr: "Regarde le verbe qui l’accompagne :\n- Avec ***naiz, nago, zara…*** le sujet reste tel quel : ***ni, zu***.\n- Avec ***dut, duzu…*** (*nahi dut, ikasten dut*) le sujet prend **-k** : ***nik, zuk***, *Mikel**ek***.\nAstuce : ***dut*** → ***nik*** ; ***naiz*** → ***ni***.",
      it: "Guarda il verbo che lo accompagna:\n- Con ***naiz, nago, zara…*** il soggetto resta così: ***ni, zu***.\n- Con ***dut, duzu…*** (*nahi dut, ikasten dut*) il soggetto prende **-k**: ***nik, zuk***, *Mikel**ek***.\nTrucco: ***dut*** → ***nik***; ***naiz*** → ***ni***.",
      de: "Schau auf das Verb daneben:\n- Mit ***naiz, nago, zara…*** bleibt das Subjekt, wie es ist: ***ni, zu***.\n- Mit ***dut, duzu…*** (*nahi dut, ikasten dut*) bekommt das Subjekt **-k**: ***nik, zuk***, *Mikel**ek***.\nTipp: ***dut*** → ***nik***; ***naiz*** → ***ni***.",
      ar: "انظر إلى الفعل المرافق:\n- مع ***naiz, nago, zara…*** يبقى الفاعل كما هو: ***ni, zu***.\n- مع ***dut, duzu…*** (*nahi dut, ikasten dut*) يأخذ الفاعل **-k**: ***nik, zuk***، *Mikel**ek***.\nحيلة: ***dut*** ← ***nik***؛ ***naiz*** ← ***ni***." },
    see: ["u2l1:s4", "u6l3:s1"],
    ex: [{ k: "u2l1:s4", a: "Ni", b: "Nik" }, { k: "u6l3:s1", a: "Nik", b: "Ni" }, { k: "u5l1:s3", a: "Ni", b: "Nik" }, { k: "u6l3:s2", a: "Zuk", b: "Zu" }, { k: "u2l1:s3", a: "zu", b: "zuk" }]
  },
  {
    id: "dut-ditut", after: "u10", eu: "Dut ala ditut?",
    t: { es: "Una cosa o varias", en: "One thing or several", fr: "Une chose ou plusieurs", it: "Una cosa o più cose", de: "Eins oder mehrere", ar: "شيء واحد أو عدة أشياء" },
    body: { es: `El verbo cuenta **lo que tienes, quieres o te gusta**:
- Una cosa → ***dut***; varias → ***ditut*** (*Bi neba **ditut***).
- Igual con «gustar»: una cosa → ***zait***; varias → ***zaizkit***.
Ojo: con números la palabra no lleva *-ak* (*hogei urte*), pero el verbo va en plural (*ditut*).`,
      en: "The verb counts **what you have, want or like**:\n- One thing → ***dut***; several → ***ditut*** (*Bi neba **ditut***).\n- The same with “to like”: one thing → ***zait***; several → ***zaizkit***.\nNote: after numbers the word has no *-ak* (*hogei urte*), but the verb is still plural (*ditut*).",
      fr: "Le verbe compte **ce que tu as, veux ou aimes** :\n- Une chose → ***dut*** ; plusieurs → ***ditut*** (*Bi neba **ditut***).\n- Pareil avec « plaire » : une chose → ***zait*** ; plusieurs → ***zaizkit***.\nAttention : après un nombre, le mot ne prend pas *-ak* (*hogei urte*), mais le verbe est au pluriel (*ditut*).",
      it: "Il verbo conta **quello che hai, vuoi o ti piace**:\n- Una cosa → ***dut***; più cose → ***ditut*** (*Bi neba **ditut***).\n- Lo stesso con «piacere»: una cosa → ***zait***; più cose → ***zaizkit***.\nAttenzione: dopo un numero la parola non prende *-ak* (*hogei urte*), ma il verbo va al plurale (*ditut*).",
      de: "Das Verb zählt mit, **was du hast, willst oder magst**:\n- Eine Sache → ***dut***; mehrere → ***ditut*** (*Bi neba **ditut***).\n- Genauso bei „gefallen“: eine Sache → ***zait***; mehrere → ***zaizkit***.\nAchtung: Nach Zahlen hat das Wort kein *-ak* (*hogei urte*), das Verb steht aber im Plural (*ditut*).",
      ar: "الفعل يعدّ **ما تملكه أو تريده أو يعجبك**:\n- شيء واحد ← ***dut***؛ عدة أشياء ← ***ditut*** (*Bi neba **ditut***).\n- وكذلك مع «يعجبني»: شيء واحد ← ***zait***؛ عدة أشياء ← ***zaizkit***.\nانتبه: بعد الأعداد لا تأخذ الكلمة *-ak* (*hogei urte*)، لكن الفعل يبقى بصيغة الجمع (*ditut*)." },
    see: ["u4l2:s4", "u10l2:s2"],
    ex: [{ k: "u3l4:s3", a: "ditut", b: "dut" }, { k: "u6l1:s1", a: "dut", b: "ditut" }, { k: "u4l2:s4", a: "ditut", b: "dut" }, { k: "u10l1:s1", a: "zait", b: "zaizkit" }, { k: "u10l2:s2", a: "zaizkit", b: "zait" }]
  },
  {
    id: "rik", after: "u11", eu: "Ez dago ogirik",
    t: { es: "La -rik con «no»", en: "-rik with “no”", fr: "Le -rik avec « ne… pas »", it: "La -rik con «non»", de: "-rik bei „kein“", ar: "اللاحقة -rik مع النفي" },
    body: { es: `Para decir «no hay» o «no tengo», la palabra cambia la *-a* por ***-rik***:
- *ogia* → *ez dago **ogirik***
- *ura* → *ez dago **urik***
- *esnea* → *ez dago **esnerik***
Si la palabra acaba en consonante, ***-ik***.`,
      en: "To say “there isn’t any” or “I don’t have any”, the word swaps its *-a* for ***-rik***:\n- *ogia* → *ez dago **ogirik***\n- *ura* → *ez dago **urik***\n- *esnea* → *ez dago **esnerik***\nIf the word ends in a consonant, ***-ik***.",
      fr: "Pour dire « il n’y a pas de » ou « je n’ai pas de », le mot remplace son *-a* par ***-rik*** :\n- *ogia* → *ez dago **ogirik***\n- *ura* → *ez dago **urik***\n- *esnea* → *ez dago **esnerik***\nSi le mot finit par une consonne : ***-ik***.",
      it: "Per dire «non c’è» o «non ho», la parola cambia la *-a* in ***-rik***:\n- *ogia* → *ez dago **ogirik***\n- *ura* → *ez dago **urik***\n- *esnea* → *ez dago **esnerik***\nSe la parola finisce in consonante: ***-ik***.",
      de: "Für „es gibt kein …“ oder „ich habe kein …“ tauscht das Wort sein *-a* gegen ***-rik***:\n- *ogia* → *ez dago **ogirik***\n- *ura* → *ez dago **urik***\n- *esnea* → *ez dago **esnerik***\nEndet das Wort auf einen Konsonanten: ***-ik***.",
      ar: "لقول «لا يوجد» أو «ليس عندي»، تستبدل الكلمة *-a* بـ ***-rik***:\n- *ogia* ← *ez dago **ogirik***\n- *ura* ← *ez dago **urik***\n- *esnea* ← *ez dago **esnerik***\nإذا انتهت الكلمة بحرف ساكن: ***-ik***." },
    see: ["u11l3:s1", "u11l3:s5"],
    ex: [{ k: "u11l3:s1", a: "ogirik", b: "ogia" }, { k: "u11l3:s2", a: "esnerik", b: "esnea" }, { k: "u11l3:s3", a: "urik", b: "ura" }, { k: "u11l3:s5", a: "gazta", b: "gaztarik" }]
  },
  {
    id: "ala-edo", after: "u12", eu: "Ala ala edo?",
    t: { es: "«O» para elegir o para enumerar", en: "“Or” to choose or to list", fr: "« Ou » pour choisir ou énumérer", it: "«O» per scegliere o elencare", de: "„Oder“ zum Wählen oder Aufzählen", ar: "«أو» للاختيار أو للتعداد" },
    body: { es: `«O» tiene dos formas:
- En una **pregunta para elegir** una cosa: ***ala*** (*Hau **ala** hori?*). En la calle también se oye *edo*, y Danok acepta las dos.
- En una **frase normal**: ***edo*** (*Ura **edo** zukua nahi dut*).`,
      en: "“Or” has two forms:\n- In a **question where you pick one**: ***ala*** (*Hau **ala** hori?*). In the street you also hear *edo*, and Danok accepts both.\n- In an **ordinary sentence**: ***edo*** (*Ura **edo** zukua nahi dut*).",
      fr: "« Ou » a deux formes :\n- Dans une **question où l’on choisit** : ***ala*** (*Hau **ala** hori?*). Dans la rue on entend aussi *edo*, et Danok accepte les deux.\n- Dans une **phrase normale** : ***edo*** (*Ura **edo** zukua nahi dut*).",
      it: "«O» ha due forme:\n- In una **domanda per scegliere**: ***ala*** (*Hau **ala** hori?*). Per strada si sente anche *edo*, e Danok le accetta tutte e due.\n- In una **frase normale**: ***edo*** (*Ura **edo** zukua nahi dut*).",
      de: "„Oder“ hat zwei Formen:\n- In einer **Frage, bei der man wählt**: ***ala*** (*Hau **ala** hori?*). Auf der Straße hört man auch *edo*; Danok akzeptiert beide.\n- In einem **normalen Satz**: ***edo*** (*Ura **edo** zukua nahi dut*).",
      ar: "لـ«أو» شكلان:\n- في **سؤال للاختيار** بين شيئين: ***ala*** (*Hau **ala** hori?*). في الشارع يُسمع أيضًا *edo*، ويقبل Danok الاثنين.\n- في **جملة عادية**: ***edo*** (*Ura **edo** zukua nahi dut*)." },
    see: ["u6l3:s4", "u12l3:s2"],
    ex: [{ eu: "Ura edo zukua nahi dut.", es: { es: "Quiero agua o zumo.", en: "I want water or juice.", fr: "Je veux de l’eau ou du jus.", it: "Voglio acqua o succo.", de: "Ich möchte Wasser oder Saft.", ar: "أريد ماءً أو عصيرًا." }, a: "edo", b: "ala" }]
  },
  {
    id: "hau-hori-hura", after: "u12", eu: "Hau, hori, hura",
    t: { es: "Cerca, medio, lejos", en: "Near, middle, far", fr: "Près, entre les deux, loin", it: "Vicino, medio, lontano", de: "Nah, mittel, fern", ar: "قريب، متوسط، بعيد" },
    body: { es: `- ***hau*** = esto, este (cerca de mí)
- ***hori*** = eso, ese (cerca de ti)
- ***hura*** = aquello, aquel; también «él, ella» (lejos)
En plural: ***hauek, horiek, haiek***. Van **detrás** del nombre: *jaka **hau***, *kamiseta **hori***.`,
      en: "- ***hau*** = this (near me)\n- ***hori*** = that (near you)\n- ***hura*** = that over there; also “he, she” (far)\nPlural: ***hauek, horiek, haiek***. They go **after** the noun: *jaka **hau***, *kamiseta **hori***.",
      fr: "- ***hau*** = ceci, ce… (près de moi)\n- ***hori*** = cela, ce… (près de toi)\n- ***hura*** = ce… là-bas ; aussi « il, elle » (loin)\nPluriel : ***hauek, horiek, haiek***. Ils se placent **après** le nom : *jaka **hau***, *kamiseta **hori***.",
      it: "- ***hau*** = questo (vicino a me)\n- ***hori*** = codesto, quello (vicino a te)\n- ***hura*** = quello laggiù; anche «lui, lei» (lontano)\nPlurale: ***hauek, horiek, haiek***. Vanno **dopo** il nome: *jaka **hau***, *kamiseta **hori***.",
      de: "- ***hau*** = dies (bei mir)\n- ***hori*** = das (bei dir)\n- ***hura*** = jenes dort; auch „er, sie“ (weit weg)\nPlural: ***hauek, horiek, haiek***. Sie stehen **nach** dem Nomen: *jaka **hau***, *kamiseta **hori***.",
      ar: "- ***hau*** = هذا (قريب مني)\n- ***hori*** = ذاك (قريب منك)\n- ***hura*** = ذلك هناك؛ وأيضًا «هو، هي» (بعيد)\nالجمع: ***hauek, horiek, haiek***. تأتي **بعد** الاسم: *jaka **hau***، *kamiseta **hori***." },
    see: ["u12l3:s1", "u12l2:s2"],
    ex: [{ k: "u4l1:s1", a: "Hau", b: "Hauek" }, { k: "u12l3:s1", a: "hori", b: "horiek" }, { k: "u12l2:s2", a: "hauek", b: "hau" }, { k: "u2l2:s5", a: "Hura", b: "Hau" }]
  },
  {
    id: "lekuak", after: "u13", eu: "Bilbon, Bilbora, Bilbotik, Bilbokoa",
    t: { es: "Dónde, adónde, de dónde", en: "Where, where to, where from", fr: "Où, vers où, d’où", it: "Dove, verso dove, da dove", de: "Wo, wohin, woher", ar: "أين، إلى أين، من أين" },
    body: { es: `Cuatro preguntas, cuatro terminaciones:
- *Non?* (dónde) → ***-n***: *Bilbo**n***, *Donostia**n***
- *Nora?* (adónde) → ***-ra***: *Bilbo**ra***, *Gasteiz**era***
- *Nondik?* (de dónde vienes) → ***-tik***: *Bilbo**tik***, *Gasteiz**tik***
- *Nongoa?* (de dónde eres) → ***-koa***: *Bilbo**koa***, *Gasteiz**koa***`,
      en: "Four questions, four endings:\n- *Non?* (where) → ***-n***: *Bilbo**n***, *Donostia**n***\n- *Nora?* (where to) → ***-ra***: *Bilbo**ra***, *Gasteiz**era***\n- *Nondik?* (where you come from) → ***-tik***: *Bilbo**tik***, *Gasteiz**tik***\n- *Nongoa?* (where you are from) → ***-koa***: *Bilbo**koa***, *Gasteiz**koa***",
      fr: "Quatre questions, quatre terminaisons :\n- *Non?* (où) → ***-n*** : *Bilbo**n***, *Donostia**n***\n- *Nora?* (vers où) → ***-ra*** : *Bilbo**ra***, *Gasteiz**era***\n- *Nondik?* (d’où tu viens) → ***-tik*** : *Bilbo**tik***, *Gasteiz**tik***\n- *Nongoa?* (d’où tu es) → ***-koa*** : *Bilbo**koa***, *Gasteiz**koa***",
      it: "Quattro domande, quattro desinenze:\n- *Non?* (dove) → ***-n***: *Bilbo**n***, *Donostia**n***\n- *Nora?* (verso dove) → ***-ra***: *Bilbo**ra***, *Gasteiz**era***\n- *Nondik?* (da dove vieni) → ***-tik***: *Bilbo**tik***, *Gasteiz**tik***\n- *Nongoa?* (di dove sei) → ***-koa***: *Bilbo**koa***, *Gasteiz**koa***",
      de: "Vier Fragen, vier Endungen:\n- *Non?* (wo) → ***-n***: *Bilbo**n***, *Donostia**n***\n- *Nora?* (wohin) → ***-ra***: *Bilbo**ra***, *Gasteiz**era***\n- *Nondik?* (woher du kommst) → ***-tik***: *Bilbo**tik***, *Gasteiz**tik***\n- *Nongoa?* (woher du stammst) → ***-koa***: *Bilbo**koa***, *Gasteiz**koa***",
      ar: "أربعة أسئلة وأربع نهايات:\n- *Non?* (أين) ← ***-n***: *Bilbo**n***، *Donostia**n***\n- *Nora?* (إلى أين) ← ***-ra***: *Bilbo**ra***، *Gasteiz**era***\n- *Nondik?* (من أين أتيت) ← ***-tik***: *Bilbo**tik***، *Gasteiz**tik***\n- *Nongoa?* (من أين أنت) ← ***-koa***: *Bilbo**koa***، *Gasteiz**koa***" },
    see: ["u5l3:s1", "u2l3:s2"],
    ex: [{ k: "u5l3:s1", a: "Bilbon", b: "Bilbora" }, { k: "u13l1:s2", a: "Bilbora", b: "Bilbon" }, { k: "u13l2:s3", a: "Bilbotik", b: "Bilbokoa" }, { k: "u2l3:s2", a: "Bilbokoa", b: "Bilbotik" }, { k: "u13l2:s4", a: "Gasteiztik", b: "Gasteizen" }]
  },
  {
    id: "galdegaia", after: "u14", eu: "Aditzaren aurrean",
    t: { es: "Lo importante, delante del verbo", en: "The key word goes before the verb", fr: "L’important, devant le verbe", it: "L’importante, prima del verbo", de: "Das Wichtige vor das Verb", ar: "المهمّ قبل الفعل" },
    body: { es: `En euskera, lo que respondes (o lo que preguntas) va **justo delante del verbo**:
- *Non bizi zara?* → ***Bilbon** bizi naiz.*
- *Zer nahi duzu?* → ***Kafea** nahi dut.*
- *Nora zoaz?* → ***Etxera** noa.*
Con ***ez***, el verbo se adelanta: *Ez **nago** etxean, kalean nago.*`,
      en: "In Basque, what you answer (or ask about) goes **right before the verb**:\n- *Non bizi zara?* → ***Bilbon** bizi naiz.*\n- *Zer nahi duzu?* → ***Kafea** nahi dut.*\n- *Nora zoaz?* → ***Etxera** noa.*\nWith ***ez***, the verb moves forward: *Ez **nago** etxean, kalean nago.*",
      fr: "En basque, ce que tu réponds (ou ce que tu demandes) se place **juste devant le verbe** :\n- *Non bizi zara?* → ***Bilbon** bizi naiz.*\n- *Zer nahi duzu?* → ***Kafea** nahi dut.*\n- *Nora zoaz?* → ***Etxera** noa.*\nAvec ***ez***, le verbe passe devant : *Ez **nago** etxean, kalean nago.*",
      it: "In basco quello che rispondi (o che chiedi) va **subito prima del verbo**:\n- *Non bizi zara?* → ***Bilbon** bizi naiz.*\n- *Zer nahi duzu?* → ***Kafea** nahi dut.*\n- *Nora zoaz?* → ***Etxera** noa.*\nCon ***ez***, il verbo si sposta avanti: *Ez **nago** etxean, kalean nago.*",
      de: "Im Baskischen steht das, was du antwortest (oder erfragst), **direkt vor dem Verb**:\n- *Non bizi zara?* → ***Bilbon** bizi naiz.*\n- *Zer nahi duzu?* → ***Kafea** nahi dut.*\n- *Nora zoaz?* → ***Etxera** noa.*\nMit ***ez*** rückt das Verb nach vorn: *Ez **nago** etxean, kalean nago.*",
      ar: "في الباسكية، ما تجيب به (أو ما تسأل عنه) يأتي **مباشرة قبل الفعل**:\n- *Non bizi zara?* ← ***Bilbon** bizi naiz.*\n- *Zer nahi duzu?* ← ***Kafea** nahi dut.*\n- *Nora zoaz?* ← ***Etxera** noa.*\nمع ***ez*** يتقدّم الفعل: *Ez **nago** etxean, kalean nago.*" },
    see: ["u5l3:s1", "u6l1:s1", "u5l2:s5"],
    ex: []
  },
  {
    id: "denborak", after: "u16", eu: "Egiten, egin, egingo",
    t: { es: "Hago, he hecho, hice, haré", en: "I do, I’ve done, I did, I’ll do", fr: "Je fais, j’ai fait, je fis, je ferai", it: "Faccio, ho fatto, feci, farò", de: "Ich mache, habe gemacht, machte, werde machen", ar: "أفعل، فعلتُ اليوم، فعلتُ، سأفعل" },
    body: { es: `El mismo verbo en cuatro momentos:
- ***egiten dut***: lo hago normalmente (*egunero*)
- ***egin dut***: lo he hecho hoy (*gaur*)
- ***egin nuen***: lo hice (*atzo, iaz*)
- ***egingo dut***: lo haré (*bihar*)`,
      en: "The same verb at four moments:\n- ***egiten dut***: I usually do it (*egunero*)\n- ***egin dut***: I have done it today (*gaur*)\n- ***egin nuen***: I did it (*atzo, iaz*)\n- ***egingo dut***: I will do it (*bihar*)",
      fr: "Le même verbe à quatre moments :\n- ***egiten dut*** : je le fais d’habitude (*egunero*)\n- ***egin dut*** : je l’ai fait aujourd’hui (*gaur*)\n- ***egin nuen*** : je l’ai fait (hier, l’an dernier : *atzo, iaz*)\n- ***egingo dut*** : je le ferai (*bihar*)",
      it: "Lo stesso verbo in quattro momenti:\n- ***egiten dut***: lo faccio di solito (*egunero*)\n- ***egin dut***: l’ho fatto oggi (*gaur*)\n- ***egin nuen***: lo feci / l’ho fatto ieri (*atzo, iaz*)\n- ***egingo dut***: lo farò (*bihar*)",
      de: "Dasselbe Verb zu vier Zeitpunkten:\n- ***egiten dut***: ich mache es normalerweise (*egunero*)\n- ***egin dut***: ich habe es heute gemacht (*gaur*)\n- ***egin nuen***: ich machte es (*atzo, iaz*)\n- ***egingo dut***: ich werde es machen (*bihar*)",
      ar: "الفعل نفسه في أربعة أزمنة:\n- ***egiten dut***: أفعله عادةً (*egunero*)\n- ***egin dut***: فعلته اليوم (*gaur*)\n- ***egin nuen***: فعلته (*atzo, iaz*)\n- ***egingo dut***: سأفعله (*bihar*)" },
    see: ["u14l4:s1", "u15l1:s3"],
    ex: [{ k: "u14l4:s1", a: "egiten dut", b: "egin dut" }, { k: "u15l1:s3", a: "jan dut", b: "jango dut" }, { k: "u15l3:s2", a: "egin nuen", b: "egin dut" }, { k: "u16l1:s5", a: "egingo dut", b: "egin nuen" }]
  },
  {
    id: "ari", after: "u16", eu: "Ari naiz",
    t: { es: "Estar haciendo algo", en: "Doing something right now", fr: "Être en train de", it: "Stare facendo qualcosa", de: "Gerade etwas tun", ar: "أفعل الآن" },
    body: { es: `***Ari naiz*** = «estoy haciendo» ahora: *Ikasten **ari naiz*** (estoy aprendiendo).
Sin *ari* es lo de siempre: *Euskara ikasten **dut*** (estudio euskera).
Con el tiempo: *Euria **ari du*** (está lloviendo).`,
      en: "***Ari naiz*** = “I am doing” right now: *Ikasten **ari naiz*** (I’m learning).\nWithout *ari* it’s what you always do: *Euskara ikasten **dut*** (I study Basque).\nWith the weather: *Euria **ari du*** (it’s raining).",
      fr: "***Ari naiz*** = « je suis en train de » maintenant : *Ikasten **ari naiz*** (je suis en train d’apprendre).\nSans *ari*, c’est l’habitude : *Euskara ikasten **dut*** (j’étudie le basque).\nAvec la météo : *Euria **ari du*** (il pleut).",
      it: "***Ari naiz*** = «sto facendo» adesso: *Ikasten **ari naiz*** (sto imparando).\nSenza *ari* è l’abitudine: *Euskara ikasten **dut*** (studio basco).\nCon il tempo: *Euria **ari du*** (sta piovendo).",
      de: "***Ari naiz*** = „ich bin gerade dabei“: *Ikasten **ari naiz*** (ich lerne gerade).\nOhne *ari* ist es das Übliche: *Euskara ikasten **dut*** (ich lerne Baskisch).\nBeim Wetter: *Euria **ari du*** (es regnet gerade).",
      ar: "***Ari naiz*** = «أنا أفعل الآن»: *Ikasten **ari naiz*** (أنا أتعلّم الآن).\nبدون *ari* يكون عادةً: *Euskara ikasten **dut*** (أدرس الباسكية).\nمع الطقس: *Euria **ari du*** (إنها تمطر)." },
    see: ["u16l4:s3", "u7l4:s3"],
    ex: [{ k: "u16l4:s3", a: "ari naiz", b: "dut" }, { k: "u8l3:s2", a: "dut", b: "ari naiz" }]
  },
  {
    id: "modalak", after: "u21", eu: "Nahi, behar, ezin",
    t: { es: "Querer, tener que, no poder", en: "Want, have to, can’t", fr: "Vouloir, devoir, ne pas pouvoir", it: "Volere, dovere, non potere", de: "Wollen, müssen, nicht können", ar: "أريد، يجب، لا أستطيع" },
    body: { es: `Van con ***dut, duzu…***:
- ***nahi dut*** = quiero
- ***behar dut*** = necesito, tengo que
- ***ezin dut*** = no puedo
- *…**dezakezu**?* = ¿puedes…?`,
      en: "They go with ***dut, duzu…***:\n- ***nahi dut*** = I want\n- ***behar dut*** = I need, I have to\n- ***ezin dut*** = I can’t\n- *…**dezakezu**?* = can you…?",
      fr: "Ils vont avec ***dut, duzu…*** :\n- ***nahi dut*** = je veux\n- ***behar dut*** = j’ai besoin, je dois\n- ***ezin dut*** = je ne peux pas\n- *…**dezakezu**?* = tu peux… ?",
      it: "Vanno con ***dut, duzu…***:\n- ***nahi dut*** = voglio\n- ***behar dut*** = ho bisogno, devo\n- ***ezin dut*** = non posso\n- *…**dezakezu**?* = puoi…?",
      de: "Sie stehen mit ***dut, duzu…***:\n- ***nahi dut*** = ich will\n- ***behar dut*** = ich brauche, ich muss\n- ***ezin dut*** = ich kann nicht\n- *…**dezakezu**?* = kannst du …?",
      ar: "تأتي مع ***dut, duzu…***:\n- ***nahi dut*** = أريد\n- ***behar dut*** = أحتاج، يجب عليّ\n- ***ezin dut*** = لا أستطيع\n- *…**dezakezu**?* = هل تستطيع…؟" },
    see: ["u6l1:s1", "u18l3:s1"],
    ex: [{ k: "u6l1:s1", a: "nahi", b: "behar" }, { k: "u20l4:s4", a: "behar", b: "nahi" }, { k: "u18l3:s1", a: "ezin", b: "nahi" }, { k: "u21l2:s3", a: "dezakezu", b: "nahi duzu" }]
  },
  {
    id: "gure-gurea", after: "u23", eu: "Gure ala gurea?",
    t: { es: "Con nombre o solo", en: "With a noun or on its own", fr: "Avec un nom ou seul", it: "Con il nome o da solo", de: "Mit Nomen oder allein", ar: "مع الاسم أو وحده" },
    body: { es: `- **Delante de un nombre**, sin *-a*: ***gure** etxea*, ***nire** liburua*.
- **Solo**, sin nombre detrás, con *-a*: *etxea **gurea** da*, *liburua **nirea** da*.
Igual con los nombres: *Mikel**en** autoa* / *autoa Mikel**ena** da*.`,
      en: "- **Before a noun**, no *-a*: ***gure** etxea*, ***nire** liburua*.\n- **On its own**, with nothing after it, with *-a*: *etxea **gurea** da*, *liburua **nirea** da*.\nThe same with names: *Mikel**en** autoa* / *autoa Mikel**ena** da*.",
      fr: "- **Devant un nom**, sans *-a* : ***gure** etxea*, ***nire** liburua*.\n- **Seul**, sans nom derrière, avec *-a* : *etxea **gurea** da*, *liburua **nirea** da*.\nPareil avec les prénoms : *Mikel**en** autoa* / *autoa Mikel**ena** da*.",
      it: "- **Davanti a un nome**, senza *-a*: ***gure** etxea*, ***nire** liburua*.\n- **Da solo**, senza nome dopo, con *-a*: *etxea **gurea** da*, *liburua **nirea** da*.\nLo stesso con i nomi propri: *Mikel**en** autoa* / *autoa Mikel**ena** da*.",
      de: "- **Vor einem Nomen**, ohne *-a*: ***gure** etxea*, ***nire** liburua*.\n- **Allein**, ohne Nomen dahinter, mit *-a*: *etxea **gurea** da*, *liburua **nirea** da*.\nGenauso bei Namen: *Mikel**en** autoa* / *autoa Mikel**ena** da*.",
      ar: "- **قبل الاسم**، بدون *-a*: ***gure** etxea*، ***nire** liburua*.\n- **وحده**، بلا اسم بعده، مع *-a*: *etxea **gurea** da*، *liburua **nirea** da*.\nوكذلك مع الأسماء: *Mikel**en** autoa* / *autoa Mikel**ena** da*." },
    see: ["u4l3:s1", "u23l2:s2"],
    ex: [{ k: "u4l3:s1", a: "Gure", b: "Gurea" }, { k: "u23l2:s2", a: "nirea", b: "nire" }, { k: "u23l2:s5", a: "gurea", b: "gure" }, { k: "u23l2:s3", a: "Mikelena", b: "Mikelen" }]
  },
  {
    id: "jolastu", after: "u23", eu: "Jolasten dut ala naiz?",
    t: { es: "Curiosidad: depende de la zona", en: "Fun fact: it depends on the area", fr: "Curiosité : ça dépend de la région", it: "Curiosità: dipende dalla zona", de: "Wusstest du? Es kommt auf die Gegend an", ar: "معلومة: يختلف حسب المنطقة" },
    body: { es: `Algunos verbos van con ***naiz*** en unas zonas y con ***dut*** en otras: *jolastu*, *bazkaldu*, *afaldu*…
Por eso Danok acepta *Lehengusuekin jolasten **dut*** y *jolasten **naiz***. Escucha las dos.`,
      en: "Some verbs go with ***naiz*** in some areas and with ***dut*** in others: *jolastu*, *bazkaldu*, *afaldu*…\nThat’s why Danok accepts both *Lehengusuekin jolasten **dut*** and *jolasten **naiz***. Listen to both.",
      fr: "Certains verbes se construisent avec ***naiz*** dans certaines régions et avec ***dut*** dans d’autres : *jolastu*, *bazkaldu*, *afaldu*…\nC’est pour ça que Danok accepte *Lehengusuekin jolasten **dut*** et *jolasten **naiz***. Écoute les deux.",
      it: "Alcuni verbi vanno con ***naiz*** in certe zone e con ***dut*** in altre: *jolastu*, *bazkaldu*, *afaldu*…\nPer questo Danok accetta *Lehengusuekin jolasten **dut*** e *jolasten **naiz***. Ascoltali tutti e due.",
      de: "Manche Verben stehen in einigen Gegenden mit ***naiz***, in anderen mit ***dut***: *jolastu*, *bazkaldu*, *afaldu*…\nDeshalb akzeptiert Danok *Lehengusuekin jolasten **dut*** und *jolasten **naiz***. Hör dir beide an.",
      ar: "بعض الأفعال تأتي مع ***naiz*** في مناطق ومع ***dut*** في مناطق أخرى: *jolastu*، *bazkaldu*، *afaldu*…\nلذلك يقبل Danok *Lehengusuekin jolasten **dut*** و*jolasten **naiz***. استمع إلى الاثنين." },
    see: ["u23l1:s4"],
    ex: []
  },
  {
    id: "konparatu", after: "u26", eu: "-ago … baino",
    t: { es: "Comparar", en: "Comparing", fr: "Comparer", it: "Fare confronti", de: "Vergleichen", ar: "المقارنة" },
    body: { es: `- «Más …»: ***-ago*** (*handi**ago**a*, *merke**ago**a*, *hotz**ago***).
- «Que …»: ***baino***, delante: *Gaur atzo **baino** hotzago dago*.
- «Mejor» no es *onago*: es ***hobea***.`,
      en: "- “More …”: ***-ago*** (*handi**ago**a*, *merke**ago**a*, *hotz**ago***).\n- “Than …”: ***baino***, in front: *Gaur atzo **baino** hotzago dago*.\n- “Better” is not *onago*: it is ***hobea***.",
      fr: "- « Plus … » : ***-ago*** (*handi**ago**a*, *merke**ago**a*, *hotz**ago***).\n- « Que … » : ***baino***, devant : *Gaur atzo **baino** hotzago dago*.\n- « Meilleur » ne se dit pas *onago* : c’est ***hobea***.",
      it: "- «Più …»: ***-ago*** (*handi**ago**a*, *merke**ago**a*, *hotz**ago***).\n- «Di / che …»: ***baino***, davanti: *Gaur atzo **baino** hotzago dago*.\n- «Migliore» non è *onago*: è ***hobea***.",
      de: "- „mehr …“, „-er“: ***-ago*** (*handi**ago**a*, *merke**ago**a*, *hotz**ago***).\n- „als …“: ***baino***, davor: *Gaur atzo **baino** hotzago dago*.\n- „Besser“ heißt nicht *onago*, sondern ***hobea***.",
      ar: "- «أكثر …»: ***-ago*** (*handi**ago**a*، *merke**ago**a*، *hotz**ago***).\n- «من …»: ***baino***، قبلها: *Gaur atzo **baino** hotzago dago*.\n- «أفضل» ليست *onago* بل ***hobea***." },
    see: ["u12l3:s3", "u26l3:s1"],
    ex: [{ k: "u12l3:s3", a: "handiagoa", b: "handia" }, { k: "u19l3:s4", a: "merkeagoa", b: "merkea" }, { k: "u26l3:s1", a: "baino", b: "bezala" }, { k: "u19l3:s5", a: "hobea", b: "onagoa" }]
  }
];
