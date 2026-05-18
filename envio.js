

export function calcularEnvio(cantidad) {
    if (cantidad > 10) {
        console.log("El envío es gratuito");
    } else if (cantidad >= 3 && cantidad <= 10) {
        console.log("El envío tiene un costo de $15 USD");
    } else {
        console.log("no se permiten compras menores a 3 productos");
    }
}