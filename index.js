
const API_URL = "https://fakestoreapi.com/products";


const args = process.argv.slice(2);
const accion = args[0];       
const recursoYId = args[1];   

async function gestionarProductos() {
    try {
    // Consultar Todos los Productos
    if (accion === "GET" && recursoYId === "products") {
        const response = await fetch(API_URL);
        const productos = await response.json();
        console.log(" Lista completa de productos:", productos);
        return;
    }

    // Consultar un Producto Específico
    if (accion === "GET" && recursoYId && recursoYId.startsWith("products/")) {
        const id = recursoYId.split("/")[1];
        const response = await fetch(`${API_URL}/${id}`);
        const producto = await response.json();
        console.log(` Producto con ID ${id}:`, producto);
        return;
    }

    // Crear un Producto Nuevo
    if (accion === "POST" && recursoYId === "products") {
        const title = args[2];
        const price = parseFloat(args[3]);
        const category = args[4];

        const nuevoProducto = { title, price, category };

        const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoProducto)
    });
    const resultado = await response.json();
    console.log(" Producto creado exitosamente:", resultado);
    return;
    }

    // Eliminar un Producto
    if (accion === "DELETE" && recursoYId && recursoYId.startsWith("products/")) {
        const id = recursoYId.split("/")[1];
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        const resultado = await response.json();
        console.log(` Producto con ID ${id} eliminado:`, resultado);
        return;
    }

    console.log(" Comando no reconocido. Revisa los argumentos ingresados.");
    } catch (error) {
    console.error(" Ocurrió un error en la petición:", error.message);
    }
}

gestionarProductos();