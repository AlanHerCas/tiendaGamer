import {productos} from "./envio.js";
import {productosSeleccionados} from "./envio.js";




export function calcularDescuento(productosSeleccionados) {
    if (productosSeleccionados <= 199.99) {
        console.log("Agrega mas productos a tu carrito para obtener un descuento");
    }else if (productosSeleccionados >= 200 && productosSeleccionados <= 499.99) {
        console.log("Tienes un descuento del 5%");
    }else if (productosSeleccionados >= 500) {
        console.log("Tienes un descuento del 12%");
    }
}