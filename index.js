import { calcularEnvio } from "./envio.js";
import { calcularDescuento } from "./descuentos.js";
import { esVip } from "./vip.js";
import {
    mostrarInventario,
    agregarProducto,
    eliminarUltimoProducto,
    reemplazarProducto,
    buscarProducto,
    ordenarProductos,
    mostrarCantidad
} from "./inventario.js";

let nombreUsuario = prompt("Bienvenido a la tienda Gamer, por favor ingresa tu nombre de usuario");
let cantidad = parseInt(prompt("¿Cuántos productos deseas comprar?"));
let totalCompra = parseFloat(prompt("¿Cuál es el total de tu compra?"));

calcularEnvio(cantidad);
calcularDescuento(totalCompra);
esVip(cantidad, totalCompra);

console.log(`Gracias por tu compra, ${nombreUsuario}. Tu total es de $${totalCompra} USD. ¡Esperamos verte pronto!`);


console.log("\n--- Inventario Gamer ---");


mostrarInventario();

mostrarCantidad();

agregarProducto("Silla Gamer");
agregarProducto("Mouse");


buscarProducto("Teclado");
buscarProducto("Microfono");


reemplazarProducto(0, "Mouse Inalámbrico");


ordenarProductos();


eliminarUltimoProducto();

