let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020
};


let { marca, año } = coche;

console.log(marca); 
console.log(año);   

//El propósito del ejercicio es practicar la desestructuración de objetos, una técnica que permite escribir código más limpio y legible al evitar el uso repetido de la notación de punto (coche.marca, coche.año).