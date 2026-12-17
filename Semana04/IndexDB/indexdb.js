const nombreInput = document.getElementById('input-producto');
const precioInput = document.getElementById('input-precio');
const botonGuardar = document.getElementById('btn-guardar');
const listaProductos = document.getElementById('lista-productos');

const nombreBaseDatos = 'productosDB';
const nombreAlmacen = 'productos';
let baseDatos;

function mostrarError(mensaje) {
    const elemento = document.createElement('li');
    elemento.textContent = mensaje;
    elemento.setAttribute('role', 'alert');
    listaProductos.appendChild(elemento);
}

function leerProductos() {
    const transaccion = baseDatos.transaction(nombreAlmacen, 'readonly');
    const solicitud = transaccion.objectStore(nombreAlmacen).getAll();

    solicitud.onsuccess = () => {
        listaProductos.textContent = '';

        if (solicitud.result.length === 0) {
            const elemento = document.createElement('li');
            elemento.textContent = 'No hay productos guardados.';
            listaProductos.appendChild(elemento);
            return;
        }

        solicitud.result.forEach((producto) => {
            const elemento = document.createElement('li');
            const descripcion = document.createElement('span');
            descripcion.textContent = `${producto.nombre} - Precio: ${producto.precio.toFixed(2)}`;

            const botonEliminar = document.createElement('button');
            botonEliminar.type = 'button';
            botonEliminar.textContent = '🗑️';
            botonEliminar.setAttribute('aria-label', `Eliminar ${producto.nombre}`);
            botonEliminar.title = 'Eliminar producto';
            botonEliminar.addEventListener('click', () => eliminarProducto(producto.id));

            elemento.append(descripcion, ' ', botonEliminar);
            listaProductos.appendChild(elemento);
        });
    };

    solicitud.onerror = () => {
        mostrarError('No se pudieron leer los productos guardados.');
    };
}

function guardarProducto() {
    const nombre = nombreInput.value.trim();
    const precio = Number(precioInput.value);

    if (!nombre) {
        mostrarError('Ingresa el nombre del producto.');
        return;
    }

    if (precioInput.value.trim() === '' || !Number.isFinite(precio) || precio < 0) {
        mostrarError('Ingresa un precio válido mayor o igual a cero.');
        return;
    }

    const transaccion = baseDatos.transaction(nombreAlmacen, 'readwrite');
    transaccion.objectStore(nombreAlmacen).add({ nombre, precio });

    transaccion.oncomplete = () => {
        nombreInput.value = '';
        precioInput.value = '';
        leerProductos();
    };

    transaccion.onabort = () => {
        mostrarError('No se pudo guardar el producto.');
    };
}

function eliminarProducto(id) {
    const transaccion = baseDatos.transaction(nombreAlmacen, 'readwrite');
    transaccion.objectStore(nombreAlmacen).delete(id);

    transaccion.oncomplete = leerProductos;
    transaccion.onabort = () => {
        mostrarError('No se pudo eliminar el producto.');
    };
}

botonGuardar.addEventListener('click', () => {
    if (!baseDatos) {
        mostrarError('La base de datos aún no está disponible.');
        return;
    }

    guardarProducto();
});

if (!window.indexedDB) {
    mostrarError('Este navegador no admite IndexedDB.');
} else {
    const solicitudBaseDatos = window.indexedDB.open(nombreBaseDatos, 1);

    solicitudBaseDatos.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(nombreAlmacen)) {
            db.createObjectStore(nombreAlmacen, { keyPath: 'id', autoIncrement: true });
        }
    };

    solicitudBaseDatos.onsuccess = (event) => {
        baseDatos = event.target.result;
        leerProductos();
    };

    solicitudBaseDatos.onerror = () => {
        mostrarError('No se pudo abrir la base de datos de productos.');
    };
}