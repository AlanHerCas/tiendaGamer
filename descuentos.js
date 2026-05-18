

export function calcularDescuento(totalCompra) {
    if (totalCompra <= 199.99) {
        console.log("Agrega mas productos a tu carrito para obtener un descuento");
    } else if (totalCompra >= 200 && totalCompra <= 499.99) {
        console.log("Tienes un descuento del 5%, falta poco para obtener un descuento mayor");
    } else if (totalCompra >= 500) {
        console.log("Tienes un descuento del 12%");
    } else {
        console.log("Total inválido");
    }
}
