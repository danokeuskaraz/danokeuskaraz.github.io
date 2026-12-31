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
    ex: [{ k: "u2l2:s4", a: "da", b: "dago" }, { k: "u5l2:s2", a: "dago", b: "da" }, { k: "u4l1:s5", a: "da", b: "dago" }, { k: "u5l4:s3", a: "dago", b: "da" }, { k: "u5l3:s5", a: "dago", b: "da" },
      {k: "u2l3:s3",a: "da",b: "dago"},
      {k: "u4l2:s2",a: "da",b: "dago"},
      {k: "u4l1:s1",a: "da",b: "dago"},
      {k: "u5l2:s3",a: "daude",b: "dira"},
      {k: "u5l4:s1",a: "nago",b: "naiz"},
      {k: "u5l1:s3",a: "nago",b: "naiz"},
      {k: "u2l1:s4",a: "naiz",b: "nago"},
      {k: "u2l4:s1",a: "gara",b: "gaude"},
      {k: "u5l2:s1",a: "gaude",b: "gara"},
      {k: "u5l4:s4",a: "zaudete",b: "zarete"},
      {k: "u2l2:s3",a: "zara",b: "zaude"}
    ]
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
    ex: [{ k: "u2l1:s4", a: "Ni", b: "Nik" }, { k: "u6l3:s1", a: "Nik", b: "Ni" }, { k: "u5l1:s3", a: "Ni", b: "Nik" }, { k: "u6l3:s2", a: "Zuk", b: "Zu" }, { k: "u2l1:s3", a: "zu", b: "zuk" },
      {k: "u2l4:s1",a: "Gu",b: "Guk"},
      {k: "u5l2:s1",a: "Gu",b: "Guk"},
      {k: "u2l1:s2",a: "Zu",b: "Zuk"},
      {k: "u6l3:s3",a: "Nik",b: "Ni"},
      {k: "u5l3:s1",a: "Ni",b: "Nik"},
      {eu: "Guk kafea nahi dugu.",es: {es: "Nosotros queremos café.",en: "We want coffee.",fr: "Nous voulons du café.",it: "Noi vogliamo caffè.",de: "Wir möchten Kaffee.",ar: "نحن نريد قهوة."},a: "Guk",b: "Gu"},
      {eu: "Mikelek ura nahi du.",es: {es: "Mikel quiere agua.",en: "Mikel wants water.",fr: "Mikel veut de l’eau.",it: "Mikel vuole acqua.",de: "Mikel möchte Wasser.",ar: "ميكيل يريد ماءً."},a: "Mikelek",b: "Mikel"},
      {eu: "Anek tea nahi du.",es: {es: "Ane quiere té.",en: "Ane wants tea.",fr: "Ane veut du thé.",it: "Ane vuole del tè.",de: "Ane möchte Tee.",ar: "آنيه تريد شايًا."},a: "Anek",b: "Ane"},
      {eu: "Amak ogia nahi du.",es: {es: "Mamá quiere pan.",en: "Mum wants bread.",fr: "Maman veut du pain.",it: "La mamma vuole pane.",de: "Mama möchte Brot.",ar: "أمي تريد خبزًا."},a: "Amak",b: "Ama"},
      {eu: "Mikel irakaslea da.",es: {es: "Mikel es profesor.",en: "Mikel is a teacher.",fr: "Mikel est professeur.",it: "Mikel è insegnante.",de: "Mikel ist Lehrer.",ar: "ميكيل مدرّس."},a: "Mikel",b: "Mikelek"},
      {eu: "Zuk ardoa nahi duzu?",es: {es: "¿Tú quieres vino?",en: "Do you want wine?",fr: "Tu veux du vin ?",it: "Tu vuoi del vino?",de: "Möchtest du Wein?",ar: "هل تريد نبيذًا؟"},a: "Zuk",b: "Zu"}
    ]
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
    ex: [{ k: "u3l4:s3", a: "ditut", b: "dut" }, { k: "u6l1:s1", a: "dut", b: "ditut" }, { k: "u4l2:s4", a: "ditut", b: "dut" }, { k: "u10l1:s1", a: "zait", b: "zaizkit" }, { k: "u10l2:s2", a: "zaizkit", b: "zait" },
      {k: "u3l4:s2",a: "ditut",b: "dut"},
      {k: "u6l1:s2",a: "dut",b: "ditut"},
      {k: "u8l3:s2",a: "dut",b: "ditut"},
      {k: "u10l1:s3",a: "zait",b: "zaizkit"},
      {k: "u10l2:s3",a: "zaizkit",b: "zait"},
      {k: "u10l2:s4",a: "zaizkizu",b: "zaizu"},
      {k: "u10l1:s2",a: "zaizu",b: "zaizkizu"},
      {k: "u10l3:s1",a: "zait",b: "zaizkit"},
      {k: "u3l4:s4",a: "dituzu",b: "duzu"},
      {k: "u6l2:s2",a: "duzu",b: "dituzu"},
      {eu: "Bi katu ditut.",es: {es: "Tengo dos gatos.",en: "I have two cats.",fr: "J’ai deux chats.",it: "Ho due gatti.",de: "Ich habe zwei Katzen.",ar: "عندي قطّتان."},a: "ditut",b: "dut"}
    ]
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
    ex: [{ k: "u11l3:s1", a: "ogirik", b: "ogia" }, { k: "u11l3:s2", a: "esnerik", b: "esnea" }, { k: "u11l3:s3", a: "urik", b: "ura" }, { k: "u11l3:s5", a: "gazta", b: "gaztarik" },
      {eu: "Ez dago kaferik.",es: {es: "No hay café.",en: "There is no coffee.",fr: "Il n’y a pas de café.",it: "Non c’è caffè.",de: "Es gibt keinen Kaffee.",ar: "لا توجد قهوة."},a: "kaferik",b: "kafea"},
      {eu: "Ez dago sagarrik.",es: {es: "No hay manzanas.",en: "There are no apples.",fr: "Il n’y a pas de pommes.",it: "Non ci sono mele.",de: "Es gibt keine Äpfel.",ar: "لا يوجد تفاح."},a: "sagarrik",b: "sagarra"},
      {eu: "Etxean ez dago ardorik.",es: {es: "En casa no hay vino.",en: "There is no wine at home.",fr: "Il n’y a pas de vin à la maison.",it: "In casa non c’è vino.",de: "Zu Hause gibt es keinen Wein.",ar: "لا يوجد نبيذ في البيت."},a: "ardorik",b: "ardoa"},
      {eu: "Hozkailuan ez dago gaztarik.",es: {es: "En la nevera no hay queso.",en: "There is no cheese in the fridge.",fr: "Il n’y a pas de fromage dans le frigo.",it: "In frigo non c’è formaggio.",de: "Im Kühlschrank ist kein Käse.",ar: "لا يوجد جبن في الثلاجة."},a: "gaztarik",b: "gazta"},
      {eu: "Ez dut garagardorik nahi.",es: {es: "No quiero cerveza.",en: "I don’t want beer.",fr: "Je ne veux pas de bière.",it: "Non voglio birra.",de: "Ich möchte kein Bier.",ar: "لا أريد جعة."},a: "garagardorik",b: "garagardoa"},
      {eu: "Mahaian ogia dago.",es: {es: "En la mesa hay pan.",en: "There is bread on the table.",fr: "Il y a du pain sur la table.",it: "Sul tavolo c’è il pane.",de: "Auf dem Tisch ist Brot.",ar: "يوجد خبز على الطاولة."},a: "ogia",b: "ogirik"},
      {eu: "Hozkailuan ura dago.",es: {es: "En la nevera hay agua.",en: "There is water in the fridge.",fr: "Il y a de l’eau dans le frigo.",it: "In frigo c’è acqua.",de: "Im Kühlschrank ist Wasser.",ar: "يوجد ماء في الثلاجة."},a: "ura",b: "urik"},
      {eu: "Ez dut esnerik nahi.",es: {es: "No quiero leche.",en: "I don’t want milk.",fr: "Je ne veux pas de lait.",it: "Non voglio latte.",de: "Ich möchte keine Milch.",ar: "لا أريد حليبًا."},a: "esnerik",b: "esnea"}
    ]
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
    ex: [{ eu: "Ura edo zukua nahi dut.", es: { es: "Quiero agua o zumo.", en: "I want water or juice.", fr: "Je veux de l’eau ou du jus.", it: "Voglio acqua o succo.", de: "Ich möchte Wasser oder Saft.", ar: "أريد ماءً أو عصيرًا." }, a: "edo", b: "ala" },
      {k: "u6l3:s4",a: "ala",b: "eta"},
      {k: "u12l3:s2",a: "ala",b: "eta"},
      {k: "u10l4:s1",a: "ala",b: "eta"},
      {eu: "Kafea edo tea nahi dut.",es: {es: "Quiero café o té.",en: "I want coffee or tea.",fr: "Je veux du café ou du thé.",it: "Voglio caffè o tè.",de: "Ich möchte Kaffee oder Tee.",ar: "أريد قهوة أو شايًا."},a: "edo",b: "ala"},
      {eu: "Igandean mendira edo hondartzara joaten naiz.",es: {es: "Los domingos voy al monte o a la playa.",en: "On Sundays I go to the mountains or to the beach.",fr: "Le dimanche, je vais à la montagne ou à la plage.",it: "La domenica vado in montagna o al mare.",de: "Sonntags gehe ich in die Berge oder an den Strand.",ar: "يوم الأحد أذهب إلى الجبل أو إلى الشاطئ."},a: "edo",b: "ala"},
      {eu: "Bost edo sei lagun gara.",es: {es: "Somos cinco o seis amigos.",en: "We are five or six friends.",fr: "Nous sommes cinq ou six amis.",it: "Siamo cinque o sei amici.",de: "Wir sind fünf oder sechs Freunde.",ar: "نحن خمسة أو ستة أصدقاء."},a: "edo",b: "ala"},
      {eu: "Ardoa edo garagardoa nahi dut.",es: {es: "Quiero vino o cerveza.",en: "I want wine or beer.",fr: "Je veux du vin ou de la bière.",it: "Voglio vino o birra.",de: "Ich möchte Wein oder Bier.",ar: "أريد نبيذًا أو جعة."},a: "edo",b: "ala"}
    ]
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
    ex: [{ k: "u4l1:s1", a: "Hau", b: "Hauek" }, { k: "u12l3:s1", a: "hori", b: "horiek" }, { k: "u12l2:s2", a: "hauek", b: "hau" }, { k: "u2l2:s5", a: "Hura", b: "Hau" },
      {k: "u4l1:s2",a: "Hau",b: "Hauek"},
      {k: "u4l1:s3",a: "Hauek",b: "Hau"},
      {k: "u12l1:s3",a: "Hau",b: "Hori"},
      {k: "u12l2:s3",a: "hau",b: "hori"},
      {k: "u12l3:s5",a: "horiek",b: "hauek"},
      {k: "u2l4:s3",a: "Haiek",b: "Hauek"},
      {k: "u6l2:s5",a: "hau",b: "hura"},
      {k: "u12l3:s2",a: "hori",b: "hura"}
    ]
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
    ex: [{ k: "u5l3:s1", a: "Bilbon", b: "Bilbora" }, { k: "u13l1:s2", a: "Bilbora", b: "Bilbon" }, { k: "u13l2:s3", a: "Bilbotik", b: "Bilbokoa" }, { k: "u2l3:s2", a: "Bilbokoa", b: "Bilbotik" }, { k: "u13l2:s4", a: "Gasteiztik", b: "Gasteizen" },
      {k: "u5l3:s3",a: "Gasteizen",b: "Gasteizera"},
      {k: "u5l3:s4",a: "Iruñean",b: "Iruñera"},
      {k: "u13l1:s3",a: "Donostiara",b: "Donostian"},
      {k: "u2l3:s3",a: "Donostiakoa",b: "Donostiatik"},
      {k: "u5l3:s5",a: "Donostian",b: "Donostiara"},
      {k: "u2l3:s6",a: "Irungoa",b: "Iruntik"},
      {k: "u1l4:s1",a: "Bilbora",b: "Bilbon"},
      {k: "u13l2:s5",a: "etxera",b: "etxean"},
      {k: "u4l2:s2",a: "Gasteizkoa",b: "Gasteiztik"}
    ]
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
    ex: [{ k: "u14l4:s1", a: "egiten dut", b: "egin dut" }, { k: "u15l1:s3", a: "jan dut", b: "jango dut" }, { k: "u15l3:s2", a: "egin nuen", b: "egin dut" }, { k: "u16l1:s5", a: "egingo dut", b: "egin nuen" },
      {k: "u14l4:s4",a: "jaten dut",b: "jan dut"},
      {k: "u15l1:s2",a: "ikasi dut",b: "ikasiko dut"},
      {k: "u15l4:s3",a: "ikusi nuen",b: "ikusiko dut"},
      {k: "u16l1:s5",a: "egingo dut",b: "egin dut"},
      {k: "u15l1:s5",a: "erosi dut",b: "erosten dut"},
      {k: "u16l2:s3",a: "bidaiatuko dut",b: "bidaiatu dut"},
      {k: "u15l4:s2",a: "afaldu nuen",b: "afaltzen dut"},
      {k: "u15l2:s2",a: "joan naiz",b: "joango naiz"},
      {k: "u16l1:s1",a: "joango naiz",b: "joan naiz"},
      {k: "u15l3:s1",a: "joan nintzen",b: "joan naiz"},
      {k: "u14l4:s2",a: "egiten dut",b: "egingo dut"}
    ]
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
    ex: [{ k: "u16l4:s3", a: "ari naiz", b: "dut" }, { k: "u8l3:s2", a: "dut", b: "ari naiz" },
      {k: "u7l4:s3",a: "ari du",b: "egiten du"},
      {k: "u14l4:s1",a: "dut",b: "ari naiz"},
      {eu: "Orain afaltzen ari naiz.",es: {es: "Ahora estoy cenando.",en: "I’m having dinner now.",fr: "Je suis en train de dîner.",it: "Adesso sto cenando.",de: "Ich esse gerade zu Abend.",ar: "أنا أتعشّى الآن."},a: "ari naiz",b: "dut"},
      {eu: "Zer egiten ari zara?",es: {es: "¿Qué estás haciendo?",en: "What are you doing?",fr: "Qu’est-ce que tu es en train de faire ?",it: "Che cosa stai facendo?",de: "Was machst du gerade?",ar: "ماذا تفعل الآن؟"},a: "ari zara",b: "duzu"},
      {eu: "Elurra ari du.",es: {es: "Está nevando.",en: "It’s snowing.",fr: "Il est en train de neiger.",it: "Sta nevicando.",de: "Es schneit gerade.",ar: "إنها تثلج الآن."},a: "ari du",b: "egiten du"},
      {eu: "Euskara ikasten ari gara.",es: {es: "Estamos aprendiendo euskera.",en: "We are learning Basque.",fr: "Nous sommes en train d’apprendre le basque.",it: "Stiamo imparando il basco.",de: "Wir lernen gerade Baskisch.",ar: "نحن نتعلّم الباسكية الآن."},a: "ari gara",b: "dugu"},
      {eu: "Ane irakurtzen ari da.",es: {es: "Ane está leyendo.",en: "Ane is reading.",fr: "Ane est en train de lire.",it: "Ane sta leggendo.",de: "Ane liest gerade.",ar: "آنيه تقرأ الآن."},a: "ari da",b: "du"}
    ]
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
    ex: [{ k: "u6l1:s1", a: "nahi", b: "behar" }, { k: "u20l4:s4", a: "behar", b: "nahi" }, { k: "u18l3:s1", a: "ezin", b: "nahi" }, { k: "u21l2:s3", a: "dezakezu", b: "nahi duzu" },
      {k: "u6l1:s2",a: "nahi",b: "behar"},
      {k: "u18l2:s1",a: "nahi",b: "behar"},
      {k: "u17l3:s3",a: "dezaket",b: "nahi dut"},
      {k: "u21l2:s2",a: "dezakezu",b: "behar duzu"},
      {k: "u12l4:s3",a: "nahi",b: "ezin"},
      {eu: "Bihar goiz jaiki behar dut.",es: {es: "Mañana tengo que levantarme pronto.",en: "Tomorrow I have to get up early.",fr: "Demain, je dois me lever tôt.",it: "Domani devo alzarmi presto.",de: "Morgen muss ich früh aufstehen.",ar: "غدًا يجب أن أستيقظ باكرًا."},a: "behar",b: "nahi"},
      {eu: "Ezin dut etorri.",es: {es: "No puedo venir.",en: "I can’t come.",fr: "Je ne peux pas venir.",it: "Non posso venire.",de: "Ich kann nicht kommen.",ar: "لا أستطيع المجيء."},a: "Ezin",b: "Behar"},
      {eu: "Etxera joan behar dut.",es: {es: "Tengo que ir a casa.",en: "I have to go home.",fr: "Je dois rentrer à la maison.",it: "Devo andare a casa.",de: "Ich muss nach Hause gehen.",ar: "يجب أن أذهب إلى البيت."},a: "behar",b: "ezin"},
      {eu: "Laguntza behar dut.",es: {es: "Necesito ayuda.",en: "I need help.",fr: "J’ai besoin d’aide.",it: "Ho bisogno di aiuto.",de: "Ich brauche Hilfe.",ar: "أحتاج إلى مساعدة."},a: "behar",b: "nahi"}
    ]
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
    ex: [{ k: "u4l3:s1", a: "Gure", b: "Gurea" }, { k: "u23l2:s2", a: "nirea", b: "nire" }, { k: "u23l2:s5", a: "gurea", b: "gure" }, { k: "u23l2:s3", a: "Mikelena", b: "Mikelen" },
      {k: "u4l1:s1",a: "nire",b: "nirea"},
      {k: "u7l3:s1",a: "zure",b: "zurea"},
      {k: "u4l3:s2",a: "zuen",b: "zuena"},
      {k: "u21l1:s1",a: "nire",b: "nirea"},
      {k: "u20l3:s3",a: "nire",b: "nirea"},
      {k: "u7l2:s5",a: "Gure",b: "Gurea"},
      {eu: "Liburu hau zurea da?",es: {es: "¿Este libro es tuyo?",en: "Is this book yours?",fr: "Ce livre est à toi ?",it: "Questo libro è tuo?",de: "Ist dieses Buch deins?",ar: "هل هذا الكتاب لك؟"},a: "zurea",b: "zure"},
      {eu: "Hau Mikelen autoa da.",es: {es: "Este es el coche de Mikel.",en: "This is Mikel’s car.",fr: "C’est la voiture de Mikel.",it: "Questa è la macchina di Mikel.",de: "Das ist Mikels Auto.",ar: "هذه سيارة ميكيل."},a: "Mikelen",b: "Mikelena"},
      {eu: "Etxe hori Anerena da.",es: {es: "Esa casa es de Ane.",en: "That house is Ane’s.",fr: "Cette maison est à Ane.",it: "Quella casa è di Ane.",de: "Das Haus gehört Ane.",ar: "ذلك البيت لآنيه."},a: "Anerena",b: "Aneren"},
      {eu: "Txakur hori nirea da.",es: {es: "Ese perro es mío.",en: "That dog is mine.",fr: "Ce chien est à moi.",it: "Quel cane è mio.",de: "Der Hund gehört mir.",ar: "ذلك الكلب لي."},a: "nirea",b: "nire"}
    ]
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
    ex: [{ k: "u12l3:s3", a: "handiagoa", b: "handia" }, { k: "u19l3:s4", a: "merkeagoa", b: "merkea" }, { k: "u26l3:s1", a: "baino", b: "bezala" }, { k: "u19l3:s5", a: "hobea", b: "onagoa" },
      {k: "u12l3:s4",a: "Txikiagoa",b: "Txikia"},
      {k: "u19l3:s5",a: "azkarragoa",b: "azkarra"},
      {eu: "Ane Mikel baino altuagoa da.",es: {es: "Ane es más alta que Mikel.",en: "Ane is taller than Mikel.",fr: "Ane est plus grande que Mikel.",it: "Ane è più alta di Mikel.",de: "Ane ist größer als Mikel.",ar: "آنيه أطول من ميكيل."},a: "altuagoa",b: "altua"},
      {eu: "Bilbo Donostia baino handiagoa da.",es: {es: "Bilbao es más grande que San Sebastián.",en: "Bilbao is bigger than San Sebastián.",fr: "Bilbao est plus grande que Saint-Sébastien.",it: "Bilbao è più grande di San Sebastián.",de: "Bilbao ist größer als San Sebastián.",ar: "بلباو أكبر من سان سيباستيان."},a: "baino",b: "bezala"},
      {eu: "Gaur atzo baino beroago egiten du.",es: {es: "Hoy hace más calor que ayer.",en: "It’s warmer today than yesterday.",fr: "Il fait plus chaud aujourd’hui qu’hier.",it: "Oggi fa più caldo di ieri.",de: "Heute ist es wärmer als gestern.",ar: "الجو اليوم أحرّ من الأمس."},a: "beroago",b: "bero"},
      {eu: "Mikel Jon baino azkarragoa da.",es: {es: "Mikel es más rápido que Jon.",en: "Mikel is faster than Jon.",fr: "Mikel est plus rapide que Jon.",it: "Mikel è più veloce di Jon.",de: "Mikel ist schneller als Jon.",ar: "ميكيل أسرع من جون."},a: "azkarragoa",b: "azkarra"},
      {eu: "Kafe hau hobea da.",es: {es: "Este café es mejor.",en: "This coffee is better.",fr: "Ce café est meilleur.",it: "Questo caffè è migliore.",de: "Dieser Kaffee ist besser.",ar: "هذه القهوة أفضل."},a: "hobea",b: "onagoa"},
      {eu: "Nire etxea zurea baino txikiagoa da.",es: {es: "Mi casa es más pequeña que la tuya.",en: "My house is smaller than yours.",fr: "Ma maison est plus petite que la tienne.",it: "La mia casa è più piccola della tua.",de: "Mein Haus ist kleiner als deins.",ar: "بيتي أصغر من بيتك."},a: "txikiagoa",b: "txikia"}
    ]
  },
  {
    id: "graduak", after: "u29", eu: "Polita, politagoa, politena",
    t: { es: "Más, el más, demasiado", en: "More, the most, too", fr: "Plus, le plus, trop", it: "Più, il più, troppo", de: "Mehr, am meisten, zu", ar: "أكثر، الأكثر، أكثر من اللازم" },
    body: { es: `Se pegan al adjetivo, sin la *-a* final:
- ***-ago*** = más
- ***-en*** = el más
- ***-egi*** = demasiado
Valen con casi cualquier adjetivo:
- *polita* → *polit**ago**a*, *polit**en**a*, *polit**egi**a*
- *itsusia* → *itsusi**ago**a*, *itsusi**en**a*, *itsusi**egi**a*
- *txarra* → *txar**r**agoa*, *txar**r**ena*, *txar**r**egia* (la *-r* se dobla)
- *ona* → ***hobea***, *onena* (también *hoberena*), *onegia*
También con adverbios: *azkar* → *azkarrago*, *azkarren*, *azkarregi*; *asko* → ***gehiago***, ***gehien***, ***gehiegi***; *ondo* → ***hobeto***.`,
      en: "They are added to the adjective, without the final *-a*:\n- ***-ago*** = more, -er\n- ***-en*** = the most, -est\n- ***-egi*** = too\nThey work with almost any adjective:\n- *polita* (pretty) → *polit**ago**a*, *polit**en**a*, *polit**egi**a*\n- *itsusia* (ugly) → *itsusi**ago**a*, *itsusi**en**a*, *itsusi**egi**a*\n- *txarra* (bad) → *txar**r**agoa*, *txar**r**ena*, *txar**r**egia* (the *-r* doubles)\n- *ona* (good) → ***hobea***, *onena* (also *hoberena*), *onegia*\nAlso with adverbs: *azkar* (fast) → *azkarrago*, *azkarren*, *azkarregi*; *asko* (a lot) → ***gehiago***, ***gehien***, ***gehiegi***; *ondo* (well) → ***hobeto***.",
      fr: "On les colle à l’adjectif, sans le *-a* final :\n- ***-ago*** = plus\n- ***-en*** = le plus\n- ***-egi*** = trop\nÇa marche avec presque tous les adjectifs :\n- *polita* (joli) → *polit**ago**a*, *polit**en**a*, *polit**egi**a*\n- *itsusia* (laid) → *itsusi**ago**a*, *itsusi**en**a*, *itsusi**egi**a*\n- *txarra* (mauvais) → *txar**r**agoa*, *txar**r**ena*, *txar**r**egia* (le *-r* se double)\n- *ona* (bon) → ***hobea***, *onena* (aussi *hoberena*), *onegia*\nAussi avec les adverbes : *azkar* (vite) → *azkarrago*, *azkarren*, *azkarregi* ; *asko* (beaucoup) → ***gehiago***, ***gehien***, ***gehiegi*** ; *ondo* (bien) → ***hobeto***.",
      it: "Si attaccano all’aggettivo, senza la *-a* finale:\n- ***-ago*** = più\n- ***-en*** = il più\n- ***-egi*** = troppo\nVanno bene con quasi tutti gli aggettivi:\n- *polita* (bello) → *polit**ago**a*, *polit**en**a*, *polit**egi**a*\n- *itsusia* (brutto) → *itsusi**ago**a*, *itsusi**en**a*, *itsusi**egi**a*\n- *txarra* (cattivo) → *txar**r**agoa*, *txar**r**ena*, *txar**r**egia* (la *-r* raddoppia)\n- *ona* (buono) → ***hobea***, *onena* (anche *hoberena*), *onegia*\nAnche con gli avverbi: *azkar* (veloce) → *azkarrago*, *azkarren*, *azkarregi*; *asko* (molto) → ***gehiago***, ***gehien***, ***gehiegi***; *ondo* (bene) → ***hobeto***.",
      de: "Sie werden ans Adjektiv gehängt, ohne das *-a* am Ende:\n- ***-ago*** = mehr, -er\n- ***-en*** = am meisten, -ste\n- ***-egi*** = zu\nDas geht mit fast jedem Adjektiv:\n- *polita* (schön) → *polit**ago**a*, *polit**en**a*, *polit**egi**a*\n- *itsusia* (hässlich) → *itsusi**ago**a*, *itsusi**en**a*, *itsusi**egi**a*\n- *txarra* (schlecht) → *txar**r**agoa*, *txar**r**ena*, *txar**r**egia* (das *-r* wird verdoppelt)\n- *ona* (gut) → ***hobea***, *onena* (auch *hoberena*), *onegia*\nAuch mit Adverbien: *azkar* (schnell) → *azkarrago*, *azkarren*, *azkarregi*; *asko* (viel) → ***gehiago***, ***gehien***, ***gehiegi***; *ondo* (gut) → ***hobeto***.",
      ar: "تُضاف إلى الصفة بعد حذف الـ *-a* الأخيرة:\n- ***-ago*** = أكثر\n- ***-en*** = الأكثر\n- ***-egi*** = أكثر من اللازم\nتصلح مع كل الصفات تقريبًا:\n- *polita* (جميل) ← *polit**ago**a*، *polit**en**a*، *polit**egi**a*\n- *itsusia* (قبيح) ← *itsusi**ago**a*، *itsusi**en**a*، *itsusi**egi**a*\n- *txarra* (سيّئ) ← *txar**r**agoa*، *txar**r**ena*، *txar**r**egia* (يتضاعف الـ *-r*)\n- *ona* (جيّد) ← ***hobea***، *onena* (وأيضًا *hoberena*)، *onegia*\nومع الظروف أيضًا: *azkar* (سريعًا) ← *azkarrago*، *azkarren*، *azkarregi*؛ *asko* (كثيرًا) ← ***gehiago***، ***gehien***، ***gehiegi***؛ *ondo* (جيّدًا) ← ***hobeto***." },
    see: ["u29l2:s4", "u21l3:s5"],
    ex: [
      {k: "u12l3:s3",a: "handiagoa",b: "handiena"},
      {k: "u29l2:s4",a: "handiena",b: "handiagoa"},
      {k: "u29l1:s3",a: "handiena",b: "handiegia"},
      {k: "u21l3:s5",a: "garestiegia",b: "garestiena"},
      {k: "u21l3:s2",a: "hotzegi",b: "hotzago"},
      {k: "u19l3:s4",a: "merkeagoa",b: "merkeena"},
      {eu: "Etxe hau politagoa da.",es: {es: "Esta casa es más bonita.",en: "This house is prettier.",fr: "Cette maison est plus jolie.",it: "Questa casa è più bella.",de: "Dieses Haus ist schöner.",ar: "هذا البيت أجمل."},a: "politagoa",b: "politena"},
      {eu: "Hau da herriko kalerik politena.",es: {es: "Esta es la calle más bonita del pueblo.",en: "This is the prettiest street in town.",fr: "C’est la plus jolie rue du village.",it: "Questa è la via più bella del paese.",de: "Das ist die schönste Straße im Ort.",ar: "هذا أجمل شارع في القرية."},a: "politena",b: "politagoa"},
      {eu: "Jaka hori itsusiegia da.",es: {es: "Esa chaqueta es demasiado fea.",en: "That jacket is too ugly.",fr: "Cette veste est trop moche.",it: "Quella giacca è troppo brutta.",de: "Die Jacke ist zu hässlich.",ar: "تلك السترة قبيحة جدًا."},a: "itsusiegia",b: "itsusiena"},
      {eu: "Hau da kaleko etxerik itsusiena.",es: {es: "Esta es la casa más fea de la calle.",en: "This is the ugliest house in the street.",fr: "C’est la maison la plus laide de la rue.",it: "Questa è la casa più brutta della via.",de: "Das ist das hässlichste Haus in der Straße.",ar: "هذا أقبح بيت في الشارع."},a: "itsusiena",b: "itsusiegia"},
      {eu: "Gaur atzo baino eguraldi txarragoa egiten du.",es: {es: "Hoy hace peor tiempo que ayer.",en: "The weather is worse today than yesterday.",fr: "Il fait plus mauvais aujourd’hui qu’hier.",it: "Oggi il tempo è peggio di ieri.",de: "Heute ist das Wetter schlechter als gestern.",ar: "الطقس اليوم أسوأ من الأمس."},a: "txarragoa",b: "txarrena"},
      {eu: "Pelikula hau txarrena da.",es: {es: "Esta película es la peor.",en: "This film is the worst.",fr: "Ce film est le pire.",it: "Questo film è il peggiore.",de: "Dieser Film ist der schlechteste.",ar: "هذا الفيلم هو الأسوأ."},a: "txarrena",b: "txarragoa"},
      {eu: "Hau da Bilboko jatetxerik onena.",es: {es: "Este es el mejor restaurante de Bilbao.",en: "This is the best restaurant in Bilbao.",fr: "C’est le meilleur restaurant de Bilbao.",it: "Questo è il miglior ristorante di Bilbao.",de: "Das ist das beste Restaurant in Bilbao.",ar: "هذا أفضل مطعم في بلباو."},a: "onena",b: "hobea"},
      {eu: "Lan gehiegi dut.",es: {es: "Tengo demasiado trabajo.",en: "I have too much work.",fr: "J’ai trop de travail.",it: "Ho troppo lavoro.",de: "Ich habe zu viel Arbeit.",ar: "عندي عمل كثير جدًا."},a: "gehiegi",b: "gehien"}
    ]
  }
];
