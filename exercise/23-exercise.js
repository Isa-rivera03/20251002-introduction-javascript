const numeros = [3, 5, 7, 9, 11];

const encontrado = numeros.find(num => num === 7);

if (encontrado) {
  console.log("Encontrado");
} else {
  console.log("No encontrado");
}


//El objetivo del ejercicio es aprender a buscar elementos dentro de un arreglo usando find(), y cómo usar condicionales para actuar según el resultado de la búsqueda.