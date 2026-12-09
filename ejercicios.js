const baseDatosEjercicios = {
  // ==========================================
  // ESCUELA (EDUCACIÓN GENERAL BÁSICA)
  // ==========================================
  "1.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Conteo de frutas 🍎",
      descripcion: "Cuenta cuántas manzanas hay en total.",
      pregunta: "Si tienes 🍎🍎🍎 y te regalan 🍎🍎, ¿cuántas manzanas tienes?",
      respuesta: "5",
      pista: "Cuenta todas las manzanas una por una."
    },
    {
      tipo: "pregunta",
      titulo: "Secuencia de números 🔢",
      descripcion: "Descubre qué número sigue en la serie.",
      pregunta: "Completa la serie: 1, 2, 3, 4, ___",
      respuesta: "5",
      pista: "Es el número que viene justo después del 4."
    },
    {
      tipo: "pregunta",
      titulo: "Resta con estrellas ⭐",
      descripcion: "Quita estrellas y cuenta cuántas quedan.",
      pregunta: "Había ⭐⭐⭐⭐⭐⭐ (6 estrellas) y se apagaron 2. ¿Cuántas quedan encendidas?",
      respuesta: "4",
      pista: "A 6 quítale 2."
    }
  ],

  "2.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Suma con decenas",
      descripcion: "Resuelve la suma de dos cifras.",
      pregunta: "¿Cuánto es 25 + 14?",
      respuesta: "39",
      pista: "Suma primero las unidades (5 + 4) y luego las decenas (2 + 1)."
    },
    {
      tipo: "pregunta",
      titulo: "Valor posicional",
      descripcion: "Identifica decenas y unidades.",
      pregunta: "¿Qué número se forma con 4 decenas y 7 unidades?",
      respuesta: "47",
      pista: "4 decenas equivalen a 40, más 7 unidades."
    },
    {
      tipo: "pregunta",
      titulo: "Resta sencilla",
      descripcion: "Calcula la diferencia.",
      pregunta: "Si tienes 38 canicas y regalas 15, ¿cuántas te quedan?",
      respuesta: "23",
      pista: "Resta 38 - 15."
    }
  ],

  "3.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Tabla del 4",
      descripcion: "Practica la multiplicación como suma repetida.",
      pregunta: "¿Cuánto es 4 × 7?",
      respuesta: "28",
      pista: "Suma 4 veces el número 7 (7 + 7 + 7 + 7)."
    },
    {
      tipo: "pregunta",
      titulo: "Suma de centenas",
      descripcion: "Suma números de tres cifras.",
      pregunta: "¿Cuánto es 150 + 230?",
      respuesta: "380",
      pista: "Suma centenas con centenas (100+200) y decenas con decenas (50+30)."
    },
    {
      tipo: "pregunta",
      titulo: "Reparto equitativo",
      descripcion: "Introducción a la división.",
      pregunta: "Si repartes 18 caramelos en partes iguales entre 3 amigos, ¿cuántos recibe cada uno?",
      respuesta: "6",
      pista: "Busca qué número multiplicado por 3 da 18."
    }
  ],

  "4.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Multiplicación por 1 cifra",
      descripcion: "Resuelve el producto.",
      pregunta: "¿Cuánto es 124 × 3?",
      respuesta: "372",
      pista: "Multiplica 3×4=12 (llevas 1), 3×2+1=7, y 3×1=3."
    },
    {
      tipo: "pregunta",
      titulo: "División exacta",
      descripcion: "Encuentra el cociente.",
      pregunta: "¿Cuánto es 72 ÷ 8?",
      respuesta: "9",
      pista: "Revisa la tabla del 8: ¿8 por cuánto es 72?"
    },
    {
      tipo: "pregunta",
      titulo: "Perímetro de un cuadrado",
      descripcion: "Calcula la suma de todos sus lados.",
      pregunta: "Un jardín cuadrado mide 6 metros de lado. ¿Cuál es su perímetro en metros? (Escribe solo el número)",
      respuesta: "24",
      pista: "Un cuadrado tiene 4 lados iguales: 6 + 6 + 6 + 6."
    }
  ],

  "5.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Fracciones equivalentes",
      descripcion: "Simplifica o amplifica fracciones.",
      pregunta: "Si comes 2/4 de una pizza, ¿a qué fracción simplificada equivale? (Ej: 1/3)",
      respuesta: "1/2",
      pista: "Divide tanto el numerador (2) como el denominador (4) para 2."
    },
    {
      tipo: "pregunta",
      titulo: "Suma de decimales",
      descripcion: "Alinea la coma decimal para sumar.",
      pregunta: "¿Cuánto es 3.5 + 2.25? (Usa punto decimal)",
      respuesta: "5.75",
      pista: "3.50 + 2.25 = 5.75."
    },
    {
      tipo: "pregunta",
      titulo: "Área del rectángulo",
      descripcion: "Aplica la fórmula Área = base × altura.",
      pregunta: "Calcula el área de un rectángulo de 9 cm de base y 4 cm de altura (solo el número).",
      respuesta: "36",
      pista: "Multiplica 9 × 4."
    }
  ],

  "6.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Suma de fracciones heterogéneas",
      descripcion: "Suma fracciones con distinto denominador.",
      pregunta: "¿Cuánto es 1/2 + 1/4? (Escribe como fracción, ej: 3/5)",
      respuesta: "3/4",
      pista: "1/2 equivale a 2/4. Ahora suma 2/4 + 1/4."
    },
    {
      tipo: "pregunta",
      titulo: "Mínimo Común Múltiplo (m.c.m.)",
      descripcion: "Encuentra el menor múltiplo común.",
      pregunta: "¿Cuál es el mínimo común múltiplo de 4 y 6?",
      respuesta: "12",
      pista: "Múltiplos de 4: 4, 8, 12... Múltiplos de 6: 6, 12..."
    },
    {
      tipo: "pregunta",
      titulo: "Porcentajes básicos",
      descripcion: "Calcula el porcentaje de una cantidad.",
      pregunta: "Una mochila cuesta $40 y tiene el 25% de descuento. ¿Cuántos dólares te descuentan? (Solo el número)",
      respuesta: "10",
      pista: "El 25% equivale a la cuarta parte (40 ÷ 4)."
    }
  ],

  "7.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Jerarquía de operaciones",
      descripcion: "Recuerda resolver primero multiplicaciones y divisiones.",
      pregunta: "¿Cuánto es 5 + 3 × 4?",
      respuesta: "17",
      pista: "Primero multiplica 3 × 4 = 12, y luego suma 5."
    },
    {
      tipo: "pregunta",
      titulo: "Proporcionalidad directa",
      descripcion: "Aplica la regla de tres simple.",
      pregunta: "Si 3 cuadernos cuestan $6, ¿cuánto costarán 5 cuadernos iguales? (Solo el número)",
      respuesta: "10",
      pista: "Cada cuaderno cuesta $2 (6 ÷ 3). Multiplica 2 × 5."
    },
    {
      tipo: "pregunta",
      titulo: "Volumen de un cubo",
      descripcion: "Aplica Volumen = arista³.",
      pregunta: "¿Cuál es el volumen de un cubo cuya arista mide 3 cm? (Solo el número)",
      respuesta: "27",
      pista: "Multiplica 3 × 3 × 3."
    }
  ],

  // ==========================================
  // COLEGIO (BÁSICA SUPERIOR Y BACHILLERATO)
  // ==========================================
  "8.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Operaciones con números enteros",
      descripcion: "Aplica la regla de signos en suma y resta.",
      pregunta: "¿Cuánto es -8 + 13?",
      respuesta: "5",
      pista: "Signos diferentes se restan (13 - 8) y se conserva el signo del mayor."
    },
    {
      tipo: "pregunta",
      titulo: "Reducción de términos semejantes",
      descripcion: "Suma o resta expresiones algebraicas.",
      pregunta: "Simplifica: 5x + 3x - 2x",
      respuesta: "6x",
      pista: "Opera los coeficientes: (5 + 3 - 2)x."
    },
    {
      tipo: "pregunta",
      titulo: "Ecuación lineal simple",
      descripcion: "Encuentra el valor de la incógnita x.",
      pregunta: "Si x + 7 = 15, ¿cuánto vale x?",
      respuesta: "8",
      pista: "Resta 7 a ambos lados: x = 15 - 7."
    }
  ],

  "9.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Teorema de Pitágoras",
      descripcion: "Calcula la hipotenusa c = √(a² + b²).",
      pregunta: "En un triángulo rectángulo, los catetos miden 3 cm y 4 cm. ¿Cuánto mide la hipotenusa?",
      respuesta: "5",
      pista: "Calcula √(3² + 4²) = √(9 + 16) = √25."
    },
    {
      tipo: "pregunta",
      titulo: "Ecuación de primer grado con paréntesis",
      descripcion: "Aplica propiedad distributiva y despeja x.",
      pregunta: "Resuelve: 2(x + 3) = 14. ¿Cuánto vale x?",
      respuesta: "4",
      pista: "2x + 6 = 14 → 2x = 8."
    },
    {
      tipo: "pregunta",
      titulo: "Factor común",
      descripcion: "Factoriza la expresión algebraica.",
      pregunta: "Factoriza sacando el factor común: 3x + 6 (Ej: 2(x+1))",
      respuesta: "3(x+2)",
      pista: "El máximo común divisor de 3 y 6 es 3."
    }
  ],

  "10.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Pendiente de una función lineal",
      descripcion: "En y = mx + b, 'm' representa la pendiente.",
      pregunta: "Dada la recta y = -4x + 9, ¿cuál es el valor de su pendiente?",
      respuesta: "-4",
      pista: "Observa el coeficiente que acompaña a la variable x."
    },
    {
      tipo: "pregunta",
      titulo: "Sistemas de ecuaciones 2×2",
      descripcion: "Encuentra el valor de x en el sistema.",
      pregunta: "Si x + y = 10 y x - y = 4, ¿cuánto vale x?",
      respuesta: "7",
      pista: "Suma ambas ecuaciones: 2x = 14."
    },
    {
      tipo: "pregunta",
      titulo: "Razones trigonométricas",
      descripcion: "Usa sen(θ) = cateto opuesto / hipotenusa.",
      pregunta: "En un triángulo rectángulo, el cateto opuesto al ángulo A mide 5 y la hipotenusa mide 10. ¿Cuánto vale sen(A) en decimal?",
      respuesta: "0.5",
      pista: "Divide 5 ÷ 10."
    }
  ],

  "1.º Bachillerato": [
    {
      tipo: "pregunta",
      titulo: "Vértice de una parábola",
      descripcion: "Calcula la coordenada x del vértice usando x = -b / (2a).",
      pregunta: "En f(x) = x² - 4x + 3, ¿cuál es el valor de x en el vértice?",
      respuesta: "2",
      pista: "Aquí a = 1 y b = -4. Aplica -(-4) / (2×1)."
    },
    {
      tipo: "pregunta",
      titulo: "Módulo de un vector",
      descripcion: "Calcula la magnitud |v| = √(x² + y²).",
      pregunta: "Calcula el módulo del vector v = (6, 8).",
      respuesta: "10",
      pista: "Calcula √(6² + 8²) = √(36 + 64) = √100."
    },
    {
      tipo: "pregunta",
      titulo: "Discriminante de ecuación cuadrática",
      descripcion: "Calcula Δ = b² - 4ac.",
      pregunta: "En 2x² + 5x + 2 = 0, ¿cuánto vale el discriminante Δ?",
      respuesta: "9",
      pista: "5² - 4(2)(2) = 25 - 16."
    }
  ],

  "2.º Bachillerato": [
    {
      tipo: "pregunta",
      titulo: "Logaritmos básicos",
      descripcion: "Aplica la definición: log_b(x) = y ↔ b^y = x.",
      pregunta: "¿Cuál es el valor de log₂(32)?",
      respuesta: "5",
      pista: "¿A qué exponente debes elevar el 2 para obtener 32?"
    },
    {
      tipo: "pregunta",
      titulo: "Progresión aritmética",
      descripcion: "Usa a_n = a_1 + (n - 1)·d.",
      pregunta: "En la sucesión 3, 7, 11, 15..., ¿cuál es el sexto término (a₆)?",
      respuesta: "23",
      pista: "La diferencia común es d = 4. Calcula 3 + (6 - 1)×4."
    },
    {
      tipo: "pregunta",
      titulo: "Probabilidad simple",
      descripcion: "Casos favorables dividido entre casos totales.",
      pregunta: "Al lanzar un dado normal de 6 caras, ¿cuál es la probabilidad de obtener un número par? (Escribe como fracción simplificada, ej: 1/3)",
      respuesta: "1/2",
      pista: "Hay 3 números pares (2, 4, 6) de 6 posibles (3/6)."
    }
  ],

  "3.º Bachillerato": [
    {
      tipo: "pregunta",
      titulo: "Límite algebraico",
      descripcion: "Evalúa el límite por sustitución directa.",
      pregunta: "Calcula el límite cuando x → 3 de f(x) = 2x² - 5.",
      respuesta: "13",
      pista: "Sustituye x = 3: 2(3²) - 5 = 2(9) - 5."
    },
    {
      tipo: "pregunta",
      titulo: "Primera derivada",
      descripcion: "Aplica la regla de la potencia: d/dx(xⁿ) = n·xⁿ⁻¹.",
      pregunta: "Si f(x) = 4x³ + 2x, ¿cuánto vale f'(1) (la derivada evaluada en x = 1)?",
      respuesta: "14",
      pista: "La derivada es f'(x) = 12x² + 2. Ahora reemplaza x = 1."
    },
    {
      tipo: "pregunta",
      titulo: "Integral definida básica",
      descripcion: "Calcula el área bajo la curva.",
      pregunta: "Calcula la integral definida de f(x) = 2x desde x = 0 hasta x = 4.",
      respuesta: "16",
      pista: "La antiderivada de 2x es x². Evalúa 4² - 0²."
    }
  ]
};