let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,
  info: function() {
    return this.marca + " " + this.modelo + " (" + this.año + ")";
  }
};

console.log(coche.info());

//El objetivo del ejercicio es comprender cómo organizar información dentro de objetos, cómo definir métodos y cómo usar this para referirse a los datos internos del mismo objeto en JavaScript.




