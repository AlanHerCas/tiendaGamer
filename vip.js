
export function esVip(cantidad, totalCompra){
    if (cantidad > 10 && totalCompra > 1000) {
        console.log("¡Felicidades! Eres un cliente VIP y tienes acceso a beneficios exclusivos.");
    } else {
        console.log("No cumples con los requisitos para ser un cliente VIP, realiza una compra mayor");
    }
}