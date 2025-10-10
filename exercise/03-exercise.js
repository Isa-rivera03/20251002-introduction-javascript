let rol = "user"; 

if (rol === "admin") {
  console.log("Acceso total");
} else if (rol === "user") {
  console.log("Acceso limitado");
} else if (rol === "guest") {
  console.log("Inicia sesión para continuar");
} else {
  console.log("Rol no válido");
}


//TENEMOS QUE DECLARAR ROL CON VALORES POSIBLES, EN ESTE CASO 
//ASIGNAMOS EL VALOR DE USER POR ENDE EL RESULTADO TIENE QUE SE 
//ACCESO LIMITADO 