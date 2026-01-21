const opciones = ["1 - Ver producto \n" + "2 - Agregar al carrito \n" + "3 - Ver total \n" + "4 - Salir \n"] 

const productos = [
  { id: 1, nombre: "Remera", precio: 3000 },
  { id: 2, nombre: "Campera", precio: 9000 },  
  { id: 3, nombre: "Pantalón", precio: 5000 },
  { id: 4, nombre: "Zapatillas", precio: 20000 }
];

let compraTotal = 0

// Función que ejecuta la visualizacion de los productos 

const mostrarProductos = function () {
  let listado = "Productos disponibles: \n\n";

  for (let i = 0; i < productos.length; i++) {
    listado +=  (productos[i].id +" - "+ productos[i].nombre +" "+ productos[i].precio + "\n")

  }

  return prompt(listado)
} 

// Función para agregar productos al carrito

const incluirAlCarrito = function () {
  let carrito = prompt("Pon el número (id) del producto que desees comprar")

  // Validar que sea un número entero
  if (isNaN(carrito)) {
    alert("Debes ingresar un número válido");
    return;
  }
  
  carrito = parseInt(carrito);

  if (carrito >= 1 && carrito <= productos.length) {
    let cantidad = prompt("Cuantas quieres comprar?");
    
    if (isNaN(cantidad)) {
      alert("Debes ingresar una cantidad válida");
      return;
    }

    cantidad = parseInt(cantidad);
    
    let producto = productos[carrito - 1];
    let subtotal = producto.precio * cantidad;

    compraTotal += subtotal 

    alert(`Agregaste ${cantidad} productos de ${producto.nombre}`);

    console.log(`Producto agregado: ${producto.nombre}`);
    console.log(`Cantidad: ${cantidad}`);
    console.log(`Subtotal: $${subtotal}`);

  } else {
    alert("El id no es valido, por favor intente de nuevo")
  } 
}

// Función para ver el carrito

const mostrarTotal = function () {
  alert("El total de tu compra es de $" + compraTotal),
  console.log("Total final de la compra: $" + compraTotal);
}

// Inicio del simulador 

alert("Bienvenido a la tienda de ropa");

let salir = false;

while (!salir) {

  let opcion = prompt("Elegí una opción:\n\n" + opciones[0] );

  if (opcion === "1") {
    mostrarProductos();

  } else if (opcion === "2") {
    incluirAlCarrito();

  } else if (opcion === "3") {
    mostrarTotal();

  } else if (opcion === "4") {
    alert("Gracias por visitar la tienda");
    salir = true;

  } else {
    alert("Opción inválida, por favor intentá nuevamente");
  }
}


