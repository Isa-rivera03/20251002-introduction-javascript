const contarVocales = texto => {
  let contador = 0;
  for (let letra of texto) {
    if ("aeiouAEIOU".includes(letra)) contador++;
  }
  return contador;
};


console.log(contarVocales("Hola")); 
console.log(contarVocales("Mundo")); 


//El objetivo del ejercicio es practicar el uso de bucles for...of, la función includes() para buscar caracteres dentro de una cadena, y la manipulación de texto dentro de funciones en JavaScript.
