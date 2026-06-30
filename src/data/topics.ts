export type Topic = {
  id: string;
  title: string;
  accent: string;
  symbol: string;
  intro: string;
  ideas: string[];
};

export const topics: Topic[] = [
  {
    id: "matematica",
    title: "Matemática",
    accent: "mint",
    symbol: "1+2",
    intro: "Números, retos, lógica y problemas paso a paso.",
    ideas: [
      "Practicar cálculo mental con retos cortos",
      "Resolver problemas de mates como una aventura",
      "Aprender fracciones con bloques",
      "Preparar un mini examen de matemáticas",
      "Jugar con geometría y figuras"
    ]
  },
  {
    id: "biologia",
    title: "Biología",
    accent: "leaf",
    symbol: "DNA",
    intro: "Células, animales, plantas y el cuerpo humano.",
    ideas: [
      "Viajar dentro de una célula",
      "Entender cómo funciona el corazón",
      "Comparar animales y sus superpoderes",
      "Aprender fotosíntesis con una historia",
      "Hacer preguntas tipo concurso de biología"
    ]
  },
  {
    id: "fisica",
    title: "Física",
    accent: "sky",
    symbol: "F=",
    intro: "Fuerzas, luz, energía, movimiento y espacio.",
    ideas: [
      "Explicar la gravedad con ejemplos de Minecraft",
      "Construir una montaña rusa imaginaria",
      "Entender la luz y los colores",
      "Resolver un reto de fuerzas",
      "Aprender energía con experimentos seguros"
    ]
  },
  {
    id: "quimica",
    title: "Química",
    accent: "sun",
    symbol: "H2O",
    intro: "Moléculas, mezclas, materiales y reacciones seguras.",
    ideas: [
      "Aprender qué es una molécula",
      "Comparar mezclas y sustancias",
      "Hacer química de cocina segura",
      "Entender átomos con bloques",
      "Crear tarjetas de elementos químicos"
    ]
  },
  {
    id: "medio-ambiente",
    title: "Medio ambiente",
    accent: "earth",
    symbol: "CO2",
    intro: "Planeta, clima, reciclaje, océanos y naturaleza.",
    ideas: [
      "Diseñar una misión para reciclar",
      "Entender el cambio climático sin miedo",
      "Salvar un ecosistema en una historia",
      "Aprender sobre océanos y plásticos",
      "Crear un plan verde para casa"
    ]
  },
  {
    id: "programacion",
    title: "Programación",
    accent: "orange",
    symbol: "</>",
    intro: "Scratch, lógica, juegos, animaciones y proyectos.",
    ideas: [
      "Crear un juego de atrapar estrellas en Scratch",
      "Programar un volcán interactivo",
      "Hacer una historia con personajes",
      "Aprender bucles con un laberinto",
      "Diseñar una base lunar con bloques"
    ]
  },
  {
    id: "lengua",
    title: "Lengua castellana",
    accent: "rose",
    symbol: "ABC",
    intro: "Lectura, escritura, gramática, cuentos y comprensión.",
    ideas: [
      "Inventar una historia científica",
      "Practicar comprensión lectora",
      "Mejorar una redacción corta",
      "Aprender tipos de palabras con ejemplos",
      "Crear un cuento con tres finales"
    ]
  },
  {
    id: "historia",
    title: "Historia",
    accent: "stone",
    symbol: "1492",
    intro: "Viajes al pasado, civilizaciones, mapas y personajes.",
    ideas: [
      "Explorar el antiguo Egipto",
      "Hacer una línea del tiempo",
      "Conocer un personaje histórico",
      "Comparar dos épocas como mundos distintos",
      "Preparar preguntas para estudiar historia"
    ]
  }
];
