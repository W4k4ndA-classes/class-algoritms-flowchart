export interface SlideMeta {
  id: number;
  title: string;
  section: 'inicio' | 'ejemplos' | 'diagramas' | 'pseint' | 'simulador';
  sectionLabel: string;
}

export const SLIDES: SlideMeta[] = [
  { id: 0, title: 'Portada: Pensamiento Algorítmico', section: 'inicio', sectionLabel: 'Fundamentos' },
  { id: 1, title: 'Actividad en Vivo (Mentimeter)', section: 'inicio', sectionLabel: 'Fundamentos' },
  { id: 2, title: '¿Qué es un Algoritmo y para qué sirve?', section: 'inicio', sectionLabel: 'Fundamentos' },
  { id: 3, title: 'Pensamiento Secuencial: El Orden lo Cambia Todo', section: 'inicio', sectionLabel: 'Fundamentos' },
  { id: 4, title: 'El Algoritmo como Receta: 3 Ejemplos Reales', section: 'ejemplos', sectionLabel: 'Ejemplos' },
  { id: 5, title: 'Descomposición de Problemas: Llegar al Colegio', section: 'ejemplos', sectionLabel: 'Ejemplos' },
  { id: 6, title: 'Las 3 Estructuras de Control: Secuencia, Decisión y Ciclo', section: 'ejemplos', sectionLabel: 'Ejemplos' },
  { id: 7, title: 'Teoría de Diagramas de Flujo: Símbolos y Reglas', section: 'diagramas', sectionLabel: 'Diagramas' },
  { id: 8, title: 'PSeInt: Qué es, para qué sirve y cómo se usa', section: 'pseint', sectionLabel: 'PSeInt' },
  { id: 9, title: '3 Ejercicios Guiados de Diagramas en PSeInt', section: 'pseint', sectionLabel: 'PSeInt' },
  { id: 10, title: 'Simulador Interactivo y Pseudocódigo PSeInt', section: 'simulador', sectionLabel: 'Simulador' },
  { id: 11, title: 'Prueba de Escritorio en PSeInt (F5) y Depuración', section: 'simulador', sectionLabel: 'Simulador' },
  { id: 12, title: 'Herramientas para Simular en la Computadora', section: 'simulador', sectionLabel: 'Simulador' },
  { id: 13, title: 'Próximo Módulo (Introducción): Variables y Tipos de Datos', section: 'simulador', sectionLabel: 'Simulador' },
  { id: 14, title: 'Desafío en Vivo para la Clase (Kahoot)', section: 'simulador', sectionLabel: 'Simulador' },
  { id: 15, title: 'Cierre y Misión PSeInt', section: 'simulador', sectionLabel: 'Simulador' },
];

export const NAV_MODULES: { label: string; section: SlideMeta['section']; targetSlide: number }[] = [
  { label: 'Fundamentos', section: 'inicio', targetSlide: 0 },
  { label: 'Ejemplos', section: 'ejemplos', targetSlide: 4 },
  { label: 'Diagramas', section: 'diagramas', targetSlide: 7 },
  { label: 'PSeInt', section: 'pseint', targetSlide: 8 },
  { label: 'Simulador', section: 'simulador', targetSlide: 10 },
];

export const IMAGES = {
  heroClassroom: '/src/assets/images/hero_algorithms_steam_1795910407187.jpg',
  coffeeRecipe: '/src/assets/images/algo_coffee_recipe_1795910407069.jpg',
  arepaKitchen: '/src/assets/images/algo_arepa_kitchen_1795910408422.jpg',
  commuteSchool: '/src/assets/images/algo_commute_school_1795910408297.jpg',
  flowchartLab: '/src/assets/images/flowchart_computer_lab_1795910409410.jpg',
};

export interface AlgorithmProperty {
  id: string;
  name: string;
  summary: string;
  example: string;
  counterExample: string;
}

export const ALGORITHM_PROPERTIES: AlgorithmProperty[] = [
  {
    id: 'finito',
    name: 'Finito',
    summary: 'Debe tener un inicio claro y un final concreto en una cantidad limitada de pasos.',
    example: 'Preparar café termina cuando sirves la taza caliente.',
    counterExample: '“Agrega agua hasta el infinito” nunca terminaría.',
  },
  {
    id: 'definido',
    name: 'Definido (Sin ambigüedad)',
    summary: 'Cada instrucción debe indicar exactamente qué hacer; si lo repites con los mismos datos, obtienes el mismo resultado.',
    example: '“Agrega 2 cucharadas de café y 200 ml de agua”.',
    counterExample: '“Échale un poquito al ojo” cambia según quién lo lea.',
  },
  {
    id: 'ordenado',
    name: 'Ordenado en secuencia',
    summary: 'El orden importa: alterar los pasos cambia por completo el resultado final.',
    example: 'Primero calentar el agua, luego colar el café.',
    counterExample: 'Colar agua fría y calentar después la taza vacía no funciona.',
  },
  {
    id: 'efectivo',
    name: 'Efectivo y Realizable',
    summary: 'Cada paso debe poder ejecutarse en un tiempo razonable con los recursos disponibles.',
    example: 'Calcular el discriminante Δ = b² - 4ac usando aritmética básica.',
    counterExample: '“Adivina mentalmente las raíces exactas” no es un método general.',
  },
];

export interface FlowchartSymbolInfo {
  id: 'terminal' | 'io' | 'process' | 'decision' | 'arrow';
  name: string;
  shapeName: string;
  role: string;
  everydayExample: string;
  mathExample: string;
}

export const FLOWCHART_SYMBOLS: FlowchartSymbolInfo[] = [
  {
    id: 'terminal',
    name: 'Inicio / Fin',
    shapeName: 'Óvalo (Terminal)',
    role: 'Marca el punto exacto donde comienza o termina la ejecución del algoritmo.',
    everydayExample: 'Inicio: “Tengo hambre” · Fin: “Arepa lista para servir”.',
    mathExample: 'Inicio del programa · Fin tras mostrar las raíces x₁ y x₂.',
  },
  {
    id: 'io',
    name: 'Entrada / Salida',
    shapeName: 'Paralelogramo',
    role: 'Representa el ingreso de datos desde el exterior o la visualización de un resultado.',
    everydayExample: 'Leer si el usuario quiere azúcar · Mostrar “Café servido”.',
    mathExample: 'Leer coeficientes a, b, c · Mostrar x₁, x₂ o “Sin raíces reales”.',
  },
  {
    id: 'process',
    name: 'Proceso o Acción',
    shapeName: 'Rectángulo',
    role: 'Ejecuta una operación, cálculo matemático, asignación de variable o acción concreta.',
    everydayExample: 'Mezclar 1 taza de harina con 1¼ tazas de agua y sal.',
    mathExample: 'Calcular Δ = b² - 4·a·c y luego x₁ = (-b + √Δ) / (2a).',
  },
  {
    id: 'decision',
    name: 'Decisión Lógica',
    shapeName: 'Rombo (Condicional)',
    role: 'Evalúa una pregunta cuya única respuesta es Verdadero (Sí) o Falso (No) para bifurcar el camino.',
    everydayExample: '¿Está lloviendo? Sí → Llevar paraguas · No → Caminar directo.',
    mathExample: '¿Es Δ ≥ 0? Sí → Calcular raíces reales · No → Indicar raíces complejas.',
  },
  {
    id: 'arrow',
    name: 'Línea de Flujo',
    shapeName: 'Flecha direccional',
    role: 'Conecta los símbolos en orden estricto e indica el sentido en que avanza la lógica.',
    everydayExample: 'Conecta “Asar por un lado” → “Voltear arepa” → “Verificar dorado”.',
    mathExample: 'Guía la ejecución desde la lectura de a, b, c hasta el cálculo final.',
  },
];

export interface SchoolStepItem {
  id: string;
  text: string;
  correctOrder: number;
  category: string;
}

export const SCHOOL_STEPS_INITIAL: SchoolStepItem[] = [
  { id: 's3', text: 'Desayunar arepa y revisar el morral con cuadernos', correctOrder: 3, category: 'Casa' },
  { id: 's1', text: 'Despertar con la alarma y levantarse de la cama', correctOrder: 1, category: 'Casa' },
  { id: 's5', text: 'Decidir transporte (caminar o tomar autobús según hora y clima)', correctOrder: 5, category: 'Ruta' },
  { id: 's2', text: 'Asearse y ponerse el uniforme del liceo', correctOrder: 2, category: 'Casa' },
  { id: 's6', text: 'Cruzar la calle con precaución y llegar al portón del colegio', correctOrder: 6, category: 'Plantel' },
  { id: 's4', text: 'Salir de casa y observar si está lloviendo', correctOrder: 4, category: 'Ruta' },
];

export interface QuizQuestion {
  id: number;
  question: string;
  topic: string;
  options: { label: string; shape: 'triangle' | 'diamond' | 'circle' | 'square' }[];
  correctIndex: number;
  explanation: string;
}

export const KAHOOT_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Concepto de Algoritmo',
    question: '¿Cuál de estas afirmaciones describe mejor un algoritmo?',
    options: [
      { label: 'Un lenguaje de programación exclusivo para computadoras', shape: 'triangle' },
      { label: 'Una secuencia ordenada, definida y finita de pasos para resolver un problema', shape: 'diamond' },
      { label: 'Una lista de ideas sin orden específico para estudiar', shape: 'circle' },
      { label: 'Un componente físico dentro del procesador', shape: 'square' },
    ],
    correctIndex: 1,
    explanation: 'Un algoritmo es independiente del lenguaje: es un conjunto finito, ordenado y sin ambigüedades de pasos para resolver cualquier problema.',
  },
  {
    id: 2,
    topic: 'Algoritmo como Receta',
    question: 'Si en la receta de la arepa cambias el paso “poner a calentar el budare” por “servir la masa cruda”, ¿qué propiedad falla?',
    options: [
      { label: 'El algoritmo es demasiado corto', shape: 'triangle' },
      { label: 'Falla el orden lógico de la secuencia', shape: 'diamond' },
      { label: 'Faltan variables matemáticas', shape: 'circle' },
      { label: 'El diagrama no tiene colores', shape: 'square' },
    ],
    correctIndex: 1,
    explanation: 'En todo algoritmo el orden es crítico: ejecutar los mismos pasos en una secuencia incorrecta produce un resultado inválido.',
  },
  {
    id: 3,
    topic: 'Descomposición',
    question: '¿Para qué descomponemos el problema “Llegar al colegio” en pasos pequeños?',
    options: [
      { label: 'Para hacer el problema más largo y complicado', shape: 'triangle' },
      { label: 'Para evitar tomar decisiones en el camino', shape: 'diamond' },
      { label: 'Para transformar un reto grande en subtareas fáciles de resolver y verificar', shape: 'circle' },
      { label: 'Para eliminar la necesidad de usar diagramas de flujo', shape: 'square' },
    ],
    correctIndex: 2,
    explanation: 'Descomponer ("divide y vencerás") permite aislar subtareas (preparación, clima, transporte) y detectar errores fácilmente.',
  },
  {
    id: 4,
    topic: 'Símbolos ANSI/ISO',
    question: 'En un diagrama de flujo, ¿qué símbolo se utiliza para evaluar una condición como “¿Está lloviendo?” o “¿Δ ≥ 0?”?',
    options: [
      { label: 'Óvalo (Terminal)', shape: 'triangle' },
      { label: 'Rectángulo (Proceso)', shape: 'diamond' },
      { label: 'Paralelogramo (Entrada/Salida)', shape: 'circle' },
      { label: 'Rombo (Decisión)', shape: 'square' },
    ],
    correctIndex: 3,
    explanation: 'El rombo representa una decisión lógica booleana con dos salidas explícitas: Sí (Verdadero) o No (Falso).',
  },
  {
    id: 5,
    topic: 'Ecuación de 2do Grado',
    question: 'En el algoritmo de ax² + bx + c = 0, si el discriminante Δ = b² - 4ac resulta negativo (Δ < 0), ¿qué debe indicar el diagrama?',
    options: [
      { label: 'Que existen dos raíces reales distintas', shape: 'triangle' },
      { label: 'Que la ecuación no tiene solución en los números reales', shape: 'diamond' },
      { label: 'Que x₁ y x₂ son iguales a cero', shape: 'circle' },
      { label: 'Que debemos dividir entre cero', shape: 'square' },
    ],
    correctIndex: 1,
    explanation: 'Como √Δ no existe en ℝ cuando Δ < 0, el rombo de decisión evita un error matemático e informa que no hay raíces reales.',
  },
  {
    id: 6,
    topic: 'Diagramas en PSeInt',
    question: 'En PSeInt, ¿para qué sirven la tecla F7 y el bloque rosa “Leer” dentro del diagrama de flujo?',
    options: [
      { label: 'F7 abre el editor de diagramas y “Leer” guarda un dato que escribe el usuario', shape: 'triangle' },
      { label: 'F7 borra el proyecto y “Leer” imprime texto en pantalla', shape: 'diamond' },
      { label: 'F7 traduce a inglés y “Leer” sirve para hacer ciclos', shape: 'circle' },
      { label: 'Solo funcionan cuando no existe símbolo Inicio ni Fin', shape: 'square' },
    ],
    correctIndex: 0,
    explanation: 'Con F7 abres el editor visual de diagramas de PSeInt y con el bloque rosa Leer capturas entradas del teclado en una variable para luego simular paso a paso (F5).',
  },
  {
    id: 7,
    topic: 'Pensamiento Secuencial',
    question: 'En programación secuencial, si tenemos “puntos ← 10”, luego “Mostrar puntos” y después “puntos ← puntos + 5”, ¿qué aparece en pantalla?',
    options: [
      { label: 'Aparece 15 porque suma primero', shape: 'triangle' },
      { label: 'Aparece 10 porque la computadora ejecuta línea por línea en orden', shape: 'diamond' },
      { label: 'Aparece 5 solamente', shape: 'circle' },
      { label: 'La computadora corrige el orden automáticamente', shape: 'square' },
    ],
    correctIndex: 1,
    explanation: 'El pensamiento secuencial implica que la máquina ejecuta exactamente de arriba hacia abajo: al llegar a "Mostrar", todavía no ha sumado 5.',
  },
  {
    id: 8,
    topic: 'Estructuras y Depuración',
    question: '¿Qué ocurre si creas un ciclo “Mientras i ≤ 5” pero olvidas cambiar el valor de i dentro del bloque?',
    options: [
      { label: 'Se ejecuta una sola vez y termina', shape: 'triangle' },
      { label: 'El programa salta directamente al Fin', shape: 'diamond' },
      { label: 'Se produce un bucle infinito y el algoritmo nunca termina', shape: 'circle' },
      { label: 'La computadora suma 1 automáticamente', shape: 'square' },
    ],
    correctIndex: 2,
    explanation: 'Como la condición i ≤ 5 siempre será verdadera, el ciclo repite para siempre, violando la regla de que todo algoritmo debe ser finito.',
  },
];

export interface ExternalToolItem {
  name: string;
  category: 'Simulación de Diagramas' | 'Interacción en Vivo';
  platform: string;
  bestFor: string;
  classroomTip: string;
  url: string;
}

export const EXTERNAL_TOOLS: ExternalToolItem[] = [
  {
    name: 'PSeInt (Herramienta Principal)',
    category: 'Simulación de Diagramas',
    platform: 'Windows / Linux / macOS (Gratuito)',
    bestFor: 'El estándar en bachillerato: dibuja diagramas de flujo con F7, los traduce al instante a pseudocódigo en español y permite probarlos paso a paso con F5.',
    classroomTip: 'Activa siempre el perfil “Flexible” en Configurar → Opciones del Lenguaje y habilita la Prueba de Escritorio durante la ejecución F5.',
    url: 'https://pseint.sourceforge.net',
  },
  {
    name: 'Flowgorithm',
    category: 'Simulación de Diagramas',
    platform: 'Windows / macOS (Gratuito)',
    bestFor: 'Complemento para dibujar diagramas estándar y exportar automáticamente a lenguajes como Python o JavaScript en módulos avanzados.',
    classroomTip: 'Útil cuando el grupo ya domina PSeInt y quiere comparar cómo luce su diagrama traducido a código Python.',
    url: 'https://www.flowgorithm.org',
  },
  {
    name: 'Diagrams.net (Draw.io)',
    category: 'Simulación de Diagramas',
    platform: 'Navegador Web (Sin registro)',
    bestFor: 'Diseñar láminas y apuntes visuales limpios de diagramas ANSI/ISO para presentaciones o guías impresas.',
    classroomTip: 'Usa la librería “Flowchart” de la barra lateral para bosquejar diagramas en equipo antes de llevarlos a PSeInt.',
    url: 'https://app.diagrams.net',
  },
  {
    name: 'Mentimeter',
    category: 'Interacción en Vivo',
    platform: 'Web + Celulares del salón',
    bestFor: 'Lanzar preguntas rompehielos al inicio de la clase (nubes de palabras o encuestas en tiempo real).',
    classroomTip: 'Proyecta el código de 8 dígitos al empezar: pregunta “¿Qué haces si se va la luz antes de clase?” para descubrir decisiones lógicas.',
    url: 'https://www.mentimeter.com',
  },
  {
    name: 'Kahoot!',
    category: 'Interacción en Vivo',
    platform: 'Web + Celulares del salón',
    bestFor: 'Evaluar la comprensión de símbolos ANSI/ISO y orden algorítmico al cierre de la clase con competencia sana.',
    classroomTip: 'Usa 6 preguntas rápidas de 20 segundos enfocadas en identificar qué símbolo usar o qué rama toma un rombo.',
    url: 'https://kahoot.com',
  },
];
