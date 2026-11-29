/* =========================================================
   English Lab · motor de juegos por niveles (A1 · A2 · B1)
   Destrezas: vocabulary, grammar, reading, listening, writing, speaking
   Tipos: quiz, reading, listen, memory, match, sort, spell, build, gap, compose, speak
   ========================================================= */
(function () {
  "use strict";

  const LEVEL_COLOR = { A1: "var(--sage)", A2: "var(--mustard)", B1: "var(--clay)" };

  const COLOURS = {
    red: "#d8433a", blue: "#2f6fd1", green: "#3e9a52", yellow: "#f2c933", orange: "#ef8a2c",
    purple: "#8a4fc2", pink: "#ef8fb7", black: "#1d1d1d", white: "#ffffff", brown: "#8a5a35"
  };

  /* Iconos de línea por destreza */
  const ICON = {
    vocabulary: '<path d="M4 5h11a3 3 0 013 3v11H7a3 3 0 01-3-3z M18 8h2v11H7"/><path d="M8 9h6M8 12h4"/>',
    grammar: '<path d="M4 6h16M4 12h10M4 18h6"/><path d="M17 15l3 3-3 3"/>',
    reading: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z M12 6v14"/>',
    listening: '<path d="M6 14v-3a6 6 0 0112 0v3"/><path d="M4 14h3v6H4z M17 14h3v6h-3z"/>',
    writing: '<path d="M4 20l4-1 11-11-3-3L5 16z M14 7l3 3"/><path d="M4 20h16"/>',
    speaking: '<path d="M9 4a3 3 0 016 0v7a3 3 0 01-6 0z"/><path d="M5 11a7 7 0 0014 0 M12 18v3"/>'
  };
  const SKILLS = {
    vocabulary: { name: "Vocabulary", es: "Vocabulario · palabras nuevas y su significado", en: "New words and their meanings" },
    grammar:    { name: "Grammar",    es: "Gramática · estructuras de la lengua",           en: "How the language works" },
    reading:    { name: "Reading",    es: "Comprensión lectora",                             en: "Read and understand texts" },
    listening:  { name: "Listening",  es: "Comprensión oral",                                en: "Listen and understand" },
    writing:    { name: "Writing",    es: "Expresión escrita · escribir palabras y textos",  en: "Write words and texts" },
    speaking:   { name: "Speaking",   es: "Expresión oral · pronunciación",                  en: "Speak and pronounce" }
  };
  const SKILL_ORDER = Object.keys(SKILLS);

  /* ---------------- DATA ---------------- */
  const GAMES = [
    /* =================== A1 · Primer ciclo =================== */
    {
      id: "a1-animals", level: "A1", skill: "vocabulary", type: "memory",
      title: "Animal Pairs",
      label: { es: "Memoria · translanguaging", en: "Memory · translanguaging" },
      desc: { es: "Une cada animal en inglés con su nombre en español.", en: "Match each animal in English with its Spanish name." },
      pairs: [["cat", "gato"], ["dog", "perro"], ["bird", "pájaro"], ["fish", "pez"], ["horse", "caballo"], ["cow", "vaca"], ["rabbit", "conejo"], ["frog", "rana"], ["duck", "pato"], ["sheep", "oveja"]],
      size: 6
    },
    {
      id: "a1-sort", level: "A1", skill: "vocabulary", type: "sort",
      title: "Sort It Out",
      label: { es: "Clasificar palabras", en: "Word sorting" },
      desc: { es: "¿Es un animal, una comida o un color? Coloca cada palabra en su grupo.", en: "Is it an animal, food or a colour? Put each word in its group." },
      groups: ["Animals", "Food", "Colours"],
      items: [
        { w: "cat", g: 0 }, { w: "dog", g: 0 }, { w: "horse", g: 0 }, { w: "rabbit", g: 0 },
        { w: "apple", g: 1 }, { w: "bread", g: 1 }, { w: "cheese", g: 1 }, { w: "banana", g: 1 },
        { w: "red", g: 2 }, { w: "blue", g: 2 }, { w: "green", g: 2 }, { w: "yellow", g: 2 }
      ],
      max: 9
    },
    {
      id: "a1-classroom", level: "A1", skill: "vocabulary", type: "quiz",
      title: "Hello, Classroom!",
      label: { es: "Quiz de vocabulario", en: "Vocabulary quiz" },
      desc: { es: "Saludos, números y objetos del aula.", en: "Greetings, numbers and classroom objects." },
      items: [
        { q: "Hello! How are you?", o: ["I’m fine, thank you.", "I’m seven.", "It’s blue.", "Goodbye!"], a: 0 },
        { q: "What do you use to write?", o: ["A pencil", "A chair", "A window", "A door"], a: 0 },
        { q: "Two + three = ?", o: ["five", "four", "six", "three"], a: 0 },
        { q: "What’s your name?", o: ["My name is Lucy.", "I’m happy.", "It’s Monday.", "Yes, please."], a: 0 },
        { q: "You sit on a…", o: ["chair", "book", "ruler", "rubber"], a: 0 },
        { q: "Ten – four = ?", o: ["six", "seven", "five", "eight"], a: 0 },
        { q: "How old are you?", o: ["I’m eight.", "I’m Spanish.", "I’m a girl.", "I’m at school."], a: 0 },
        { q: "You read a…", o: ["book", "pencil case", "glue", "table"], a: 0 },
        { q: "Goodbye! See you…", o: ["tomorrow", "pencil", "seven", "green"], a: 0 },
        { q: "Which one is a colour?", o: ["yellow", "eleven", "teacher", "bag"], a: 0 }
      ]
    },
    {
      id: "a1-a-an", level: "A1", skill: "grammar", type: "sort",
      title: "A or An?",
      label: { es: "Artículos a / an", en: "Articles a / an" },
      desc: { es: "Decide si cada palabra va con «a» o con «an».", en: "Decide if each word goes with “a” or “an”." },
      hint: { es: "Pista: «an» va delante de un sonido vocálico (a, e, i, o, u).", en: "Tip: use “an” before a vowel sound (a, e, i, o, u)." },
      groups: ["a", "an"],
      items: [
        { w: "apple", g: 1 }, { w: "egg", g: 1 }, { w: "orange", g: 1 }, { w: "elephant", g: 1 }, { w: "umbrella", g: 1 }, { w: "ice cream", g: 1 },
        { w: "dog", g: 0 }, { w: "cat", g: 0 }, { w: "banana", g: 0 }, { w: "pencil", g: 0 }, { w: "book", g: 0 }, { w: "horse", g: 0 }
      ],
      max: 10
    },
    {
      id: "a1-tom", level: "A1", skill: "reading", type: "reading", fixed: true,
      title: "Meet Tom",
      label: { es: "Lectura · verdadero o falso", en: "Reading · true or false" },
      desc: { es: "Lee la presentación de Tom y decide si las frases son verdaderas o falsas.", en: "Read about Tom and decide if the sentences are true or false." },
      passage: {
        title: "Meet Tom",
        text: "Hello! My name is Tom. I am seven years old. I live in a small house with my mum, my dad and my sister, Anna. I have got a dog. His name is Max and he is brown. I like football and pizza. My favourite colour is green."
      },
      items: [
        { q: "Tom is seven years old.", o: ["True", "False"], a: 0 },
        { q: "Tom has got a brother.", o: ["True", "False"], a: 1 },
        { q: "Max is a cat.", o: ["True", "False"], a: 1 },
        { q: "Max is brown.", o: ["True", "False"], a: 0 },
        { q: "Tom likes football.", o: ["True", "False"], a: 0 },
        { q: "Tom’s favourite colour is blue.", o: ["True", "False"], a: 1 }
      ]
    },
    {
      id: "a1-colours", level: "A1", skill: "listening", type: "listen", kind: "colour",
      title: "Listen & Colour",
      label: { es: "Escuchar y elegir", en: "Listen and choose" },
      desc: { es: "Escucha el color y toca el círculo correcto.", en: "Listen to the colour and tap the right circle." },
      items: Object.keys(COLOURS).map(c => ({ say: c, answer: c }))
    },
    {
      id: "a1-dictation", level: "A1", skill: "listening", type: "gap",
      title: "Listen & Write",
      label: { es: "Dictado de palabras", en: "Word dictation" },
      desc: { es: "Escucha la palabra y escríbela.", en: "Listen to the word and write it." },
      items: ["cat", "dog", "red", "blue", "one", "six", "ten", "book", "pen", "sun"].map(w => ({ s: "___", say: w, a: [w] }))
    },
    {
      id: "a1-write", level: "A1", skill: "writing", type: "gap",
      title: "Write the Word",
      label: { es: "Escribir palabras con pistas", en: "Write words from clues" },
      desc: { es: "Lee la pista y escribe la palabra. La primera letra te ayuda.", en: "Read the clue and write the word. The first letter helps you." },
      items: [
        { clue: "It says “meow” and it likes milk.", s: "___", ph: "c _ _", a: ["cat"] },
        { clue: "You read it at school.", s: "___", ph: "b _ _ _", a: ["book"] },
        { clue: "The colour of the sky on a sunny day.", s: "___", ph: "b _ _ _", a: ["blue"] },
        { clue: "A long yellow fruit. Monkeys love it!", s: "___", ph: "b _ _ _ _ _", a: ["banana"] },
        { clue: "It is big and hot in the sky.", s: "___", ph: "s _ _", a: ["sun"] },
        { clue: "1 + 2 = ?", s: "___", ph: "t _ _ _ _", a: ["three"] },
        { clue: "You sit on it.", s: "___", ph: "c _ _ _ _", a: ["chair"] },
        { clue: "The opposite of “big”.", s: "___", ph: "s _ _ _ _", a: ["small"] },
        { clue: "Milk comes from this animal.", s: "___", ph: "c _ _", a: ["cow"] },
        { clue: "You use it to write.", s: "___", ph: "p _ _ _ _ _", a: ["pencil"] }
      ]
    },
    {
      id: "a1-say", level: "A1", skill: "speaking", type: "speak",
      title: "Say It!",
      label: { es: "Pronunciación · palabras y saludos", en: "Pronunciation · words and greetings" },
      desc: { es: "Escucha el modelo y dilo en voz alta. La web te escucha.", en: "Listen to the model and say it aloud. The website listens to you." },
      items: ["Hello", "Thank you", "Good morning", "Goodbye", "I like apples", "Nice to meet you", "I am seven", "My dog is brown"].map(s => ({ say: s }))
    },

    /* =================== A2 · Segundo ciclo =================== */
    {
      id: "a2-jobs", level: "A2", skill: "vocabulary", type: "match",
      title: "Jobs Match",
      label: { es: "Unir palabra y definición", en: "Match word and meaning" },
      desc: { es: "Une cada profesión con lo que hace.", en: "Match each job with what it does." },
      pairs: [
        ["teacher", "works at a school"], ["doctor", "helps sick people"], ["farmer", "works with animals and plants"],
        ["chef", "cooks food in a restaurant"], ["firefighter", "puts out fires"], ["pilot", "flies planes"],
        ["vet", "looks after sick animals"], ["dentist", "checks your teeth"]
      ],
      size: 6
    },
    {
      id: "a2-food", level: "A2", skill: "vocabulary", type: "sort",
      title: "Food Groups",
      label: { es: "Clasificar palabras", en: "Word sorting" },
      desc: { es: "Clasifica cada alimento: fruta, verdura o bebida.", en: "Sort each item: fruit, vegetables or drinks." },
      groups: ["Fruit", "Vegetables", "Drinks"],
      items: [
        { w: "orange", g: 0 }, { w: "grapes", g: 0 }, { w: "strawberry", g: 0 }, { w: "pear", g: 0 },
        { w: "carrot", g: 1 }, { w: "potato", g: 1 }, { w: "lettuce", g: 1 }, { w: "onion", g: 1 },
        { w: "water", g: 2 }, { w: "juice", g: 2 }, { w: "milk", g: 2 }, { w: "tea", g: 2 }
      ],
      max: 10
    },
    {
      id: "a2-routines", level: "A2", skill: "grammar", type: "quiz",
      title: "My Daily Routine",
      label: { es: "Present simple · there is / are", en: "Present simple · there is / are" },
      desc: { es: "Rutinas diarias con present simple y there is / there are.", en: "Daily routines with present simple and there is / there are." },
      items: [
        { q: "She ___ to school every day.", o: ["goes", "go", "going", "gone"], a: 0 },
        { q: "I ___ my teeth after breakfast.", o: ["brush", "brushes", "brushing", "brushed"], a: 0 },
        { q: "___ there a park near your house?", o: ["Is", "Are", "Do", "Does"], a: 0 },
        { q: "There ___ twenty pupils in my class.", o: ["are", "is", "be", "am"], a: 0 },
        { q: "My dad ___ coffee in the morning.", o: ["drinks", "drink", "drinking", "to drink"], a: 0 },
        { q: "___ you play football on Saturdays?", o: ["Do", "Does", "Are", "Is"], a: 0 },
        { q: "Tom doesn’t ___ vegetables.", o: ["like", "likes", "liking", "liked"], a: 0 },
        { q: "We have lunch ___ two o’clock.", o: ["at", "on", "in", "to"], a: 0 },
        { q: "My birthday is ___ June.", o: ["in", "at", "on", "to"], a: 0 },
        { q: "He never ___ late for school.", o: ["is", "are", "be", "am"], a: 0 }
      ]
    },
    {
      id: "a2-lucy", level: "A2", skill: "reading", type: "reading", fixed: true,
      title: "Lucy’s Weekend",
      label: { es: "Lectura · verdadero o falso", en: "Reading · true or false" },
      desc: { es: "Lee cómo pasa Lucy el fin de semana y comprueba las frases.", en: "Read about Lucy’s weekend and check the sentences." },
      passage: {
        title: "Lucy’s Weekend",
        text: "On Saturdays, Lucy gets up at nine o’clock. She has breakfast with her family: toast and orange juice. Then she goes to the park with her friend Sam. They ride their bikes and play basketball. In the afternoon, Lucy visits her grandparents. Her grandma makes a delicious chocolate cake. On Sundays, Lucy does her homework and reads a book before bed."
      },
      items: [
        { q: "Lucy gets up at eight o’clock on Saturdays.", o: ["True", "False"], a: 1 },
        { q: "She drinks orange juice for breakfast.", o: ["True", "False"], a: 0 },
        { q: "Lucy goes to the park with her brother.", o: ["True", "False"], a: 1 },
        { q: "Lucy and Sam ride their bikes.", o: ["True", "False"], a: 0 },
        { q: "Her grandma makes a chocolate cake.", o: ["True", "False"], a: 0 },
        { q: "Lucy does her homework on Saturdays.", o: ["True", "False"], a: 1 }
      ]
    },
    {
      id: "a2-time", level: "A2", skill: "listening", type: "listen", kind: "clock",
      title: "What Time Is It?",
      label: { es: "Escuchar la hora", en: "Telling the time" },
      desc: { es: "Escucha la hora y elige el reloj correcto.", en: "Listen to the time and choose the right clock." },
      items: [
        { say: "It's half past three.", answer: "3:30", distract: ["3:15", "2:30", "3:45"] },
        { say: "It's quarter past seven.", answer: "7:15", distract: ["7:45", "6:15", "7:30"] },
        { say: "It's nine o'clock.", answer: "9:00", distract: ["9:30", "10:00", "8:00"] },
        { say: "It's quarter to five.", answer: "4:45", distract: ["5:45", "5:15", "4:15"] },
        { say: "It's half past eleven.", answer: "11:30", distract: ["12:30", "11:15", "10:30"] },
        { say: "It's twenty past two.", answer: "2:20", distract: ["2:40", "12:20", "2:12"] },
        { say: "It's quarter to twelve.", answer: "11:45", distract: ["12:15", "12:45", "11:15"] },
        { say: "It's ten past eight.", answer: "8:10", distract: ["8:50", "10:08", "8:20"] }
      ]
    },
    {
      id: "a2-days", level: "A2", skill: "listening", type: "gap",
      title: "Days & Months Dictation",
      label: { es: "Dictado", en: "Dictation" },
      desc: { es: "Escucha y escribe el día de la semana o el mes.", en: "Listen and write the day of the week or the month." },
      items: ["Monday", "Wednesday", "Thursday", "Saturday", "Sunday", "February", "March", "July", "October", "December"].map(w => ({ s: "___", say: w, a: [w.toLowerCase()] }))
    },
    {
      id: "a2-spell", level: "A2", skill: "writing", type: "spell",
      title: "Spell It!",
      label: { es: "Ortografía", en: "Spelling" },
      desc: { es: "Ordena las letras para formar la palabra.", en: "Put the letters in order to make the word." },
      items: [
        { word: "apple", hint: "A red or green fruit." },
        { word: "school", hint: "You go here to learn." },
        { word: "teacher", hint: "This person helps you learn." },
        { word: "monday", hint: "The first day of the school week." },
        { word: "kitchen", hint: "You cook in this room." },
        { word: "friend", hint: "A person you like and play with." },
        { word: "water", hint: "You drink it when you are thirsty." },
        { word: "winter", hint: "The coldest season." },
        { word: "breakfast", hint: "The first meal of the day." },
        { word: "library", hint: "A place with lots of books." }
      ]
    },
    {
      id: "a2-about-me", level: "A2", skill: "writing", type: "compose",
      title: "All About Me",
      label: { es: "Escritura guiada", en: "Guided writing" },
      desc: { es: "Completa las frases y crea un texto sobre ti. Puedes copiarlo o descargarlo para tu profe.", en: "Complete the sentences to create a text about you. Copy or download it for your teacher." },
      prompt: "Complete the sentences about you. Then read your text!",
      frames: [
        "My name is ___.",
        "I am ___ years old.",
        "I live in ___.",
        "My favourite food is ___.",
        "In my free time, I like ___.",
        "My best friend is ___.",
        "When I grow up, I want to be ___."
      ]
    },
    {
      id: "a2-read-aloud", level: "A2", skill: "speaking", type: "speak",
      title: "Read Aloud",
      label: { es: "Pronunciación · frases", en: "Pronunciation · sentences" },
      desc: { es: "Lee las frases en voz alta y comprueba tu pronunciación.", en: "Read the sentences aloud and check your pronunciation." },
      items: ["I get up at seven o'clock", "My favourite subject is English", "There are twenty pupils in my class", "She plays tennis on Fridays", "Can I have some water please", "I live in a big city", "We have lunch at two", "What time is it"].map(s => ({ say: s }))
    },

    /* =================== B1 · Tercer ciclo =================== */
    {
      id: "b1-planet", level: "B1", skill: "vocabulary", type: "match",
      title: "Planet Words",
      label: { es: "CLIL · medio ambiente", en: "CLIL · environment" },
      desc: { es: "Une el vocabulario científico con su definición.", en: "Match the science vocabulary with its definition." },
      pairs: [
        ["recycle", "to use something again in a new way"], ["pollution", "dirty air, water or land"],
        ["habitat", "the natural home of an animal or plant"], ["endangered", "in danger of disappearing forever"],
        ["renewable", "energy that never runs out, like solar"], ["drought", "a long time without rain"],
        ["deforestation", "cutting down lots of trees"], ["climate", "the usual weather in a place"]
      ],
      size: 6
    },
    {
      id: "b1-builder", level: "B1", skill: "grammar", type: "build",
      title: "Sentence Builder",
      label: { es: "Orden de la frase", en: "Word order" },
      desc: { es: "Toca las palabras en orden para construir la frase.", en: "Tap the words in order to build the sentence." },
      items: [
        "Yesterday we visited the science museum.",
        "My sister didn't go to the party.",
        "Did you watch the film last night?",
        "The children were playing in the garden.",
        "I have never been to London.",
        "She is taller than her brother.",
        "We are going to plant a tree tomorrow.",
        "What did you have for dinner?"
      ]
    },
    {
      id: "b1-past", level: "B1", skill: "grammar", type: "gap",
      title: "Past Simple Challenge",
      label: { es: "Completar con el pasado", en: "Fill the gap" },
      desc: { es: "Escribe el verbo en pasado. Incluye verbos irregulares.", en: "Write the verb in the past. Includes irregular verbs." },
      items: [
        { s: "Last summer I ___ to the beach with my family.", v: "go", a: ["went"] },
        { s: "We ___ a big sandcastle.", v: "build", a: ["built"] },
        { s: "My brother ___ a lot of photos.", v: "take", a: ["took"] },
        { s: "Yesterday it ___ all day.", v: "rain", a: ["rained"] },
        { s: "She ___ a letter to her pen friend in Italy.", v: "write", a: ["wrote"] },
        { s: "They ___ football after school.", v: "play", a: ["played"] },
        { s: "I ___ my homework before dinner.", v: "finish", a: ["finished"] },
        { s: "The teacher ___ us an interesting story.", v: "tell", a: ["told"] },
        { s: "We ___ very tired after the trip.", v: "be", a: ["were"] },
        { s: "He ___ a strange noise in the night.", v: "hear", a: ["heard"] }
      ]
    },
    {
      id: "b1-regular", level: "B1", skill: "grammar", type: "sort",
      title: "Regular or Irregular?",
      label: { es: "Clasificar verbos en pasado", en: "Sorting past verbs" },
      desc: { es: "Clasifica cada verbo en pasado: regular (-ed) o irregular.", en: "Sort each past verb: regular (-ed) or irregular." },
      groups: ["Regular (-ed)", "Irregular"],
      items: [
        { w: "played", g: 0 }, { w: "walked", g: 0 }, { w: "visited", g: 0 }, { w: "watched", g: 0 }, { w: "cleaned", g: 0 }, { w: "jumped", g: 0 },
        { w: "went", g: 1 }, { w: "ate", g: 1 }, { w: "saw", g: 1 }, { w: "took", g: 1 }, { w: "bought", g: 1 }, { w: "wrote", g: 1 }, { w: "swam", g: 1 }, { w: "made", g: 1 }
      ],
      max: 10
    },
    {
      id: "b1-water", level: "B1", skill: "reading", type: "reading",
      title: "CLIL Reading: The Water Cycle",
      label: { es: "CLIL · Natural Science", en: "CLIL · Natural Science" },
      desc: { es: "Lee un texto de ciencias y responde a las preguntas.", en: "Read a science text and answer the questions." },
      passage: {
        title: "The Water Cycle",
        text: "Water is always moving around our planet. First, the Sun heats the water in seas, rivers and lakes, and it turns into water vapour. This is called evaporation. The vapour rises into the sky, where it cools down and turns into tiny drops of water. These drops form clouds. This is condensation. When the drops get too heavy, they fall back to the ground as rain, snow or hail. This is precipitation. Finally, the water flows into rivers and seas, or goes under the ground, and the cycle starts again."
      },
      items: [
        { q: "What heats the water in seas and rivers?", o: ["The Sun", "The wind", "The clouds", "The Moon"], a: 0 },
        { q: "When water turns into vapour, it is called…", o: ["evaporation", "condensation", "precipitation", "collection"], a: 0 },
        { q: "What do tiny drops of water form in the sky?", o: ["Clouds", "Rivers", "Rainbows", "Mountains"], a: 0 },
        { q: "Rain, snow and hail are examples of…", o: ["precipitation", "evaporation", "condensation", "vapour"], a: 0 },
        { q: "Why do the drops fall to the ground?", o: ["They get too heavy.", "They get too hot.", "The wind stops.", "The Sun goes down."], a: 0 },
        { q: "The text says the water cycle…", o: ["starts again and again.", "happens only in winter.", "stops in the sea.", "only happens in rivers."], a: 0 }
      ]
    },
    {
      id: "b1-etwinning", level: "B1", skill: "reading", type: "reading", fixed: true,
      title: "Our eTwinning Project",
      label: { es: "Lectura · verdadero o falso", en: "Reading · true or false" },
      desc: { es: "Lee sobre un proyecto entre un cole de Córdoba y otro de Italia.", en: "Read about a project between a school in Córdoba and one in Italy." },
      passage: {
        title: "Our eTwinning Project",
        text: "This year, our class in Córdoba is working on an eTwinning project with a school in Verona, Italy. Every two weeks, we have a video call with our Italian friends. We speak in English because it is the language we share. In the first part of the project, we made a digital map of our towns and recorded short videos about our favourite places. Next month, we are going to write a recipe book with typical dishes from Spain and Italy. Our teacher says that working with another country helps us to use English in real life and to learn about other cultures."
      },
      items: [
        { q: "The partner school is in France.", o: ["True", "False"], a: 1 },
        { q: "The classes have a video call every week.", o: ["True", "False"], a: 1 },
        { q: "The pupils speak English in the video calls.", o: ["True", "False"], a: 0 },
        { q: "They made a digital map of their towns.", o: ["True", "False"], a: 0 },
        { q: "They have already finished the recipe book.", o: ["True", "False"], a: 1 },
        { q: "The project helps pupils use English in real life.", o: ["True", "False"], a: 0 }
      ]
    },
    {
      id: "b1-listen-complete", level: "B1", skill: "listening", type: "gap",
      title: "Listen & Complete",
      label: { es: "Escuchar y completar", en: "Listen and complete" },
      desc: { es: "Escucha la frase completa y escribe la palabra que falta.", en: "Listen to the whole sentence and write the missing word." },
      items: [
        { s: "The Pacific is the ___ ocean in the world.", say: "The Pacific is the largest ocean in the world.", a: ["largest"] },
        { s: "Plants need water, light and ___ to grow.", say: "Plants need water, light and air to grow.", a: ["air"] },
        { s: "We ___ to the museum last Friday.", say: "We went to the museum last Friday.", a: ["went"] },
        { s: "My brother is ___ than me.", say: "My brother is taller than me.", a: ["taller"] },
        { s: "Bees are very important for ___.", say: "Bees are very important for nature.", a: ["nature"] },
        { s: "I have ___ finished my project.", say: "I have already finished my project.", a: ["already"] },
        { s: "It was raining, so we ___ at home.", say: "It was raining, so we stayed at home.", a: ["stayed"] },
        { s: "The Earth goes around the ___.", say: "The Earth goes around the Sun.", a: ["sun"] }
      ]
    },
    {
      id: "b1-best-day", level: "B1", skill: "writing", type: "compose",
      title: "My Best Day Ever",
      label: { es: "Redacción libre", en: "Free writing" },
      desc: { es: "Escribe un texto sobre tu mejor día. La web revisa la extensión, los conectores y el pasado.", en: "Write about your best day. The website checks length, linking words and the past simple." },
      prompt: "Write about the best day of your life. Where were you? Who were you with? What did you do? How did you feel?",
      starters: ["First,", "Then,", "After that,", "Finally,", "I felt"],
      criteria: [
        { type: "words", min: 40, es: "Escribe al menos 40 palabras", en: "Write at least 40 words" },
        { type: "list", min: 2, words: ["first", "then", "after that", "later", "finally", "next", "because", "but", "so"], es: "Usa 2 conectores (first, then, finally…)", en: "Use 2 linking words (first, then, finally…)" },
        { type: "past", min: 4, es: "Usa 4 verbos en pasado", en: "Use 4 verbs in the past" },
        { type: "list", min: 1, words: ["happy", "excited", "tired", "proud", "amazing", "fun", "great", "surprised", "nervous", "wonderful"], es: "Di cómo te sentiste (happy, excited…)", en: "Say how you felt (happy, excited…)" }
      ]
    },
    {
      id: "b1-speak", level: "B1", skill: "speaking", type: "speak",
      title: "Speak Up!",
      label: { es: "Pronunciación · frases y trabalenguas", en: "Pronunciation · sentences and tongue twisters" },
      desc: { es: "Frases más largas y trabalenguas para practicar la fluidez.", en: "Longer sentences and tongue twisters to practise fluency." },
      items: ["She sells seashells by the seashore", "Yesterday I visited my grandparents", "We should recycle plastic bottles", "If it rains we will stay at home", "The water cycle never stops", "I have never been to London", "Red lorry yellow lorry", "Bees are important for our planet"].map(s => ({ say: s }))
    }
  ];

  /* ---------------- HELPERS ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"“”]/g, "").replace(/\s+/g, " ").trim();
  const words = s => norm(s).split(" ").filter(Boolean);
  const lang = () => document.documentElement.lang === "en" ? "en" : "es";
  const T = {
    es: { q: "Pregunta", of: "de", score: "Puntos", next: "Siguiente", check: "Comprobar", clear: "Borrar", finish: "Ver resultado",
      good: ["Well done!", "Great job!", "Excellent!", "Brilliant!", "Super!"], bad: "Not quite. La respuesta correcta es:",
      again: "Jugar otra vez", back: "Volver al English Lab", listen: "Escuchar", noAudio: "Tu navegador no reproduce audio. Lee la frase:",
      moves: "Movimientos", pairs: "Parejas", play: "Jugar", best: "Mejor resultado", type: "Escribe aquí", build: "Toca las palabras en orden…",
      spell: "Toca las letras en orden…", readText: "Leer el texto", r3: "Amazing work!", r2: "Very good!", r1: "Good try!", r0: "Keep practising!",
      result: "Has conseguido", all: "Todas", activities: "actividades", activity: "actividad",
      listenWrite: "Escucha y escribe la palabra.", sortQ: "¿En qué grupo va esta palabra?", matchQ: "Toca una palabra y después su significado.",
      mistakes: "Errores", record: "Hablar", recording: "Te escucho…", heard: "He entendido:", tryAgain: "Casi. Inténtalo otra vez.",
      skip: "Saltar", noMic: "Tu navegador no permite el reconocimiento de voz (prueba con Chrome, Edge o Safari). Escucha el modelo, repítelo en voz alta y valóralo tú:",
      micDenied: "No hay permiso para usar el micrófono. Actívalo en el navegador o valora tú mismo tu pronunciación:",
      selfOk: "Lo he dicho bien", selfNo: "Necesito practicar", sayThis: "Di en voz alta:",
      wordsN: "palabras", done: "Terminar", copy: "Copiar texto", copied: "Copiado", download: "Descargar", yourText: "Tu texto",
      checklist: "Lista de control", starters: "Ideas para empezar:", fillAll: "Completa todas las frases.", needText: "Escribe tu texto antes de terminar." },
    en: { q: "Question", of: "of", score: "Score", next: "Next", check: "Check", clear: "Clear", finish: "See result",
      good: ["Well done!", "Great job!", "Excellent!", "Brilliant!", "Super!"], bad: "Not quite. The right answer is:",
      again: "Play again", back: "Back to English Lab", listen: "Listen", noAudio: "Your browser can’t play audio. Read the sentence:",
      moves: "Moves", pairs: "Pairs", play: "Play", best: "Best score", type: "Type here", build: "Tap the words in order…",
      spell: "Tap the letters in order…", readText: "Read the text", r3: "Amazing work!", r2: "Very good!", r1: "Good try!", r0: "Keep practising!",
      result: "You got", all: "All", activities: "activities", activity: "activity",
      listenWrite: "Listen and write the word.", sortQ: "Which group does this word go in?", matchQ: "Tap a word, then its meaning.",
      mistakes: "Mistakes", record: "Speak", recording: "Listening…", heard: "I heard:", tryAgain: "Almost. Try again.",
      skip: "Skip", noMic: "Your browser doesn’t support speech recognition (try Chrome, Edge or Safari). Listen to the model, say it aloud and rate yourself:",
      micDenied: "Microphone access is blocked. Allow it in your browser or rate your own pronunciation:",
      selfOk: "I said it well", selfNo: "I need more practice", sayThis: "Say it aloud:",
      wordsN: "words", done: "Finish", copy: "Copy text", copied: "Copied", download: "Download", yourText: "Your text",
      checklist: "Checklist", starters: "Ideas to start:", fillAll: "Complete all the sentences.", needText: "Write your text before you finish." }
  };
  const t = k => T[lang()][k];

  const store = {
    get(id) { try { return JSON.parse(localStorage.getItem("evw-best-" + id)); } catch (e) { return null; } },
    set(id, v) { try { const old = store.get(id); if (!old || v.pct > old.pct) localStorage.setItem("evw-best-" + id, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };

  /* ---------------- SPEECH (síntesis) ---------------- */
  const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let voice = null;
  function pickVoice() {
    if (!canSpeak) return;
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  }
  if (canSpeak) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text, btn) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : "en-GB";
    if (voice) u.voice = voice;
    u.rate = 0.85;
    if (btn) { btn.classList.add("playing"); u.onend = u.onerror = () => btn.classList.remove("playing"); }
    speechSynthesis.speak(u);
  }
  const LISTEN_SVG = '<span class="ico"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z M16 8.5a5 5 0 010 7 M18.5 6a8.5 8.5 0 010 12"/></svg></span>';
  const MIC_SVG = `<span class="ico"><svg viewBox="0 0 24 24">${ICON.speaking}</svg></span>`;
  function listenButton(text) {
    return `<button class="listen-btn" data-say="${esc(text)}">${LISTEN_SVG}${t("listen")}</button>
      ${canSpeak ? "" : `<p class="listen-fallback">${t("noAudio")} <strong>${esc(text)}</strong></p>`}`;
  }
  function bindListen(autoplay) {
    const lb = $(".listen-btn", body);
    if (!lb) return;
    lb.addEventListener("click", () => speak(lb.dataset.say, lb));
    if (autoplay) setTimeout(() => speak(lb.dataset.say, lb), 350);
  }

  /* ---------------- SPEECH (reconocimiento) ---------------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  /* ---------------- LIST RENDER ---------------- */
  const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
  let skillFilter = "all";

  function renderFilter(level) {
    const host = $("#skill-filter");
    if (!host) return;
    const present = SKILL_ORDER.filter(s => GAMES.some(g => g.level === level && g.skill === s));
    if (skillFilter !== "all" && !present.includes(skillFilter)) skillFilter = "all";
    host.innerHTML = [`<button data-skill="all" aria-pressed="${skillFilter === "all"}">${t("all")}</button>`]
      .concat(present.map(s => `<button data-skill="${s}" aria-pressed="${skillFilter === s}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[s]}</svg>${SKILLS[s].name}</button>`))
      .join("");
  }

  function renderList(level) {
    const host = $("#game-list");
    const L = lang();
    renderFilter(level);
    host.style.setProperty("--lv", LEVEL_COLOR[level]);
    let n = 0;
    host.innerHTML = SKILL_ORDER.map(skill => {
      const list = GAMES.filter(g => g.level === level && g.skill === skill);
      if (!list.length) return "";
      const hidden = skillFilter !== "all" && skillFilter !== skill;
      const rows = list.map(g => {
        n++;
        const best = store.get(g.id);
        return `<article class="game-row">
          <span class="g-num">${String(n).padStart(2, "0")}</span>
          <div><h4 class="g-title">${esc(g.title)}</h4><span class="g-type">${esc(g.label[L])}</span></div>
          <p class="g-desc">${esc(g.desc[L])}${best ? `<span class="g-best">${t("best")}: ${best.score}/${best.total}</span>` : ""}</p>
          <button class="g-play" data-game="${g.id}" aria-label="${t("play")}: ${esc(g.title)}">${PLAY_ICON}</button>
        </article>`;
      }).join("");
      return `<section class="skill-group" data-skill="${skill}" ${hidden ? "hidden" : ""}>
        <header class="skill-head">
          <svg viewBox="0 0 24 24" aria-hidden="true">${ICON[skill]}</svg>
          <h3>${SKILLS[skill].name}</h3>
          <p>${esc(SKILLS[skill][L])}</p>
          <span class="skill-count">${list.length} ${list.length === 1 ? t("activity") : t("activities")}</span>
        </header>
        <div class="skill-games">${rows}</div>
      </section>`;
    }).join("");
  }

  document.addEventListener("click", e => {
    const f = e.target.closest("#skill-filter button");
    if (!f) return;
    skillFilter = f.dataset.skill;
    renderList(currentLevel());
  });

  /* ---------------- PLAYER ---------------- */
  const dlg = $("#player");
  const body = $("#player-body");
  const bar = $("#player-bar");
  let state = null;
  let recognizer = null;

  function open(id) {
    const g = GAMES.find(x => x.id === id);
    if (!g) return;
    dlg.style.setProperty("--lv", LEVEL_COLOR[g.level]);
    $("#player-level").textContent = g.level;
    $("#player-title").textContent = g.title;
    start(g);
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function stopAudio() {
    if (canSpeak) speechSynthesis.cancel();
    if (recognizer) { try { recognizer.abort(); } catch (e) { /* ignorar */ } recognizer = null; }
  }
  function close() {
    stopAudio();
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
  }
  dlg.addEventListener("close", () => { document.body.style.overflow = ""; stopAudio(); renderList(currentLevel()); });
  $("#player-close").addEventListener("click", close);
  dlg.addEventListener("click", e => { if (e.target === dlg) close(); });

  function currentLevel() {
    const sel = document.querySelector('.level-tab[aria-selected="true"]');
    return sel ? sel.dataset.level : "A1";
  }

  function start(g) {
    stopAudio();
    let items;
    if (g.type === "memory" || g.type === "match") items = shuffle(g.pairs).slice(0, g.size);
    else if (g.type === "compose") items = [g];
    else items = shuffle(g.items).slice(0, Math.min(g.items.length, g.max || 8));
    state = { g, items, i: 0, score: 0 };
    if (g.type === "memory") return memory();
    if (g.type === "match") return match();
    if (g.type === "compose") return compose();
    step();
  }

  function setProgress() { bar.style.width = (state.i / state.items.length * 100) + "%"; }
  function meta() {
    return `<p class="q-meta"><span>${t("q")} ${state.i + 1} ${t("of")} ${state.items.length}</span><span>${t("score")}: ${state.score}</span></p>`;
  }

  function step() {
    stopAudio();
    setProgress();
    if (state.i >= state.items.length) return result(state.score, state.items.length);
    const fn = { quiz, reading: quiz, listen, spell: builder, build: builder, gap, sort, speak: speakTask }[state.g.type];
    fn(state.items[state.i]);
  }

  function feedback(ok, correctText) {
    const fb = $(".feedback", body);
    const last = state.i === state.items.length - 1;
    const goods = t("good");
    fb.innerHTML = (ok
      ? `<p class="good">${goods[Math.floor(Math.random() * goods.length)]}</p>`
      : `<p class="bad">${t("bad")} <span>${esc(correctText)}</span></p>`) +
      `<button class="btn btn-primary btn-sm" id="next-btn">${last ? t("finish") : t("next")}</button>`;
    if (ok) state.score++;
    const sc = $(".q-meta span:last-child", body);
    if (sc) sc.textContent = `${t("score")}: ${state.score}`;
    $("#next-btn").addEventListener("click", () => { state.i++; step(); });
    $("#next-btn").focus({ preventScroll: true });
  }

  /* --- opción múltiple (quiz + reading) --- */
  function quiz(item) {
    const raw = item.o.map((text, idx) => ({ text, ok: idx === item.a }));
    const opts = state.g.fixed ? raw : shuffle(raw);
    const p = state.g.passage;
    const passage = p ? `<div class="passage"><details ${state.i === 0 ? "open" : ""}><summary>${t("readText")}: ${esc(p.title)}</summary><p>${esc(p.text)}</p></details></div>` : "";
    body.innerHTML = `${passage}${meta()}<p class="q-text">${esc(item.q)}</p>
      <div class="options ${state.g.fixed ? "compact" : ""}">${opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o.text)}</button>`).join("")}</div>
      <div class="feedback"></div>`;
    bindOptions(opts, item.o[item.a]);
  }

  function bindOptions(opts, correctText) {
    body.querySelectorAll(".opt").forEach(btn => btn.addEventListener("click", () => {
      const o = opts[+btn.dataset.k];
      body.querySelectorAll(".opt").forEach(b => { b.disabled = true; if (opts[+b.dataset.k].ok) b.classList.add("correct"); });
      if (!o.ok) btn.classList.add("wrong");
      feedback(o.ok, correctText);
    }));
  }

  /* --- listening con opciones --- */
  function listen(item) {
    const g = state.g;
    let opts;
    if (g.kind === "colour") {
      const others = shuffle(Object.keys(COLOURS).filter(c => c !== item.answer)).slice(0, 3);
      opts = shuffle([item.answer, ...others]).map(c => ({ value: c, ok: c === item.answer }));
    } else {
      opts = shuffle([item.answer, ...item.distract]).map(c => ({ value: c, ok: c === item.answer }));
    }
    const optHtml = opts.map((o, k) => g.kind === "colour"
      ? `<button class="opt swatch" data-k="${k}" aria-label="${t("q")} ${k + 1}"><i style="background:${COLOURS[o.value]}"></i></button>`
      : `<button class="opt clock" data-k="${k}">${o.value}</button>`).join("");
    body.innerHTML = `${meta()}${listenButton(item.say)}
      <div class="options compact">${optHtml}</div>
      <div class="feedback"></div>`;
    bindListen(true);
    bindOptions(opts, g.kind === "colour" ? item.answer : `${item.answer} — ${item.say}`);
  }

  /* --- deletreo y constructor de frases (tocar en orden) --- */
  function builder(item) {
    const isSpell = state.g.type === "spell";
    const target = isSpell ? item.word : item;
    const pieces = isSpell ? target.split("") : target.split(" ");
    let mixed = shuffle(pieces.map((p, idx) => ({ p, idx })));
    let guard = 0;
    while (mixed.map(m => m.p).join("") === pieces.join("") && guard++ < 10) mixed = shuffle(mixed);
    body.innerHTML = `${meta()}
      ${isSpell ? `<p class="q-text">${esc(item.hint)}</p>` : ""}
      <div class="${isSpell ? "spell" : ""}">
        <div class="answer-line" id="answer" data-placeholder="${isSpell ? t("spell") : t("build")}"></div>
        <div class="bank" id="bank">${mixed.map((m, k) => `<button class="chip" data-k="${k}">${esc(m.p)}</button>`).join("")}</div>
      </div>
      <div class="row-actions"><button class="btn btn-ghost btn-sm" id="clear-btn">${t("clear")}</button><button class="btn btn-primary btn-sm" id="check-btn">${t("check")}</button></div>
      <div class="feedback"></div>`;
    const answer = $("#answer"), bank = $("#bank");
    const chosen = [];
    let locked = false;
    const draw = () => {
      answer.innerHTML = chosen.map((k, pos) => `<button class="chip" data-pos="${pos}">${esc(mixed[k].p)}</button>`).join("");
      bank.querySelectorAll(".chip").forEach(c => c.classList.toggle("used", chosen.includes(+c.dataset.k)));
    };
    bank.addEventListener("click", e => {
      const c = e.target.closest(".chip"); if (!c || locked || c.classList.contains("used")) return;
      chosen.push(+c.dataset.k); draw();
    });
    answer.addEventListener("click", e => {
      const c = e.target.closest(".chip"); if (!c || locked) return;
      chosen.splice(+c.dataset.pos, 1); draw();
    });
    $("#clear-btn").addEventListener("click", () => { if (locked) return; chosen.length = 0; draw(); });
    $("#check-btn").addEventListener("click", () => {
      if (locked || chosen.length !== pieces.length) return;
      locked = true;
      const built = chosen.map(k => mixed[k].p).join(isSpell ? "" : " ");
      const ok = built.toLowerCase() === target.toLowerCase();
      answer.classList.add(ok ? "correct" : "wrong");
      $(".row-actions", body).remove();
      feedback(ok, isSpell ? target.toUpperCase() : target);
    });
  }

  /* --- escribir: huecos, dictado y palabras con pista --- */
  function gap(item) {
    const [a, b] = item.s.split("___");
    const solo = !a.trim() && !b.trim();
    const clue = item.clue ? `<p class="q-text">${esc(item.clue)}</p>` : (item.say && solo ? `<p class="q-hint">${t("listenWrite")}</p>` : "");
    const ph = item.ph || (item.v ? `(${item.v})` : t("type"));
    body.innerHTML = `${meta()}${clue}${item.say ? listenButton(item.say) : ""}
      <p class="gap-sentence ${solo ? "solo" : ""}">${esc(a)}<input class="gap-input" id="gap" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${t("type")}" placeholder="${esc(ph)}">${esc(b)}</p>
      <div class="row-actions"><button class="btn btn-primary btn-sm" id="check-btn">${t("check")}</button></div>
      <div class="feedback"></div>`;
    bindListen(!!item.say);
    const input = $("#gap");
    const check = () => {
      const val = norm(input.value);
      if (!val) return;
      const ok = item.a.some(x => norm(x) === val);
      input.classList.add(ok ? "correct" : "wrong");
      input.readOnly = true;
      $(".row-actions", body).remove();
      feedback(ok, item.a[0]);
    };
    $("#check-btn").addEventListener("click", check);
    input.addEventListener("keydown", e => { if (e.key === "Enter" && !input.readOnly) { e.preventDefault(); check(); } });
    if (window.matchMedia("(pointer: fine)").matches) input.focus({ preventScroll: true });
  }

  /* --- clasificar en grupos --- */
  function sort(item) {
    const g = state.g;
    if (state.i === 0) state.bins = g.groups.map(() => []);
    const hint = g.hint ? `<p class="q-hint">${esc(g.hint[lang()])}</p>` : "";
    body.innerHTML = `${meta()}<p class="q-hint">${t("sortQ")}</p>${hint}
      <p class="sort-word">${esc(item.w)}</p>
      <div class="sort-groups" style="--n:${g.groups.length}">
        ${g.groups.map((name, k) => `<div class="bin">
          <button class="opt bin-btn" data-k="${k}">${esc(name)}</button>
          <div class="bin-items">${state.bins[k].map(x => `<span class="${x.ok ? "ok" : "ko"}">${esc(x.w)}</span>`).join("")}</div>
        </div>`).join("")}
      </div>
      <div class="feedback"></div>`;
    body.querySelectorAll(".bin-btn").forEach(btn => btn.addEventListener("click", () => {
      const k = +btn.dataset.k;
      const ok = k === item.g;
      body.querySelectorAll(".bin-btn").forEach(b => { b.disabled = true; if (+b.dataset.k === item.g) b.classList.add("correct"); });
      if (!ok) btn.classList.add("wrong");
      state.bins[item.g].push({ w: item.w, ok });
      const binEl = body.querySelectorAll(".bin-items")[item.g];
      binEl.insertAdjacentHTML("beforeend", `<span class="${ok ? "ok" : "ko"} new">${esc(item.w)}</span>`);
      feedback(ok, `${item.w} → ${g.groups[item.g]}`);
    }));
  }

  /* --- unir palabra y significado --- */
  function match() {
    const pairs = state.items;
    const right = shuffle(pairs.map((p, idx) => ({ text: p[1], idx })));
    let sel = null, done = 0, mistakes = 0;
    bar.style.width = "0%";
    body.innerHTML = `<p class="q-hint">${t("matchQ")}</p>
      <p class="memory-meta"><span id="mt-pairs">${t("pairs")}: 0/${pairs.length}</span><span id="mt-miss">${t("mistakes")}: 0</span></p>
      <div class="match">
        <div class="match-col">${pairs.map((p, idx) => `<button class="m-item m-left" data-idx="${idx}">${esc(p[0])}</button>`).join("")}</div>
        <div class="match-col">${right.map(r => `<button class="m-item m-right" data-idx="${r.idx}">${esc(r.text)}</button>`).join("")}</div>
      </div>`;
    const lefts = body.querySelectorAll(".m-left");
    lefts.forEach(b => b.addEventListener("click", () => {
      if (b.classList.contains("done")) return;
      lefts.forEach(x => x.classList.remove("sel"));
      b.classList.add("sel"); sel = b;
      speak(b.textContent);
    }));
    body.querySelectorAll(".m-right").forEach(b => b.addEventListener("click", () => {
      if (!sel || b.classList.contains("done")) return;
      if (sel.dataset.idx === b.dataset.idx) {
        sel.classList.remove("sel"); sel.classList.add("done"); b.classList.add("done");
        sel.disabled = b.disabled = true; sel = null; done++;
        $("#mt-pairs").textContent = `${t("pairs")}: ${done}/${pairs.length}`;
        bar.style.width = (done / pairs.length * 100) + "%";
        if (done === pairs.length) setTimeout(() => result(Math.max(0, pairs.length - mistakes), pairs.length, `${t("mistakes")}: ${mistakes}`), 600);
      } else {
        mistakes++;
        $("#mt-miss").textContent = `${t("mistakes")}: ${mistakes}`;
        const s = sel;
        s.classList.add("wrong"); b.classList.add("wrong");
        setTimeout(() => { s.classList.remove("wrong"); b.classList.remove("wrong"); }, 600);
      }
    }));
  }

  /* --- speaking: reconocimiento de voz con alternativa de autoevaluación --- */
  function similarity(target, heard) {
    const tw = words(target), hw = words(heard);
    if (!tw.length) return 0;
    let hit = 0;
    const pool = hw.slice();
    tw.forEach(w => { const i = pool.indexOf(w); if (i > -1) { hit++; pool.splice(i, 1); } });
    return hit / tw.length;
  }
  function selfAssess(msg) {
    const box = $(".speak-zone", body);
    box.innerHTML = `<p class="q-hint">${msg}</p>
      <div class="options compact"><button class="opt" data-self="1">${t("selfOk")}</button><button class="opt" data-self="0">${t("selfNo")}</button></div>`;
    box.querySelectorAll("[data-self]").forEach(b => b.addEventListener("click", () => {
      box.querySelectorAll("[data-self]").forEach(x => x.disabled = true);
      b.classList.add(b.dataset.self === "1" ? "correct" : "wrong");
      feedback(b.dataset.self === "1", state.items[state.i].say);
    }));
  }
  function speakTask(item) {
    body.innerHTML = `${meta()}<p class="q-hint">${t("sayThis")}</p>
      <p class="speak-target">${esc(item.say)}</p>
      ${listenButton(item.say)}
      <div class="speak-zone"></div>
      <div class="feedback"></div>`;
    bindListen(false);
    if (!SR) return selfAssess(t("noMic"));
    const zone = $(".speak-zone", body);
    zone.innerHTML = `<button class="listen-btn mic-btn" id="mic-btn">${MIC_SVG}${t("record")}</button>
      <p class="heard" id="heard" aria-live="polite"></p>
      <div class="row-actions center"><button class="btn btn-ghost btn-sm" id="skip-btn">${t("skip")}</button></div>`;
    let tries = 0, finished = false;
    const mic = $("#mic-btn"), heard = $("#heard");
    const finish = ok => {
      if (finished) return; finished = true;
      mic.disabled = true; $("#skip-btn").remove();
      feedback(ok, item.say);
    };
    $("#skip-btn").addEventListener("click", () => { stopAudio(); finish(false); });
    mic.addEventListener("click", () => {
      if (finished) return;
      stopAudio();
      const rec = new SR();
      recognizer = rec;
      rec.lang = "en-GB"; rec.interimResults = false; rec.maxAlternatives = 4;
      mic.classList.add("playing");
      heard.textContent = t("recording");
      rec.onresult = ev => {
        const alts = Array.from(ev.results[0]).map(a => a.transcript);
        const best = alts.reduce((m, a) => Math.max(m, similarity(item.say, a)), 0);
        heard.innerHTML = `${t("heard")} <strong>“${esc(alts[0])}”</strong>`;
        if (best >= 0.7) finish(true);
        else if (++tries >= 3) finish(false);
        else heard.innerHTML += `<br><span class="bad">${t("tryAgain")}</span>`;
      };
      rec.onerror = ev => {
        mic.classList.remove("playing");
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") selfAssess(t("micDenied"));
        else if (ev.error === "no-speech") heard.textContent = t("tryAgain");
        else heard.textContent = ev.error;
      };
      rec.onend = () => { mic.classList.remove("playing"); recognizer = null; };
      try { rec.start(); } catch (e) { selfAssess(t("noMic")); }
    });
  }

  /* --- composición: escritura guiada (frames) o libre (criterios) --- */
  const IRREGULAR = ["went", "was", "were", "had", "saw", "ate", "took", "made", "got", "came", "bought", "swam", "wrote", "ran", "found", "gave", "felt", "met", "left", "sang", "drank", "rode", "flew", "won", "told", "said", "heard", "thought", "slept", "spent", "built", "caught", "brought", "drove", "sat", "stood", "taught", "wore", "began", "did", "knew", "lost", "paid", "read"];
  function countCriterion(c, text) {
    const w = words(text);
    if (c.type === "words") return w.length;
    if (c.type === "past") return w.filter(x => IRREGULAR.includes(x) || (x.length > 3 && /ed$/.test(x))).length;
    if (c.type === "list") {
      const n = " " + w.join(" ") + " ";
      return c.words.reduce((s, kw) => s + (n.split(" " + kw + " ").length - 1), 0);
    }
    return 0;
  }
  function compose() {
    const g = state.g;
    const L = lang();
    bar.style.width = "0%";
    if (g.frames) {
      body.innerHTML = `<p class="q-text">${esc(g.prompt)}</p>
        <ol class="frames">${g.frames.map((f, k) => {
          const [a, b] = f.split("___");
          return `<li>${esc(a)}<input class="gap-input frame-input" data-k="${k}" autocomplete="off" aria-label="${esc(f)}">${esc(b)}</li>`;
        }).join("")}</ol>
        <p class="form-msg" id="cmp-msg"></p>
        <div class="row-actions"><button class="btn btn-primary btn-sm" id="cmp-done">${t("done")}</button></div>`;
      const inputs = body.querySelectorAll(".frame-input");
      const upd = () => { const f = Array.from(inputs).filter(i => i.value.trim()).length; bar.style.width = (f / inputs.length * 100) + "%"; };
      inputs.forEach(i => i.addEventListener("input", upd));
      $("#cmp-done").addEventListener("click", () => {
        const vals = Array.from(inputs).map(i => i.value.trim());
        const filled = vals.filter(Boolean).length;
        if (!filled) { $("#cmp-msg").textContent = t("fillAll"); return; }
        const text = g.frames.map((f, k) => vals[k] ? f.replace("___", vals[k]) : "").filter(Boolean).join(" ");
        result(filled, g.frames.length, "", text);
      });
      return;
    }
    body.innerHTML = `<p class="q-text">${esc(g.prompt)}</p>
      <p class="q-hint">${t("starters")} ${g.starters.map(s => `<button class="starter" type="button">${esc(s)}</button>`).join(" ")}</p>
      <textarea class="compose-area" id="cmp-text" rows="8" spellcheck="true" lang="en" aria-label="${t("yourText")}"></textarea>
      <div class="compose-foot"><span id="cmp-count">0 ${t("wordsN")}</span></div>
      <h4 class="check-title">${t("checklist")}</h4>
      <ul class="checklist">${g.criteria.map((c, k) => `<li data-k="${k}"><i></i><span>${esc(c[L])}</span><b>0/${c.min}</b></li>`).join("")}</ul>
      <p class="form-msg" id="cmp-msg"></p>
      <div class="row-actions"><button class="btn btn-primary btn-sm" id="cmp-done">${t("done")}</button></div>`;
    const ta = $("#cmp-text");
    const lis = body.querySelectorAll(".checklist li");
    const evaluate = () => {
      let met = 0;
      g.criteria.forEach((c, k) => {
        const n = countCriterion(c, ta.value);
        const ok = n >= c.min;
        if (ok) met++;
        lis[k].classList.toggle("ok", ok);
        lis[k].querySelector("b").textContent = `${Math.min(n, c.min)}/${c.min}`;
      });
      $("#cmp-count").textContent = `${words(ta.value).length} ${t("wordsN")}`;
      bar.style.width = (met / g.criteria.length * 100) + "%";
      return met;
    };
    ta.addEventListener("input", evaluate);
    body.querySelectorAll(".starter").forEach(b => b.addEventListener("click", () => {
      ta.value = (ta.value.trim() ? ta.value.trim() + " " : "") + b.textContent + " ";
      ta.focus(); evaluate();
    }));
    $("#cmp-done").addEventListener("click", () => {
      if (!ta.value.trim()) { $("#cmp-msg").textContent = t("needText"); return; }
      result(evaluate(), g.criteria.length, `${words(ta.value).length} ${t("wordsN")}`, ta.value.trim());
    });
  }

  /* --- memoria --- */
  function memory() {
    const pairs = state.items;
    const cards = shuffle(pairs.flatMap((p, idx) => [{ txt: p[0], idx, es: false }, { txt: p[1], idx, es: true }]));
    let open = [], matched = 0, moves = 0, busy = false;
    bar.style.width = "0%";
    body.innerHTML = `<p class="memory-meta"><span id="mm-moves">${t("moves")}: 0</span><span id="mm-pairs">${t("pairs")}: 0/${pairs.length}</span></p>
      <div class="memory">${cards.map((c, k) => `<button class="card" data-k="${k}" aria-label="Card ${k + 1}">
        <span class="face back"></span><span class="face front ${c.es ? "es" : ""}">${esc(c.txt)}</span></button>`).join("")}</div>`;
    body.querySelector(".memory").addEventListener("click", e => {
      const el = e.target.closest(".card");
      if (!el || busy || el.classList.contains("flipped")) return;
      const c = cards[+el.dataset.k];
      el.classList.add("flipped");
      if (!c.es) speak(c.txt);
      open.push({ el, c });
      if (open.length < 2) return;
      moves++;
      $("#mm-moves").textContent = `${t("moves")}: ${moves}`;
      const [x, y] = open;
      if (x.c.idx === y.c.idx && x.c.es !== y.c.es) {
        x.el.classList.add("matched"); y.el.classList.add("matched");
        open = []; matched++;
        $("#mm-pairs").textContent = `${t("pairs")}: ${matched}/${pairs.length}`;
        bar.style.width = (matched / pairs.length * 100) + "%";
        if (matched === pairs.length) {
          const extra = moves - pairs.length;
          const score = Math.max(1, pairs.length - Math.floor(extra / 2));
          setTimeout(() => result(score, pairs.length, `${t("moves")}: ${moves}`), 700);
        }
      } else {
        busy = true;
        setTimeout(() => { x.el.classList.remove("flipped"); y.el.classList.remove("flipped"); open = []; busy = false; }, 950);
      }
    });
  }

  /* --- resultados --- */
  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>';
  function result(score, total, extra, text) {
    stopAudio();
    bar.style.width = "100%";
    const pct = score / total;
    const stars = pct >= .9 ? 3 : pct >= .65 ? 2 : pct >= .35 ? 1 : 0;
    store.set(state.g.id, { score, total, pct });
    const textBlock = text ? `<div class="passage written"><h3>${t("yourText")}</h3><p id="final-text">${esc(text)}</p></div>
      <div class="row-actions center"><button class="btn btn-ghost btn-sm" id="copy-btn">${t("copy")}</button><button class="btn btn-ghost btn-sm" id="dl-btn">${t("download")}</button></div>` : "";
    body.innerHTML = `<div class="result">
      <div class="stars">${[0, 1, 2].map(i => STAR.replace("<svg", `<svg class="${i < stars ? "on" : ""}"`)).join("")}</div>
      <h3>${t("r" + stars)}</h3>
      <p class="score">${t("result")} ${score}/${total}${extra ? " · " + extra : ""}</p>
      ${textBlock}
      <div class="row-actions center"><button class="btn btn-primary btn-sm" id="again-btn">${t("again")}</button><button class="btn btn-ghost btn-sm" id="back-btn">${t("back")}</button></div>
    </div>`;
    $("#again-btn").addEventListener("click", () => start(state.g));
    $("#back-btn").addEventListener("click", close);
    if (text) {
      $("#copy-btn").addEventListener("click", async e => {
        try { await navigator.clipboard.writeText(text); e.target.textContent = t("copied"); }
        catch (err) { const r = document.createRange(); r.selectNodeContents($("#final-text")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      });
      $("#dl-btn").addEventListener("click", () => {
        const blob = new Blob([`${state.g.title}\n\n${text}\n`], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = state.g.id + ".txt";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
    }
  }

  /* ---------------- PUBLIC ---------------- */
  document.addEventListener("click", e => {
    const b = e.target.closest(".g-play");
    if (b) open(b.dataset.game);
  });
  window.EnglishLab = { renderList, open, games: GAMES };
})();
