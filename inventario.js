export let productos = ["Mouse", "Teclado", "Monitor", "Audifonos"];

export function mostrarInventario() {
    console.log("Inventario");
    for (let i = 0; i < productos.length; i++) {
        console.log(`${i + 1}: ${productos[i]}`);
    }
}

export function agregarProducto(producto) {
    if (productos.indexOf(producto) !== -1) {
        console.log("Este producto ya existe");
    } else {
        productos.push(producto);
        console.log(`Producto "${producto}" agregado exitosamente.`);
        mostrarInventario();
    }
}

export function eliminarUltimoProducto() {
    if (productos.length > 0) {
        let productoEliminado = productos.pop();
        console.log(`Producto eliminado: ${productoEliminado}`);
        mostrarInventario();
    } else {
        console.log("No hay productos para eliminar.");
    }
}

export function reemplazarProducto(indice, nuevoProducto) {
    if (indice >= 0 && indice < productos.length) {
        productos.splice(indice, 1, nuevoProducto);
        console.log(`Producto en la posición ${indice + 1} reemplazado por "${nuevoProducto}".`);
        mostrarInventario();
    } else {
        console.log("El índice no existe en el inventario.");
    }
}

export function buscarProducto(producto) {
    let indice = productos.indexOf(producto);
    if (indice !== -1) {
        console.log(`El producto "${producto}" se encuentra en la posición: ${indice + 1}`);
    } else {
        console.log(`El producto "${producto}" no existe en el inventario.`);
    }
}

export function ordenarProductos() {
    productos.sort();
    console.log("Inventario ordenado");
    mostrarInventario();
}

export function mostrarCantidad() {
    console.log(`Cantidad total de productos en el inventario: ${productos.length}`);
}
