
export const productos = [
    { name: "mouse Gamer logitech", price: 19.99 },
    { name: "teclado Gamer", price: 29.99 },
    { name: "auriculares Gamer", price: 39.99 },
    { name: "monitor Gamer", price: 199.99 },
    { name: "silla Gamer", price: 149.99 },
    { name: "tarjeta gráfica Gamer", price: 499.99 },
    { name: "procesador Gamer", price: 299.99 },
    { name: "memoria RAM Gamer", price: 89.99 },
    { name: "disco duro Gamer", price: 79.99 },
    { name: "fuente de poder Gamer", price: 109.99 },
    { name: "placa base Gamer", price: 149.99 },
    { name: "refrigeración Gamer", price: 59.99 },
    { name: "caja Gamer", price: 89.99 },
];

let cantidadProductos = parseInt(
    prompt("Ingrese la cantidad de productos que desea comprar:")
);

export let seleccionarProducto = parseInt(
    prompt(
        "Ingrese el número del producto que desea comprar (1. mouse Gamer logitech, 2. teclado Gamer, 3. auriculares Gamer, 4. monitor Gamer, 5. silla Gamer, 6. tarjeta gráfica Gamer, 7. procesador Gamer, 8. memoria RAM Gamer, 9. disco duro Gamer, 10. fuente de poder Gamer, 11. placa base Gamer, 12. refrigeración Gamer, 13. caja Gamer):"
    )
);

export let productosSeleccionados = productos[seleccionarProducto - 1].price;


export function calcularEnvio(cantidadProductos) {
    
    if (cantidadProductos < 3) {
        console.log("no se permiten compras menores a 3 productos");
    }else if (cantidadProductos >= 3 && cantidadProductos <= 10) {
        console.log("el costo de envío es de $15 USD");
    }else if (cantidadProductos > 10) {
        console.log("El envio es gratuito");
    }
}

calcularEnvio(cantidadProductos);