const nombres = ["ana", "luis", "pedro", "sol", "andres"];

const filtrados = nombres.filter(nombre => 
  nombre.length > 4 && nombre.includes("a")
);

console.log(filtrados);


//El propósito del ejercicio es practicar el uso del método filter() para filtrar elementos de un arreglo según múltiples criterios lógicos, reforzando el manejo de condiciones y métodos de cadenas en JavaScript.