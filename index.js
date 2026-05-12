import {cantidadProductos, seleccionarProducto, productosSeleccionados, calcularEnvio} from "./envio.js";
import {calcularDescuento} from "./descuentos.js";

let nombreCliente = prompt("Ingrese su nombre:");
console.log("Bienvenido a la tienda Gamer " + nombreCliente + "!");


calcularDescuento(seleccionarProducto);
calcularDescuento(productosSeleccionados);
calcularEnvio(cantidadProductos);