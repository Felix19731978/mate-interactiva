const baseDatosEjercicios = {
  // ==========================================
  // ESCUELA (EDUCACIÓN GENERAL BÁSICA - 10 EJERCICIOS POR GRADO)
  // ==========================================
  "1.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Conteo de frutas 🍎",
      descripcion: "Cuenta cuántas manzanas hay en total.",
      pregunta: "Si tienes 🍎🍎🍎 y te regalan 🍎🍎, ¿cuántas manzanas tienes?",
      respuesta: "5",
      pista: "Cuenta todas las manzanas una por una.",
      procedimiento: [
        "Primero contamos las manzanas que ya tenías: 1, 2, 3.",
        "Luego seguimos contando las 2 que te regalaron: 4, 5.",
        "En total tienes 5 manzanas."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Secuencia de números 🔢",
      descripcion: "Descubre qué número sigue en la serie.",
      pregunta: "Completa la serie: 1, 2, 3, 4, ___",
      respuesta: "5",
      pista: "Es el número que viene justo después del 4.",
      procedimiento: [
        "Observamos que los números van subiendo de 1 en 1: 1, 2, 3, 4.",
        "Si sumamos 4 + 1, obtenemos 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Resta con estrellas ⭐",
      descripcion: "Quita estrellas y cuenta cuántas quedan.",
      pregunta: "Había ⭐⭐⭐⭐⭐⭐ (6 estrellas) y se apagaron 2. ¿Cuántas quedan encendidas?",
      respuesta: "4",
      pista: "A 6 quítale 2.",
      procedimiento: [
        "Empezamos con 6 estrellas encendidas.",
        "Quitamos 2 estrellas que se apagaron: 6 - 2 = 4.",
        "Quedan 4 estrellas encendidas."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Suma con dedos ✋",
      descripcion: "Junta los dedos de tus dos manos.",
      pregunta: "Si levantas 4 dedos en una mano y 3 en la otra, ¿cuántos dedos tienes levantados?",
      respuesta: "7",
      pista: "Cuenta desde el 4 tres números más: 5, 6, 7.",
      procedimiento: [
        "Tenemos 4 dedos en la primera mano.",
        "Agregamos los 3 dedos de la segunda mano: 4 + 3 = 7."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Número anterior",
      descripcion: "Identifica qué número está justo antes.",
      pregunta: "¿Qué número está justo antes del 9?",
      respuesta: "8",
      pista: "Cuenta hacia atrás desde 9: 9, ___.",
      procedimiento: [
        "Para hallar el número anterior, restamos 1 al número dado.",
        "Calculamos: 9 - 1 = 8."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Conteo de caramelos 🍬",
      descripcion: "Suma dos grupos pequeños.",
      pregunta: "Ana tiene 5 caramelos y Luis tiene 4 caramelos. ¿Cuántos tienen entre los dos?",
      respuesta: "9",
      pista: "Suma 5 + 4.",
      procedimiento: [
        "Juntamos los 5 caramelos de Ana con los 4 de Luis.",
        "Sumamos: 5 + 4 = 9 caramelos en total."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Globos que se escapan 🎈",
      descripcion: "Practica la resta sencilla.",
      pregunta: "Tenías 8 globos y se volaron 3. ¿Cuántos globos te quedan?",
      respuesta: "5",
      pista: "A 8 réstale 3.",
      procedimiento: [
        "Partimos de 8 globos.",
        "Restamos los 3 globos que se escaparon: 8 - 3 = 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "La decena",
      descripcion: "Completa hasta llegar a 10.",
      pregunta: "Si tienes 6 lápices, ¿cuántos te faltan para tener 10?",
      respuesta: "4",
      pista: "Cuenta desde 6 hasta llegar a 10.",
      procedimiento: [
        "Queremos completar 10 lápices y ya tenemos 6.",
        "Restamos 10 - 6 = 4 (o contamos: 7, 8, 9, 10 → son 4 lápices)."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Conteo de 2 en 2",
      descripcion: "Completa la serie saltando de 2 en 2.",
      pregunta: "Completa la serie: 2, 4, 6, ___",
      respuesta: "8",
      pista: "Súmale 2 al número 6.",
      procedimiento: [
        "Cada número aumenta en 2 unidades: 2 + 2 = 4; 4 + 2 = 6.",
        "Sumamos 2 al último número: 6 + 2 = 8."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Suma de tres números",
      descripcion: "Suma tres cantidades pequeñas.",
      pregunta: "¿Cuánto es 2 + 3 + 1?",
      respuesta: "6",
      pista: "Primero suma 2 + 3 = 5, y luego súmale 1.",
      procedimiento: [
        "Sumamos los dos primeros números: 2 + 3 = 5.",
        "Al resultado le sumamos el tercero: 5 + 1 = 6."
      ]
    }
  ],

  "2.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Suma con decenas",
      descripcion: "Resuelve la suma de dos cifras.",
      pregunta: "¿Cuánto es 25 + 14?",
      respuesta: "39",
      pista: "Suma primero las unidades (5 + 4) y luego las decenas (2 + 1).",
      procedimiento: [
        "Sumamos las unidades: 5 + 4 = 9.",
        "Sumamos las decenas: 20 + 10 = 30.",
        "Juntamos ambos resultados: 30 + 9 = 39."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Valor posicional",
      descripcion: "Identifica decenas y unidades.",
      pregunta: "¿Qué número se forma con 4 decenas y 7 unidades?",
      respuesta: "47",
      pista: "4 decenas equivalen a 40, más 7 unidades.",
      procedimiento: [
        "Cada decena vale 10, así que 4 decenas = 40.",
        "Agregamos las 7 unidades: 40 + 7 = 47."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Resta sencilla",
      descripcion: "Calcula la diferencia.",
      pregunta: "Si tienes 38 canicas y regalas 15, ¿cuántas te quedan?",
      respuesta: "23",
      pista: "Resta 38 - 15.",
      procedimiento: [
        "Restamos las unidades: 8 - 5 = 3.",
        "Restamos las decenas: 30 - 10 = 20.",
        "Unimos ambos resultados: 20 + 3 = 23."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Suma llevando",
      descripcion: "Suma números donde las unidades pasan de 10.",
      pregunta: "¿Cuánto es 27 + 16?",
      respuesta: "43",
      pista: "7 + 6 = 13 (escribes 3 y llevas 1 decena).",
      procedimiento: [
        "Sumamos las unidades: 7 + 6 = 13 (escribimos 3 y llevamos 1 decena).",
        "Sumamos las decenas más la que llevamos: 2 + 1 + 1 = 4.",
        "El resultado final es 43."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "El doble de un número",
      descripcion: "Calcular el doble es sumar el número dos veces.",
      pregunta: "¿Cuál es el doble de 14?",
      respuesta: "28",
      pista: "Suma 14 + 14.",
      procedimiento: [
        "Para hallar el doble de 14, lo sumamos dos veces: 14 + 14.",
        "Unidades: 4 + 4 = 8; Decenas: 10 + 10 = 20 → 28."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "La mitad de un número",
      descripcion: "Reparte en dos partes iguales.",
      pregunta: "¿Cuál es la mitad de 20?",
      respuesta: "10",
      pista: "¿Qué número sumado consigo mismo da 20?",
      procedimiento: [
        "Dividimos 20 en dos grupos iguales.",
        "Como 10 + 10 = 20, la mitad de 20 es 10."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Serie de 5 en 5",
      descripcion: "Completa el patrón numérico.",
      pregunta: "¿Qué número sigue en la serie: 15, 20, 25, ___?",
      respuesta: "30",
      pista: "Súmale 5 al 25.",
      procedimiento: [
        "Observamos que cada número sube de 5 en 5.",
        "Calculamos: 25 + 5 = 30."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Problema de compras 🛒",
      descripcion: "Calcula el vuelto en dólares.",
      pregunta: "Compras un jugo de $12 y pagas con un billete de $20. ¿Cuánto te dan de vuelto? (Solo el número)",
      respuesta: "8",
      pista: "Resta 20 - 12.",
      procedimiento: [
        "Al dinero que entregamos ($20) le restamos el costo del jugo ($12).",
        "Calculamos: 20 - 12 = 8."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Centenas exactas",
      descripcion: "Suma grupos de 100.",
      pregunta: "¿Cuánto es 300 + 400?",
      respuesta: "700",
      pista: "Suma 3 + 4 y agrega los dos ceros.",
      procedimiento: [
        "Sumamos las centenas: 3 centenas + 4 centenas = 7 centenas.",
        "7 centenas equivalen a 700."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Introducción a la multiplicación",
      descripcion: "Suma repetida de grupos iguales.",
      pregunta: "Hay 3 cajas y en cada caja hay 5 pelotas. ¿Cuántas pelotas hay en total?",
      respuesta: "15",
      pista: "Suma 5 + 5 + 5 (o multiplica 3 × 5).",
      procedimiento: [
        "Sumamos las pelotas de las 3 cajas: 5 + 5 + 5.",
        "5 + 5 = 10, y 10 + 5 = 15 pelotas."
      ]
    }
  ],

  "3.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Tabla del 4",
      descripcion: "Practica la multiplicación como suma repetida.",
      pregunta: "¿Cuánto es 4 × 7?",
      respuesta: "28",
      pista: "Suma 4 veces el número 7 (7 + 7 + 7 + 7).",
      procedimiento: [
        "Multiplicar 4 × 7 significa sumar 7 cuatro veces: 7 + 7 + 7 + 7.",
        "7 + 7 = 14, y 14 + 14 = 28."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Suma de centenas",
      descripcion: "Suma números de tres cifras.",
      pregunta: "¿Cuánto es 150 + 230?",
      respuesta: "380",
      pista: "Suma centenas con centenas (100+200) y decenas con decenas (50+30).",
      procedimiento: [
        "Sumamos las centenas: 100 + 200 = 300.",
        "Sumamos las decenas: 50 + 30 = 80.",
        "Juntamos ambos resultados: 300 + 80 = 380."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Reparto equitativo",
      descripcion: "Introducción a la división.",
      pregunta: "Si repartes 18 caramelos en partes iguales entre 3 amigos, ¿cuántos recibe cada uno?",
      respuesta: "6",
      pista: "Busca qué número multiplicado por 3 da 18.",
      procedimiento: [
        "Planteamos la división: 18 ÷ 3.",
        "Buscamos en la tabla del 3: 3 × 6 = 18.",
        "Cada amigo recibe 6 caramelos."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Tabla del 6",
      descripcion: "Resuelve la multiplicación.",
      pregunta: "¿Cuánto es 6 × 8?",
      respuesta: "48",
      pista: "Si 6 × 5 = 30 y 6 × 3 = 18, súmalos: 30 + 18.",
      procedimiento: [
        "Recordamos la tabla del 6: 6 × 8 = 48.",
        "También podemos hacer: (6 × 5) + (6 × 3) = 30 + 18 = 48."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Resta con centenas",
      descripcion: "Calcula la diferencia entre números de 3 cifras.",
      pregunta: "¿Cuánto es 450 - 125?",
      respuesta: "325",
      pista: "Resta primero 450 - 100 = 350, y luego quítale 25.",
      procedimiento: [
        "Restamos primero las centenas: 450 - 100 = 350.",
        "Luego restamos las decenas y unidades: 350 - 25 = 325."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "El triple de un número",
      descripcion: "Calcular el triple es multiplicar por 3.",
      pregunta: "¿Cuál es el triple de 12?",
      respuesta: "36",
      pista: "Multiplica 12 × 3 (o suma 12 + 12 + 12).",
      procedimiento: [
        "Multiplicamos 12 × 3.",
        "Unidades: 2 × 3 = 6; Decenas: 10 × 3 = 30 → 30 + 6 = 36."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Minutos en una hora ⏰",
      descripcion: "Calcula equivalencias de tiempo.",
      pregunta: "Si 1 hora tiene 60 minutos, ¿cuántos minutos hay en 2 horas?",
      respuesta: "120",
      pista: "Suma 60 + 60.",
      procedimiento: [
        "Multiplicamos 60 minutos × 2 horas (o sumamos 60 + 60).",
        "60 + 60 = 120 minutos."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "División entre 4",
      descripcion: "Reparte en 4 grupos iguales.",
      pregunta: "¿Cuánto es 32 ÷ 4?",
      respuesta: "8",
      pista: "¿Qué número multiplicado por 4 da 32?",
      procedimiento: [
        "Buscamos en la tabla del 4 qué número multiplicado por 4 da 32.",
        "Como 4 × 8 = 32, entonces 32 ÷ 4 = 8."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Multiplicación por 10",
      descripcion: "Aplica la regla rápida de multiplicar por 10.",
      pregunta: "¿Cuánto es 34 × 10?",
      respuesta: "340",
      pista: "Escribe el 34 y agrégale un cero a la derecha.",
      procedimiento: [
        "Para multiplicar cualquier número entero por 10, basta con añadir un cero al final.",
        "34 con un cero a la derecha es 340."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Problema de paquetes 📦",
      descripcion: "Multiplica para hallar el total.",
      pregunta: "Un álbum tiene 9 páginas y en cada página caben 5 cromos. ¿Cuántos cromos caben en total?",
      respuesta: "45",
      pista: "Multiplica 9 × 5.",
      procedimiento: [
        "Multiplicamos el número de páginas (9) por los cromos de cada página (5).",
        "9 × 5 = 45 cromos en total."
      ]
    }
  ],

  "4.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Multiplicación por 1 cifra",
      descripcion: "Resuelve el producto.",
      pregunta: "¿Cuánto es 124 × 3?",
      respuesta: "372",
      pista: "Multiplica 3×4=12 (llevas 1), 3×2+1=7, y 3×1=3.",
      procedimiento: [
        "Unidades: 3 × 4 = 12 (escribimos 2 y llevamos 1).",
        "Decenas: 3 × 2 = 6, más 1 que llevábamos = 7.",
        "Centenas: 3 × 1 = 3. Resultado final: 372."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "División exacta",
      descripcion: "Encuentra el cociente.",
      pregunta: "¿Cuánto es 72 ÷ 8?",
      respuesta: "9",
      pista: "Revisa la tabla del 8: ¿8 por cuánto es 72?",
      procedimiento: [
        "Buscamos en la tabla del 8 un número que multiplicado por 8 dé 72.",
        "Como 8 × 9 = 72, el cociente es 9."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Perímetro de un cuadrado",
      descripcion: "Calcula la suma de todos sus lados.",
      pregunta: "Un jardín cuadrado mide 6 metros de lado. ¿Cuál es su perímetro en metros? (Escribe solo el número)",
      respuesta: "24",
      pista: "Un cuadrado tiene 4 lados iguales: 6 + 6 + 6 + 6.",
      procedimiento: [
        "El perímetro es la suma de los 4 lados iguales del cuadrado.",
        "Calculamos: P = 4 × 6 = 24 metros."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Multiplicación por dos cifras",
      descripcion: "Multiplica paso a paso.",
      pregunta: "¿Cuánto es 23 × 12?",
      respuesta: "276",
      pista: "Multiplica 23 × 10 = 230 y súmale 23 × 2 = 46.",
      procedimiento: [
        "Descomponemos 12 en 10 + 2.",
        "Multiplicamos 23 × 10 = 230 y 23 × 2 = 46.",
        "Sumamos ambos productos parciales: 230 + 46 = 276."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "División de dos cifras entre una",
      descripcion: "Divide decenas y unidades.",
      pregunta: "¿Cuánto es 96 ÷ 4?",
      respuesta: "24",
      pista: "Divide 9 ÷ 4 = 2 (sobra 1), baja el 6 para formar 16, y 16 ÷ 4 = 4.",
      procedimiento: [
        "Dividimos 9 decenas entre 4: cabe a 2 (2 × 4 = 8) y sobra 1 decena.",
        "Bajamos el 6 junto al 1 formando 16. Dividimos 16 ÷ 4 = 4.",
        "Unimos ambos dígitos del cociente: 24."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Perímetro de un rectángulo",
      descripcion: "Suma los dos largos y los dos anchos.",
      pregunta: "Una cancha rectangular mide 10 m de largo y 5 m de ancho. ¿Cuál es su perímetro? (Solo el número)",
      respuesta: "30",
      pista: "Suma 10 + 10 + 5 + 5.",
      procedimiento: [
        "Un rectángulo tiene 2 lados de 10 m y 2 lados de 5 m.",
        "Sumamos todos los lados: P = 10 + 10 + 5 + 5 = 30 metros."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Conversión de kilómetros a metros",
      descripcion: "Recuerda que 1 kilómetro = 1000 metros.",
      pregunta: "¿Cuántos metros hay en 4 kilómetros? (Solo el número)",
      respuesta: "4000",
      pista: "Multiplica 4 × 1000.",
      procedimiento: [
        "Cada kilómetro equivale a 1000 metros.",
        "Multiplicamos: 4 × 1000 = 4000 metros."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Fracción de una cantidad",
      descripcion: "Calcula la tercera parte (1/3).",
      pregunta: "Si tienes 21 lápices y prestas 1/3 de ellos, ¿cuántos lápices prestaste?",
      respuesta: "7",
      pista: "Divide 21 entre 3.",
      procedimiento: [
        "Calcular 1/3 de una cantidad significa dividirla en 3 partes iguales.",
        "Calculamos: 21 ÷ 3 = 7 lápices."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Operación combinada sin paréntesis",
      descripcion: "Resuelve primero la multiplicación y luego la suma.",
      pregunta: "¿Cuánto es 10 + 6 × 3?",
      respuesta: "28",
      pista: "Primero multiplica 6 × 3 = 18, y luego suma 10.",
      procedimiento: [
        "Por orden de operaciones, resolvemos primero la multiplicación: 6 × 3 = 18.",
        "Luego sumamos el 10: 10 + 18 = 28."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Unidades de millar",
      descripcion: "Suma números de cuatro cifras.",
      pregunta: "¿Cuánto es 1450 + 2350?",
      respuesta: "3800",
      pista: "Suma 1400 + 2300 = 3700, y luego 50 + 50 = 100.",
      procedimiento: [
        "Sumamos las unidades de millar y centenas: 1400 + 2300 = 3700.",
        "Sumamos las decenas: 50 + 50 = 100.",
        "Juntamos ambos resultados: 3700 + 100 = 3800."
      ]
    }
  ],

  "5.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Fracciones equivalentes",
      descripcion: "Simplifica o amplifica fracciones.",
      pregunta: "Si comes 2/4 de una pizza, ¿a qué fracción simplificada equivale? (Ej: 1/3)",
      respuesta: "1/2",
      pista: "Divide tanto el numerador (2) como el denominador (4) para 2.",
      procedimiento: [
        "Dividimos el numerador entre 2: 2 ÷ 2 = 1.",
        "Dividimos el denominador entre 2: 4 ÷ 2 = 2.",
        "La fracción simplificada es 1/2."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Suma de decimales",
      descripcion: "Alinea la coma decimal para sumar.",
      pregunta: "¿Cuánto es 3.5 + 2.25? (Usa punto decimal)",
      respuesta: "5.75",
      pista: "3.50 + 2.25 = 5.75.",
      procedimiento: [
        "Igualamos las cifras decimales agregando un cero: 3.50 + 2.25.",
        "Sumamos centésimas (0+5=5), décimas (5+2=7) y enteros (3+2=5) → 5.75."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Área del rectángulo",
      descripcion: "Aplica la fórmula Área = base × altura.",
      pregunta: "Calcula el área de un rectángulo de 9 cm de base y 4 cm de altura (solo el número).",
      respuesta: "36",
      pista: "Multiplica 9 × 4.",
      procedimiento: [
        "Aplicamos la fórmula: Área = base × altura.",
        "Multiplicamos: 9 × 4 = 36 cm²."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Resta de decimales",
      descripcion: "Resta alineando los puntos decimales.",
      pregunta: "¿Cuánto es 8.75 - 3.25? (Usa punto decimal)",
      respuesta: "5.5",
      pista: "Resta 0.75 - 0.25 = 0.50 y 8 - 3 = 5.",
      procedimiento: [
        "Restamos los decimales: 0.75 - 0.25 = 0.50.",
        "Restamos los enteros: 8 - 3 = 5 → 5.5 (o 5.50)."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Suma de fracciones homogéneas",
      descripcion: "Suma los numeradores y conserva el mismo denominador.",
      pregunta: "¿Cuánto es 2/7 + 3/7? (Escribe como fracción, ej: 4/7)",
      respuesta: "5/7",
      pista: "Suma 2 + 3 y mantén el 7 abajo.",
      procedimiento: [
        "Como tienen el mismo denominador (7), sumamos directamente los numeradores: 2 + 3 = 5.",
        "Conservamos el denominador: 5/7."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Área del triángulo",
      descripcion: "Usa Área = (base × altura) ÷ 2.",
      pregunta: "Calcula el área de un triángulo de 8 cm de base y 5 cm de altura (solo el número).",
      respuesta: "20",
      pista: "Multiplica 8 × 5 = 40, y luego divide para 2.",
      procedimiento: [
        "Multiplicamos base por altura: 8 × 5 = 40.",
        "Dividimos entre 2: 40 ÷ 2 = 20 cm²."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Multiplicación de decimal por 10",
      descripcion: "Desplaza el punto decimal un lugar a la derecha.",
      pregunta: "¿Cuánto es 4.6 × 10?",
      respuesta: "46",
      pista: "Mueve el punto decimal una posición a la derecha.",
      procedimiento: [
        "Al multiplicar por 10, corremos el punto decimal un espacio a la derecha.",
        "4.6 se convierte en 46."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Número mixto a fracción impropia",
      descripcion: "Multiplica el entero por el denominador y suma el numerador.",
      pregunta: "Convierte el número mixto 2 1/3 a fracción impropia (ej: 5/3).",
      respuesta: "7/3",
      pista: "Multiplica (2 × 3) + 1 y mantén el denominador 3.",
      procedimiento: [
        "Multiplicamos el entero por el denominador: 2 × 3 = 6.",
        "Sumamos el numerador: 6 + 1 = 7.",
        "Mantenemos el denominador 3 → 7/3."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "División con divisor de 2 cifras",
      descripcion: "Encuentra el cociente exacto.",
      pregunta: "¿Cuánto es 144 ÷ 12?",
      respuesta: "12",
      pista: "¿Qué número multiplicado por 12 da 144?",
      procedimiento: [
        "Recordamos que 12 × 12 = 144.",
        "Por lo tanto, 144 ÷ 12 = 12."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Ángulo recto",
      descripcion: "Identifica la medida de los ángulos.",
      pregunta: "¿Cuántos grados mide un ángulo recto? (Solo el número)",
      respuesta: "90",
      pista: "Es la cuarta parte de una vuelta completa de 360°.",
      procedimiento: [
        "Una vuelta completa mide 360°.",
        "Un ángulo recto es un cuarto de vuelta: 360° ÷ 4 = 90°."
      ]
    }
  ],

  "6.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Suma de fracciones heterogéneas",
      descripcion: "Suma fracciones con distinto denominador.",
      pregunta: "¿Cuánto es 1/2 + 1/4? (Escribe como fracción, ej: 3/5)",
      respuesta: "3/4",
      pista: "1/2 equivale a 2/4. Ahora suma 2/4 + 1/4.",
      procedimiento: [
        "Convertimos 1/2 a cuartos multiplicando arriba y abajo por 2: 2/4.",
        "Sumamos las fracciones homogéneas: 2/4 + 1/4 = 3/4."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Mínimo Común Múltiplo (m.c.m.)",
      descripcion: "Encuentra el menor múltiplo común.",
      pregunta: "¿Cuál es el mínimo común múltiplo de 4 y 6?",
      respuesta: "12",
      pista: "Múltiplos de 4: 4, 8, 12... Múltiplos de 6: 6, 12...",
      procedimiento: [
        "Escribimos los múltiplos de 4: 4, 8, 12, 16...",
        "Escribimos los múltiplos de 6: 6, 12, 18...",
        "El menor múltiplo que se repite en ambos es 12."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Porcentajes básicos",
      descripcion: "Calcula el porcentaje de una cantidad.",
      pregunta: "Una mochila cuesta $40 y tiene el 25% de descuento. ¿Cuántos dólares te descuentan? (Solo el número)",
      respuesta: "10",
      pista: "El 25% equivale a la cuarta parte (40 ÷ 4).",
      procedimiento: [
        "El 25% equivale a 25/100 = 1/4 del total.",
        "Calculamos la cuarta parte de 40: 40 ÷ 4 = 10 dólares."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Máximo Común Divisor (M.C.D.)",
      descripcion: "Halla el mayor número que divide exactamente a ambos.",
      pregunta: "¿Cuál es el Máximo Común Divisor de 12 y 18?",
      respuesta: "6",
      pista: "Divisores de 12: 1, 2, 3, 4, 6, 12. Divisores de 18: 1, 2, 3, 6, 9, 18.",
      procedimiento: [
        "Divisores de 12: {1, 2, 3, 4, 6, 12}.",
        "Divisores de 18: {1, 2, 3, 6, 9, 18}.",
        "El mayor divisor común es 6."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Multiplicación de fracciones",
      descripcion: "Multiplica numerador con numerador y denominador con denominador.",
      pregunta: "¿Cuánto es (2/3) × (3/5) simplificado? (Ej: 1/4)",
      respuesta: "2/5",
      pista: "Multiplica 2×3 = 6 y 3×5 = 15, luego simplifica 6/15 entre 3.",
      procedimiento: [
        "Multiplicamos numeradores: 2 × 3 = 6.",
        "Multiplicamos denominadores: 3 × 5 = 15 → 6/15.",
        "Simplificamos dividiendo arriba y abajo entre 3: 2/5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Potencias cuadradas",
      descripcion: "Multiplica la base por sí misma dos veces.",
      pregunta: "¿Cuánto es 7²?",
      respuesta: "49",
      pista: "7² significa 7 × 7.",
      procedimiento: [
        "El exponente 2 indica que multiplicamos el 7 dos veces por sí mismo.",
        "7 × 7 = 49."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Área del círculo (con π ≈ 3.14)",
      descripcion: "Usa Área = π × r².",
      pregunta: "Si el radio de un círculo mide 10 cm, ¿cuál es su área usando π = 3.14? (Solo el número)",
      respuesta: "314",
      pista: "Calcula 3.14 × 10² = 3.14 × 100.",
      procedimiento: [
        "Elevamos el radio al cuadrado: r² = 10² = 100.",
        "Multiplicamos por π: 3.14 × 100 = 314 cm²."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "50% de una cantidad",
      descripcion: "El 50% representa exactamente la mitad.",
      pregunta: "En un colegio de 240 estudiantes, el 50% son mujeres. ¿Cuántas mujeres hay?",
      respuesta: "120",
      pista: "Divide 240 entre 2.",
      procedimiento: [
        "El 50% equivale a la mitad (1/2) de la cantidad total.",
        "Dividimos: 240 ÷ 2 = 120."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Números primos",
      descripcion: "Un número primo solo tiene dos divisores: el 1 y él mismo.",
      pregunta: "¿Cuál es el único número primo que es par?",
      respuesta: "2",
      pista: "Es el primer número primo.",
      procedimiento: [
        "Los divisores de 2 son únicamente 1 y 2.",
        "Cualquier otro número par es divisible para 2, por lo que no es primo. La respuesta es 2."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Conversión de fracción a decimal",
      descripcion: "Divide el numerador entre el denominador.",
      pregunta: "¿A qué número decimal equivale la fracción 3/4? (Usa punto decimal)",
      respuesta: "0.75",
      pista: "Divide 3 ÷ 4.",
      procedimiento: [
        "Dividimos el numerador 3 entre el denominador 4.",
        "3 ÷ 4 = 0.75."
      ]
    }
  ],

  "7.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Jerarquía de operaciones",
      descripcion: "Recuerda resolver primero multiplicaciones y divisiones.",
      pregunta: "¿Cuánto es 5 + 3 × 4?",
      respuesta: "17",
      pista: "Primero multiplica 3 × 4 = 12, y luego suma 5.",
      procedimiento: [
        "Resolvemos primero la multiplicación: 3 × 4 = 12.",
        "Luego sumamos: 5 + 12 = 17."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Proporcionalidad directa",
      descripcion: "Aplica la regla de tres simple.",
      pregunta: "Si 3 cuadernos cuestan $6, ¿cuánto costarán 5 cuadernos iguales? (Solo el número)",
      respuesta: "10",
      pista: "Cada cuaderno cuesta $2 (6 ÷ 3). Multiplica 2 × 5.",
      procedimiento: [
        "Hallamos el precio de 1 cuaderno: $6 ÷ 3 = $2.",
        "Multiplicamos por 5 cuadernos: 2 × 5 = 10 dólares."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Volumen de un cubo",
      descripcion: "Aplica Volumen = arista³.",
      pregunta: "¿Cuál es el volumen de un cubo cuya arista mide 3 cm? (Solo el número)",
      respuesta: "27",
      pista: "Multiplica 3 × 3 × 3.",
      procedimiento: [
        "Aplicamos la fórmula del volumen: V = a³ = 3³.",
        "Multiplicamos: 3 × 3 × 3 = 27 cm³."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Raíz cuadrada exacta",
      descripcion: "Busca qué número elevado al cuadrado da el radicando.",
      pregunta: "¿Cuál es la raíz cuadrada de 81 (√81)?",
      respuesta: "9",
      pista: "¿Qué número multiplicado por sí mismo da 81?",
      procedimiento: [
        "Buscamos un número positivo que al multiplicarse por sí mismo dé 81.",
        "Como 9 × 9 = 81, entonces √81 = 9."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Proporcionalidad inversa",
      descripcion: "A más trabajadores, menos tiempo tardan.",
      pregunta: "Si 2 pintores tardan 6 horas en pintar una pared, ¿cuántas horas tardarán 4 pintores al mismo ritmo?",
      respuesta: "3",
      pista: "Al duplicar los pintores (de 2 a 4), el tiempo se reduce a la mitad.",
      procedimiento: [
        "Multiplicamos pintores por horas: 2 × 6 = 12 horas-hombre de trabajo.",
        "Dividimos ese trabajo entre 4 pintores: 12 ÷ 4 = 3 horas."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Operaciones con paréntesis",
      descripcion: "Resuelve primero lo que está dentro del paréntesis.",
      pregunta: "¿Cuánto es (8 + 4) ÷ 3 + 2?",
      respuesta: "6",
      pista: "Primero (8 + 4) = 12, luego 12 ÷ 3 = 4, y finalmente suma 2.",
      procedimiento: [
        "Resolvemos el paréntesis: 8 + 4 = 12.",
        "Dividimos: 12 ÷ 3 = 4.",
        "Sumamos: 4 + 2 = 6."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Porcentaje de aumento",
      descripcion: "Calcula el 10% y súmalo al precio original.",
      pregunta: "Un producto cuesta $50 y sube un 10% por impuestos. ¿Cuál es su precio final? (Solo el número)",
      respuesta: "55",
      pista: "El 10% de 50 es 5. Súmale 5 a 50.",
      procedimiento: [
        "Calculamos el 10% de 50: 50 × 0.10 = $5.",
        "Sumamos el aumento al precio inicial: 50 + 5 = 55."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "División de fracciones",
      descripcion: "Multiplica en cruz (o invierte la segunda fracción).",
      pregunta: "¿Cuánto es (3/4) ÷ (1/2) simplificado? (Escribe como fracción, ej: 5/2)",
      respuesta: "3/2",
      pista: "Multiplica (3/4) × (2/1) = 6/4, y simplifica entre 2.",
      procedimiento: [
        "Invertimos la segunda fracción y multiplicamos: (3/4) × (2/1) = 6/4.",
        "Simplificamos dividiendo numerador y denominador entre 2: 3/2."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Potencia de exponente cero",
      descripcion: "Todo número distinto de cero elevado a 0 es igual a 1.",
      pregunta: "¿Cuánto es 15⁰ + 4¹?",
      respuesta: "5",
      pista: "15⁰ = 1 y 4¹ = 4.",
      procedimiento: [
        "Por propiedad de potencias, 15⁰ = 1 y 4¹ = 4.",
        "Sumamos: 1 + 4 = 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Razón matemática",
      descripcion: "Compara dos cantidades mediante un cociente.",
      pregunta: "En un salón hay 12 niños y 18 niñas. ¿Cuál es la razón simplificada de niños a niñas? (Ej: 1/3)",
      respuesta: "2/3",
      pista: "Simplifica la fracción 12/18 dividiendo entre 6.",
      procedimiento: [
        "Planteamos la razón: 12 / 18.",
        "Dividimos numerador y denominador entre su M.C.D. (6): (12÷6) / (18÷6) = 2/3."
      ]
    }
  ],

  // ==========================================
  // COLEGIO (BÁSICA SUPERIOR - 10 EJERCICIOS POR GRADO)
  // ==========================================
  "8.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Operaciones con números enteros",
      descripcion: "Aplica la regla de signos en suma y resta.",
      pregunta: "¿Cuánto es -8 + 13?",
      respuesta: "5",
      pista: "Signos diferentes se restan (13 - 8) y se conserva el signo del mayor.",
      procedimiento: [
        "Como tienen signos diferentes (-8 y +13), restamos sus valores absolutos: 13 - 8 = 5.",
        "Conservamos el signo del número mayor (+13), por lo que el resultado es 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Reducción de términos semejantes",
      descripcion: "Suma o resta expresiones algebraicas.",
      pregunta: "Simplifica: 5x + 3x - 2x",
      respuesta: "6x",
      pista: "Opera los coeficientes: (5 + 3 - 2)x.",
      procedimiento: [
        "Agrupamos los coeficientes de la variable x: (5 + 3 - 2)x.",
        "Operamos: 8 - 2 = 6 → 6x."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Ecuación lineal simple",
      descripcion: "Encuentra el valor de la incógnita x.",
      pregunta: "Si x + 7 = 15, ¿cuánto vale x?",
      respuesta: "8",
      pista: "Resta 7 a ambos lados: x = 15 - 7.",
      procedimiento: [
        "Pasamos el +7 al segundo miembro restando: x = 15 - 7.",
        "Resolvemos: x = 8."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Multiplicación de números enteros",
      descripcion: "Aplica la ley de signos: (-) × (-) = (+).",
      pregunta: "¿Cuánto es (-6) × (-4)?",
      respuesta: "24",
      pista: "Menos por menos da más, y 6 × 4 = 24.",
      procedimiento: [
        "Aplicamos la ley de signos en multiplicación: (-) × (-) = (+).",
        "Multiplicamos los valores absolutos: 6 × 4 = 24."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Valor numérico de una expresión",
      descripcion: "Sustituye la letra por el número indicado.",
      pregunta: "Si a = 4, ¿cuánto vale la expresión 3a - 5?",
      respuesta: "7",
      pista: "Reemplaza 'a' por 4: 3(4) - 5.",
      procedimiento: [
        "Sustituimos a = 4 en la expresión: 3(4) - 5.",
        "Multiplicamos primero: 12 - 5 = 7."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Ecuación con coeficiente",
      descripcion: "Despeja x dividiendo ambos lados.",
      pregunta: "Resuelve: 4x - 3 = 17. ¿Cuánto vale x?",
      respuesta: "5",
      pista: "Suma 3 al 17 (4x = 20) y luego divide para 4.",
      procedimiento: [
        "Sumamos 3 a ambos lados: 4x = 17 + 3 → 4x = 20.",
        "Dividimos entre 4: x = 20 ÷ 4 = 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Suma de fracciones negativas",
      descripcion: "Opera fracciones con igual denominador y signo negativo.",
      pregunta: "¿Cuánto es -3/5 + 1/5? (Escribe como fracción, ej: -1/5)",
      respuesta: "-2/5",
      pista: "Conserva el denominador 5 y opera los numeradores: -3 + 1.",
      procedimiento: [
        "Mantenemos el mismo denominador (5).",
        "Operamos los numeradores: -3 + 1 = -2 → -2/5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Ángulos complementarios",
      descripcion: "Dos ángulos son complementarios si suman 90°.",
      pregunta: "Si un ángulo mide 35°, ¿cuántos grados mide su ángulo complementario? (Solo el número)",
      respuesta: "55",
      pista: "Resta 90 - 35.",
      procedimiento: [
        "La suma de dos ángulos complementarios es 90°.",
        "Restamos: 90° - 35° = 55°."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Potencias de base negativa",
      descripcion: "Recuerda que un número negativo elevado a exponente par da positivo.",
      pregunta: "¿Cuánto es (-3)² + (-2)?",
      respuesta: "7",
      pista: "(-3)² = (-3)×(-3) = 9. Luego réstale 2.",
      procedimiento: [
        "Calculamos la potencia: (-3)² = 9.",
        "Sumamos el entero negativo: 9 + (-2) = 9 - 2 = 7."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Lenguaje algebraico",
      descripcion: "Traduce del lenguaje común a una ecuación.",
      pregunta: "El doble de un número más 4 es igual a 18. ¿Cuál es ese número?",
      respuesta: "7",
      pista: "Plantea 2x + 4 = 18 y despeja x.",
      procedimiento: [
        "Planteamos la ecuación: 2x + 4 = 18.",
        "Restamos 4: 2x = 14 → x = 14 ÷ 2 = 7."
      ]
    }
  ],

  "9.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Teorema de Pitágoras",
      descripcion: "Calcula la hipotenusa c = √(a² + b²).",
      pregunta: "En un triángulo rectángulo, los catetos miden 3 cm y 4 cm. ¿Cuánto mide la hipotenusa?",
      respuesta: "5",
      pista: "Calcula √(3² + 4²) = √(9 + 16) = √25.",
      procedimiento: [
        "Aplicamos c = √(a² + b²) = √(3² + 4²).",
        "Calculamos cuadrados: √(9 + 16) = √25 = 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Ecuación de primer grado con paréntesis",
      descripcion: "Aplica propiedad distributiva y despeja x.",
      pregunta: "Resuelve: 2(x + 3) = 14. ¿Cuánto vale x?",
      respuesta: "4",
      pista: "2x + 6 = 14 → 2x = 8.",
      procedimiento: [
        "Aplicamos propiedad distributiva: 2x + 6 = 14.",
        "Restamos 6: 2x = 14 - 6 → 2x = 8.",
        "Dividimos entre 2: x = 8 / 2 = 4."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Factor común",
      descripcion: "Factoriza la expresión algebraica.",
      pregunta: "Factoriza sacando el factor común: 3x + 6 (Ej: 2(x+1))",
      respuesta: "3(x+2)",
      pista: "El máximo común divisor de 3 y 6 es 3.",
      procedimiento: [
        "Hallamos el M.C.D. de 3 y 6, que es 3.",
        "Dividimos cada término entre 3: 3x/3 = x y 6/3 = 2.",
        "Escribimos la factorización: 3(x+2)."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Cálculo de un cateto (Pitágoras)",
      descripcion: "Usa a = √(c² - b²).",
      pregunta: "La hipotenusa de un triángulo rectángulo mide 10 cm y un cateto mide 6 cm. ¿Cuánto mide el otro cateto?",
      respuesta: "8",
      pista: "Calcula √(10² - 6²) = √(100 - 36).",
      procedimiento: [
        "Despejamos el cateto en el Teorema de Pitágoras: a = √(c² - b²).",
        "Sustituimos: a = √(10² - 6²) = √(100 - 36) = √64 = 8."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Producto notable: Binomio al cuadrado",
      descripcion: "Recuerda que (x + a)² = x² + 2ax + a².",
      pregunta: "Al desarrollar (x + 5)², ¿cuál es el término independiente (el número solo al final)?",
      respuesta: "25",
      pista: "Eleva al cuadrado el segundo término: 5².",
      procedimiento: [
        "Desarrollamos el binomio: (x + 5)² = x² + 2(x)(5) + 5² = x² + 10x + 25.",
        "El término independiente es 25."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Diferencia de cuadrados",
      descripcion: "Factoriza a² - b² = (a + b)(a - b).",
      pregunta: "Factoriza x² - 9 (Escribe sin espacios, ej: (x+2)(x-2))",
      respuesta: "(x+3)(x-3)",
      pista: "La raíz de x² es x y la raíz de 9 es 3.",
      procedimiento: [
        "Extraemos la raíz cuadrada de ambos términos: √(x²) = x y √9 = 3.",
        "Escribimos el producto de la suma por la diferencia: (x+3)(x-3)."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Propiedad de potencias: Producto de igual base",
      descripcion: "Conserva la base y suma los exponentes: xᵃ · xᵇ = xᵃ⁺ᵇ.",
      pregunta: "Si 2³ · 2² = 2ⁿ, ¿cuánto vale el exponente n?",
      respuesta: "5",
      pista: "Suma los exponentes 3 + 2.",
      procedimiento: [
        "Al multiplicar potencias de la misma base, sumamos sus exponentes: 3 + 2 = 5.",
        "Por lo tanto, 2³ · 2² = 2⁵ → n = 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Notación científica",
      descripcion: "Expresa números grandes como a × 10ⁿ.",
      pregunta: "Si el número 45000 se escribe en notación científica como 4.5 × 10ⁿ, ¿cuánto vale n?",
      respuesta: "4",
      pista: "Cuenta cuántos lugares se mueve el punto decimal hacia la izquierda hasta quedar después del 4.",
      procedimiento: [
        "Desplazamos el punto decimal desde el final de 45000 hasta quedar entre el 4 y el 5.",
        "Se mueve 4 lugares a la izquierda → 4.5 × 10⁴, por tanto n = 4."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Suma de ángulos internos de un triángulo",
      descripcion: "Los tres ángulos interiores de todo triángulo suman 180°.",
      pregunta: "En un triángulo, dos de sus ángulos miden 50° y 60°. ¿Cuántos grados mide el tercer ángulo? (Solo el número)",
      respuesta: "70",
      pista: "Resta 180 - (50 + 60).",
      procedimiento: [
        "Sumamos los dos ángulos conocidos: 50° + 60° = 110°.",
        "Restamos del total de 180°: 180° - 110° = 70°."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Ecuación con incógnita en ambos lados",
      descripcion: "Agrupa las x de un lado y los números del otro.",
      pregunta: "Resuelve: 5x - 2 = 3x + 8. ¿Cuánto vale x?",
      respuesta: "5",
      pista: "5x - 3x = 8 + 2 → 2x = 10.",
      procedimiento: [
        "Restamos 3x en ambos lados y sumamos 2: 5x - 3x = 8 + 2.",
        "Simplificamos: 2x = 10 → x = 10 ÷ 2 = 5."
      ]
    }
  ],

  "10.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Pendiente de una función lineal",
      descripcion: "En y = mx + b, 'm' representa la pendiente.",
      pregunta: "Dada la recta y = -4x + 9, ¿cuál es el valor de su pendiente?",
      respuesta: "-4",
      pista: "Observa el coeficiente que acompaña a la variable x.",
      procedimiento: [
        "Comparamos y = -4x + 9 con la forma pendiente-ordenada y = mx + b.",
        "El coeficiente de x es m = -4."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Sistemas de ecuaciones 2×2",
      descripcion: "Encuentra el valor de x en el sistema.",
      pregunta: "Si x + y = 10 y x - y = 4, ¿cuánto vale x?",
      respuesta: "7",
      pista: "Suma ambas ecuaciones: 2x = 14.",
      procedimiento: [
        "Sumamos ambas ecuaciones término a término: (x + x) + (y - y) = 10 + 4.",
        "Se cancela y: 2x = 14 → x = 14 / 2 = 7."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Razones trigonométricas",
      descripcion: "Usa sen(θ) = cateto opuesto / hipotenusa.",
      pregunta: "En un triángulo rectángulo, el cateto opuesto al ángulo A mide 5 y la hipotenusa mide 10. ¿Cuánto vale sen(A) en decimal?",
      respuesta: "0.5",
      pista: "Divide 5 ÷ 10.",
      procedimiento: [
        "Aplicamos la definición: sen(A) = Cateto Opuesto / Hipotenusa.",
        "Dividimos: 5 ÷ 10 = 0.5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Corte con el eje Y (Ordenada al origen)",
      descripcion: "En y = mx + b, 'b' es el valor donde la recta corta al eje vertical Y.",
      pregunta: "¿En qué valor del eje Y corta la recta y = 3x - 7?",
      respuesta: "-7",
      pista: "Evalúa la función cuando x = 0.",
      procedimiento: [
        "El corte con el eje Y ocurre cuando x = 0.",
        "Sustituimos: y = 3(0) - 7 = -7."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Coseno de un ángulo agudo",
      descripcion: "Usa cos(θ) = cateto adyacente / hipotenusa.",
      pregunta: "En un triángulo rectángulo, el cateto adyacente al ángulo B mide 8 y la hipotenusa mide 10. ¿Cuánto vale cos(B) en decimal?",
      respuesta: "0.8",
      pista: "Divide 8 ÷ 10.",
      procedimiento: [
        "Aplicamos la razón coseno: cos(B) = Cateto Adyacente / Hipotenusa.",
        "Dividimos: 8 ÷ 10 = 0.8."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Tangente de un ángulo agudo",
      descripcion: "Usa tan(θ) = cateto opuesto / cateto adyacente.",
      pregunta: "Si el cateto opuesto mide 12 y el cateto adyacente mide 4, ¿cuánto vale tan(θ)?",
      respuesta: "3",
      pista: "Divide 12 ÷ 4.",
      procedimiento: [
        "Aplicamos tan(θ) = Cateto Opuesto / Cateto Adyacente.",
        "Dividimos: 12 ÷ 4 = 3."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Racionalización básica",
      descripcion: "Elimina la raíz del denominador multiplicando arriba y abajo por √a.",
      pregunta: "Al racionalizar 6 / √3 se obtiene k√3. ¿Cuánto vale k?",
      respuesta: "2",
      pista: "(6√3) / 3 = 2√3.",
      procedimiento: [
        "Multiplicamos numerador y denominador por √3: (6 · √3) / (√3 · √3) = (6√3) / 3.",
        "Simplificamos 6 ÷ 3 = 2 → 2√3, por lo que k = 2."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Ecuación cuadrática incompleta",
      descripcion: "Despeja x² y extrae la raíz cuadrada.",
      pregunta: "Encuentra la solución positiva de x² - 36 = 0.",
      respuesta: "6",
      pista: "x² = 36 → x = √36.",
      procedimiento: [
        "Pasamos el 36 sumando: x² = 36.",
        "Extraemos la raíz cuadrada: x = ±6. La solución positiva es 6."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Factorización de trinomio x² + bx + c",
      descripcion: "Busca dos números que sumados den b y multiplicados den c.",
      pregunta: "Al factorizar x² + 5x + 6 se obtiene (x + 2)(x + k). ¿Cuánto vale k?",
      respuesta: "3",
      pista: "¿Qué número multiplicado por 2 da 6 y sumado con 2 da 5?",
      procedimiento: [
        "Buscamos dos números que multiplicados den 6 y sumados den 5: son 2 y 3.",
        "La factorización es (x + 2)(x + 3), por lo tanto k = 3."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Rectas paralelas",
      descripcion: "Dos rectas son paralelas si tienen exactamente la misma pendiente.",
      pregunta: "Si la recta L₁ es y = 5x - 2, ¿cuál debe ser la pendiente de una recta L₂ paralela a L₁?",
      respuesta: "5",
      pista: "La pendiente de L₁ es el coeficiente de x.",
      procedimiento: [
        "De L₁: y = 5x - 2 identificamos su pendiente m₁ = 5.",
        "Por condición de paralelismo (m₂ = m₁), la pendiente de L₂ también es 5."
      ]
    }
  ],

  // ==========================================
  // BACHILLERATO GENERAL UNIFICADO (10 EJERCICIOS POR NIVEL)
  // ==========================================
  "1.º Bachillerato": [
    {
      tipo: "pregunta",
      titulo: "Vértice de una parábola",
      descripcion: "Calcula la coordenada x del vértice usando x = -b / (2a).",
      pregunta: "En f(x) = x² - 4x + 3, ¿cuál es el valor de x en el vértice?",
      respuesta: "2",
      pista: "Aquí a = 1 y b = -4. Aplica -(-4) / (2×1).",
      procedimiento: [
        "Identificamos los coeficientes de f(x) = ax² + bx + c: a = 1, b = -4, c = 3.",
        "Aplicamos la fórmula de la coordenada x del vértice: x_v = -b / (2a).",
        "Sustituimos: x_v = -(-4) / (2 · 1) = 4 / 2 = 2."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Módulo de un vector en R²",
      descripcion: "Calcula la magnitud |v| = √(x² + y²).",
      pregunta: "Calcula el módulo del vector v = (6, 8).",
      respuesta: "10",
      pista: "Calcula √(6² + 8²) = √(36 + 64) = √100.",
      procedimiento: [
        "Usamos la fórmula de magnitud de un vector: |v| = √(x² + y²).",
        "Elevamos al cuadrado cada componente: 6² = 36 y 8² = 64.",
        "Sumamos y extraemos la raíz cuadrada: √(36 + 64) = √100 = 10."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Discriminante de ecuación cuadrática",
      descripcion: "Calcula Δ = b² - 4ac.",
      pregunta: "En 2x² + 5x + 2 = 0, ¿cuánto vale el discriminante Δ?",
      respuesta: "9",
      pista: "5² - 4(2)(2) = 25 - 16.",
      procedimiento: [
        "Identificamos los coeficientes: a = 2, b = 5, c = 2.",
        "Sustituimos en Δ = b² - 4ac → Δ = (5)² - 4(2)(2).",
        "Resolvemos: Δ = 25 - 16 = 9 (como Δ > 0, tiene dos raíces reales distintas)."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Producto escalar (punto) de vectores",
      descripcion: "Aplica u · v = x₁·x₂ + y₁·y₂.",
      pregunta: "Dados u = (3, -2) y v = (4, 5), calcula el producto escalar u · v.",
      respuesta: "2",
      pista: "Multiplica (3 × 4) + (-2 × 5).",
      procedimiento: [
        "Multiplicamos las primeras componentes: 3 × 4 = 12.",
        "Multiplicamos las segundas componentes: (-2) × 5 = -10.",
        "Sumamos ambos resultados: 12 + (-10) = 12 - 10 = 2."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Pendiente entre dos puntos",
      descripcion: "Usa la fórmula m = (y₂ - y₁) / (x₂ - x₁).",
      pregunta: "Calcula la pendiente de la recta que pasa por los puntos A(1, 2) y B(4, 11).",
      respuesta: "3",
      pista: "Resta (11 - 2) dividido entre (4 - 1).",
      procedimiento: [
        "Identificamos (x₁, y₁) = (1, 2) y (x₂, y₂) = (4, 11).",
        "Aplicamos m = (y₂ - y₁) / (x₂ - x₁) = (11 - 2) / (4 - 1).",
        "Simplificamos: m = 9 / 3 = 3."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Inecuación de primer grado",
      descripcion: "Despeja la variable x respetando el sentido de la desigualdad.",
      pregunta: "Si 3x - 5 > 10, ¿cuál es el menor número entero que puede tomar x?",
      respuesta: "6",
      pista: "Resuelve 3x > 15 → x > 5. Busca el entero inmediatamente mayor que 5.",
      procedimiento: [
        "Sumamos 5 a ambos lados: 3x > 10 + 5 → 3x > 15.",
        "Dividimos entre 3: x > 15 / 3 → x > 5.",
        "Como x debe ser estrictamente mayor que 5, el menor número entero válido es 6."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Distancia entre dos puntos",
      descripcion: "Aplica d = √[(x₂ - x₁)² + (y₂ - y₁)²].",
      pregunta: "Calcula la distancia entre P(-1, 2) y Q(2, 6).",
      respuesta: "5",
      pista: "d = √[(2 - (-1))² + (6 - 2)²] = √(3² + 4²).",
      procedimiento: [
        "Calculamos la diferencia en x: x₂ - x₁ = 2 - (-1) = 3.",
        "Calculamos la diferencia en y: y₂ - y₁ = 6 - 2 = 4.",
        "Aplicamos Pitágoras: d = √(3² + 4²) = √(9 + 16) = √25 = 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Ecuación con valor absoluto",
      descripcion: "Recuerda que |u| = a implica u = a o u = -a.",
      pregunta: "Encuentra la solución positiva de la ecuación |2x - 4| = 6.",
      respuesta: "5",
      pista: "Plantea 2x - 4 = 6 y despeja x.",
      procedimiento: [
        "Planteamos los dos casos posibles: 2x - 4 = 6  ó  2x - 4 = -6.",
        "Caso 1: 2x = 6 + 4 → 2x = 10 → x = 5.",
        "Caso 2: 2x = -6 + 4 → 2x = -2 → x = -1. La solución positiva es 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Evaluación de función compuesta",
      descripcion: "Calcula primero la función interna g(x) y luego f(g(x)).",
      pregunta: "Si f(x) = 2x + 1 y g(x) = x² - 3, ¿cuánto vale f(g(2))?",
      respuesta: "3",
      pista: "Primero halla g(2) = 2² - 3 = 1, y reemplaza ese 1 en f(x).",
      procedimiento: [
        "Evaluamos la función interna g(2): g(2) = (2)² - 3 = 4 - 3 = 1.",
        "Sustituimos ese resultado en f(x): f(1) = 2(1) + 1.",
        "Resolvemos: 2 + 1 = 3."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Estadística: Media aritmética",
      descripcion: "Suma todos los datos y divide para el total de observaciones.",
      pregunta: "Las notas de un estudiante son: 7, 8, 9, 10 y 6. ¿Cuál es su promedio?",
      respuesta: "8",
      pista: "Suma 7 + 8 + 9 + 10 + 6 y divide para 5.",
      procedimiento: [
        "Sumamos las 5 calificaciones: 7 + 8 + 9 + 10 + 6 = 40.",
        "Dividimos la suma total entre el número de datos (n = 5): 40 ÷ 5 = 8."
      ]
    }
  ],

  "2.º Bachillerato": [
    {
      tipo: "pregunta",
      titulo: "Logaritmos básicos",
      descripcion: "Aplica la definición: log_b(x) = y ↔ b^y = x.",
      pregunta: "¿Cuál es el valor de log₂(32)?",
      respuesta: "5",
      pista: "¿A qué exponente debes elevar el 2 para obtener 32?",
      procedimiento: [
        "Planteamos la equivalencia exponencial: 2^y = 32.",
        "Descomponemos 32 en factores primos: 32 = 2 × 2 × 2 × 2 × 2 = 2⁵.",
        "Igualando exponentes: y = 5."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Progresión aritmética",
      descripcion: "Usa a_n = a_1 + (n - 1)·d.",
      pregunta: "En la sucesión 3, 7, 11, 15..., ¿cuál es el sexto término (a₆)?",
      respuesta: "23",
      pista: "La diferencia común es d = 4. Calcula 3 + (6 - 1)×4.",
      procedimiento: [
        "Identificamos el primer término a₁ = 3 y la diferencia d = 7 - 3 = 4.",
        "Aplicamos a₆ = a₁ + (6 - 1)·d = 3 + 5(4).",
        "Calculamos: 3 + 20 = 23."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Probabilidad simple",
      descripcion: "Casos favorables dividido entre casos totales.",
      pregunta: "Al lanzar un dado normal de 6 caras, ¿cuál es la probabilidad de obtener un número par? (Escribe como fracción simplificada, ej: 1/3)",
      respuesta: "1/2",
      pista: "Hay 3 números pares (2, 4, 6) de 6 posibles (3/6).",
      procedimiento: [
        "Espacio muestral S = {1, 2, 3, 4, 5, 6} → Total de casos = 6.",
        "Casos favorables (números pares) = {2, 4, 6} → 3 casos.",
        "Probabilidad P = 3 / 6. Simplificando entre 3 obtenemos 1/2."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Ecuación exponencial",
      descripcion: "Iguala las bases de ambos lados de la ecuación.",
      pregunta: "Resuelve para x: 3^(x + 1) = 81",
      respuesta: "3",
      pista: "Escribe 81 como potencia de base 3 (81 = 3⁴).",
      procedimiento: [
        "Expresamos 81 como una potencia de base 3: 81 = 3⁴.",
        "Reescribimos la ecuación: 3^(x + 1) = 3⁴.",
        "Como las bases son iguales, igualamos exponentes: x + 1 = 4 → x = 3."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Propiedades de logaritmos",
      descripcion: "Usa log(A) + log(B) = log(A · B).",
      pregunta: "Calcula el valor numérico de: log₁₀(20) + log₁₀(5)",
      respuesta: "2",
      pista: "Une en un solo logaritmo: log₁₀(20 × 5) = log₁₀(100).",
      procedimiento: [
        "Aplicamos la propiedad de suma de logaritmos: log₁₀(20 × 5).",
        "Multiplicamos el argumento: log₁₀(100).",
        "Como 10² = 100, el resultado es 2."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Progresión geométrica",
      descripcion: "Usa la fórmula a_n = a_1 · r^(n - 1).",
      pregunta: "En la progresión geométrica 2, 6, 18..., ¿cuál es el cuarto término (a₄)?",
      respuesta: "54",
      pista: "La razón es r = 6 ÷ 2 = 3. Multiplica 18 × 3.",
      procedimiento: [
        "Identificamos a₁ = 2 y la razón común r = 6 / 2 = 3.",
        "Aplicamos a₄ = a₁ · r³ = 2 · (3)³.",
        "Resolvemos: 2 · 27 = 54."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Determinante de una matriz 2×2",
      descripcion: "Para [[a, b], [c, d]], el determinante es (a·d) - (b·c).",
      pregunta: "Calcula el determinante de la matriz A = [[4, 3], [2, 5]].",
      respuesta: "14",
      pista: "Multiplica la diagonal principal (4×5) y resta la secundaria (3×2).",
      procedimiento: [
        "Multiplicamos los elementos de la diagonal principal: 4 × 5 = 20.",
        "Multiplicamos los elementos de la diagonal secundaria: 3 × 2 = 6.",
        "Restamos ambos productos: det(A) = 20 - 6 = 14."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Identidad trigonométrica fundamental",
      descripcion: "Recuerda que sen²(x) + cos²(x) = 1.",
      pregunta: "Si sen(x) = 0.6 y x está en el primer cuadrante, ¿cuánto vale cos(x)? (En decimal)",
      respuesta: "0.8",
      pista: "cos(x) = √(1 - 0.6²) = √(1 - 0.36) = √0.64.",
      procedimiento: [
        "Partimos de sen²(x) + cos²(x) = 1 → cos²(x) = 1 - (0.6)².",
        "Calculamos: cos²(x) = 1 - 0.36 = 0.64.",
        "Extraemos la raíz positiva (primer cuadrante): cos(x) = √0.64 = 0.8."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Conversión de grados a radianes",
      descripcion: "Multiplica los grados por π / 180°.",
      pregunta: "¿A cuántos grados sexagesimales equivale el ángulo π/3 rad?",
      respuesta: "60",
      pista: "Sustituye π por 180° y divide para 3.",
      procedimiento: [
        "Sabemos que π radianes equivalen exactamente a 180°.",
        "Dividimos: 180° / 3 = 60°."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Permutaciones simples",
      descripcion: "El número de formas de ordenar n elementos distintos es n!.",
      pregunta: "¿De cuántas maneras distintas pueden sentarse 4 estudiantes en una fila de 4 asientos?",
      respuesta: "24",
      pista: "Calcula el factorial 4! = 4 × 3 × 2 × 1.",
      procedimiento: [
        "Para el primer asiento hay 4 opciones, para el segundo 3, para el tercero 2 y para el cuarto 1.",
        "Calculamos P₄ = 4! = 4 × 3 × 2 × 1 = 24."
      ]
    }
  ],

  "3.º Bachillerato": [
    {
      tipo: "pregunta",
      titulo: "Límite algebraico",
      descripcion: "Evalúa el límite por sustitución directa.",
      pregunta: "Calcula el límite cuando x → 3 de f(x) = 2x² - 5.",
      respuesta: "13",
      pista: "Sustituye x = 3: 2(3²) - 5 = 2(9) - 5.",
      procedimiento: [
        "Como es una función polinómica continua, sustituimos directamente x = 3.",
        "Evaluamos: 2(3)² - 5 = 2(9) - 5.",
        "Resolvemos: 18 - 5 = 13."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Primera derivada",
      descripcion: "Aplica la regla de la potencia: d/dx(xⁿ) = n·xⁿ⁻¹.",
      pregunta: "Si f(x) = 4x³ + 2x, ¿cuánto vale f'(1) (la derivada evaluada en x = 1)?",
      respuesta: "14",
      pista: "La derivada es f'(x) = 12x² + 2. Ahora reemplaza x = 1.",
      procedimiento: [
        "Derivamos término a término: d/dx(4x³) = 12x² y d/dx(2x) = 2.",
        "Obtenemos f'(x) = 12x² + 2.",
        "Evaluamos en x = 1: f'(1) = 12(1)² + 2 = 12 + 2 = 14."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Integral definida básica",
      descripcion: "Calcula el área bajo la curva.",
      pregunta: "Calcula la integral definida de f(x) = 2x desde x = 0 hasta x = 4.",
      respuesta: "16",
      pista: "La antiderivada de 2x es x². Evalúa 4² - 0².",
      procedimiento: [
        "Hallamos la antiderivada de 2x: ∫ 2x dx = x².",
        "Aplicamos el Teorema Fundamental del Cálculo entre 0 y 4: [x²]₀⁴ = (4)² - (0)².",
        "Resolvemos: 16 - 0 = 16."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Límite indeterminado 0/0",
      descripcion: "Factoriza el numerador usando diferencia de cuadrados.",
      pregunta: "Calcula el límite cuando x → 2 de (x² - 4) / (x - 2).",
      respuesta: "4",
      pista: "Factoriza x² - 4 = (x - 2)(x + 2) y simplifica (x - 2).",
      procedimiento: [
        "Al sustituir x = 2 obtenemos 0/0 (indeterminación).",
        "Factorizamos el numerador: (x² - 4) = (x - 2)(x + 2).",
        "Simplificamos (x - 2) con el denominador y evaluamos x + 2 en x = 2: 2 + 2 = 4."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Pendiente de la recta tangente",
      descripcion: "La pendiente de la tangente en x = a es f'(a).",
      pregunta: "Halla la pendiente de la recta tangente a la curva y = x² + 3x en el punto x = 2.",
      respuesta: "7",
      pista: "Deriva y' = 2x + 3 y reemplaza x = 2.",
      procedimiento: [
        "Calculamos la primera derivada de y = x² + 3x → y' = 2x + 3.",
        "Evaluamos la derivada en x = 2 para obtener la pendiente m: m = 2(2) + 3 = 4 + 3 = 7."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Regla de la cadena",
      descripcion: "Deriva la función externa y multiplica por la derivada interna.",
      pregunta: "Si f(x) = (2x - 1)³, ¿cuánto vale f'(1)?",
      respuesta: "6",
      pista: "f'(x) = 3(2x - 1)² · 2 = 6(2x - 1)². Evalúa en x = 1.",
      procedimiento: [
        "Aplicamos regla de la cadena: f'(x) = 3(2x - 1)² · d/dx(2x - 1).",
        "La derivada interna es 2, por tanto: f'(x) = 6(2x - 1)².",
        "Evaluamos en x = 1: f'(1) = 6(2(1) - 1)² = 6(1)² = 6."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Punto crítico (Máximo o Mínimo)",
      descripcion: "Iguala la primera derivada a cero: f'(x) = 0.",
      pregunta: "¿En qué valor de x alcanza su punto mínimo la función f(x) = x² - 6x + 10?",
      respuesta: "3",
      pista: "Calcula f'(x) = 2x - 6 y resuelve 2x - 6 = 0.",
      procedimiento: [
        "Derivamos la función: f'(x) = 2x - 6.",
        "Igualamos a cero para hallar el punto crítico: 2x - 6 = 0.",
        "Despejamos x: 2x = 6 → x = 3."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Segunda derivada (Aceleración)",
      descripcion: "La aceleración es la segunda derivada de la posición s(t).",
      pregunta: "La posición de un móvil es s(t) = t³ + 2t² - 5t. ¿Cuál es su aceleración s''(2) en t = 2?",
      respuesta: "16",
      pista: "s'(t) = 3t² + 4t - 5; luego deriva de nuevo para obtener s''(t) = 6t + 4.",
      procedimiento: [
        "Primera derivada (velocidad): s'(t) = 3t² + 4t - 5.",
        "Segunda derivada (aceleración): s''(t) = 6t + 4.",
        "Evaluamos en t = 2: s''(2) = 6(2) + 4 = 12 + 4 = 16."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Integral definida de función cuadrática",
      descripcion: "Integra 3x² y evalúa los límites de integración.",
      pregunta: "Calcula el valor de la integral definida ∫ 3x² dx desde x = 1 hasta x = 3.",
      respuesta: "26",
      pista: "La antiderivada de 3x² es x³. Calcula 3³ - 1³.",
      procedimiento: [
        "Calculamos la antiderivada: ∫ 3x² dx = 3(x³/3) = x³.",
        "Evaluamos en los límites [x³]₁³ = (3)³ - (1)³.",
        "Resolvemos: 27 - 1 = 26."
      ]
    },
    {
      tipo: "pregunta",
      titulo: "Producto escalar en el espacio R³",
      descripcion: "Dos vectores son perpendiculares si u · v = 0.",
      pregunta: "Si u = (2, -1, 4) y v = (3, 2, k) son perpendiculares, ¿cuánto vale k?",
      respuesta: "-1",
      pista: "Plantea 2(3) + (-1)(2) + 4(k) = 0 y despeja k.",
      procedimiento: [
        "Por condición de perpendicularidad, u · v = 0.",
        "Calculamos el producto punto: (2)(3) + (-1)(2) + (4)(k) = 0 → 6 - 2 + 4k = 0.",
        "Despejamos k: 4 + 4k = 0 → 4k = -4 → k = -1."
      ]
    }
  ]
};
