const numeros = [1, 2, 3, 4, 5, 6];

const resultado = numeros.map(num => 
  num % 2 === 0 ? num * 2 : num
);

console.log(resultado);


//El propósito del ejercicio es practicar el uso del método de arreglo map() junto con el operador ternario, aplicando transformaciones condicionales de forma concisa y funcional en JavaScript.