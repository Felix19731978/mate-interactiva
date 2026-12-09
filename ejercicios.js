const baseDatosEjercicios = {
  "1.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Conteo de frutas 🍎",
      descripcion: "Cuenta cuántas manzanas hay en total.",
      pregunta: "Si tienes 🍎🍎🍎 y te regalan 🍎🍎, ¿cuántas manzanas tienes?",
      respuesta: "5",
      pista: "Cuenta todas las manzanas una por una."
    }
  ],
  "2.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Suma con decenas",
      descripcion: "Resuelve la siguiente suma.",
      pregunta: "¿Cuánto es 25 + 14?",
      respuesta: "39",
      pista: "Suma primero las unidades (5 + 4) y luego las decenas (2 + 1)."
    }
  ],
  "8.º Grado": [
    {
      tipo: "pregunta",
      titulo: "Ecuación lineal simple",
      descripcion: "Encuentra el valor de x.",
      pregunta: "Si x + 7 = 15, ¿cuánto vale x?",
      respuesta: "8",
      pista: "Resta 7 a ambos lados de la ecuación."
    }
  ],
  "1.º Bachillerato": [
    {
      tipo: "pregunta",
      titulo: "Vértice de una parábola",
      descripcion: "Calcula la coordenada x del vértice.",
      pregunta: "En f(x) = x² - 4x + 3, ¿cuál es el valor de x en el vértice? (Usa -b / 2a)",
      respuesta: "2",
      pista: "Aquí a = 1 y b = -4."
    }
  ]
  // Para agregar más grados o ejercicios, copia el formato de arriba.
  // Si quieres incrustar un juego de Wordwall, Educaplay o GeoGebra, usa:
  // { tipo: "iframe", titulo: "Juego", descripcion: "Completa el reto", codigoEmbed: '<iframe src="..."></iframe>' }
};