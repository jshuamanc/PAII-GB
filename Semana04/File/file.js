const inputArchivo = document.getElementById('input-archivo');
const contenedorVistaPrevia = document.getElementById('contenedor-vista-previa');

let urlsVistaPrevia = [];
let numeroSeleccion = 0;

contenedorVistaPrevia.style.display = 'flex';
contenedorVistaPrevia.style.flexWrap = 'wrap';
contenedorVistaPrevia.style.gap = '12px';
contenedorVistaPrevia.style.alignItems = 'flex-start';

function formatearTamano(bytes) {
    if (bytes < 1024) {
        return `${bytes} bytes`;
    }

    const unidades = ['KB', 'MB', 'GB', 'TB'];
    let tamano = bytes / 1024;
    let indiceUnidad = 0;

    while (tamano >= 1024 && indiceUnidad < unidades.length - 1) {
        tamano /= 1024;
        indiceUnidad += 1;
    }

    return `${tamano.toFixed(2)} ${unidades[indiceUnidad]}`;
}

function esImagen(archivo) {
    if (archivo.type.startsWith('image/')) {
        return true;
    }

    return /\.(avif|bmp|gif|ico|jpe?g|png|svg|tiff?|webp)$/i.test(archivo.name);
}

function esTextoPlano(archivo) {
    return archivo.type === 'text/plain' || /\.txt$/i.test(archivo.name);
}

function crearTarjeta(archivo) {
    const tarjeta = document.createElement('div');
    tarjeta.style.boxSizing = 'border-box';
    tarjeta.style.border = '1px solid #ccc';
    tarjeta.style.borderRadius = '6px';
    tarjeta.style.padding = '12px';
    tarjeta.style.width = '280px';
    tarjeta.style.maxWidth = '100%';
    tarjeta.style.backgroundColor = '#f8f8f8';

    const nombre = document.createElement('strong');
    nombre.textContent = archivo.name;

    const tamano = document.createElement('p');
    tamano.textContent = `Tamaño: ${formatearTamano(archivo.size)}`;
    tamano.style.margin = '6px 0';

    tarjeta.append(nombre, tamano);
    return tarjeta;
}

function leerArchivoComoTexto(archivo) {
    return new Promise((resolve, reject) => {
        const lector = new FileReader();
        lector.onload = () => resolve(lector.result);
        lector.onerror = () => reject(lector.error || new Error('No se pudo leer el archivo.'));
        lector.onabort = () => reject(new Error('La lectura del archivo fue cancelada.'));
        lector.readAsText(archivo);
    });
}

async function mostrarContenidoTexto(archivo, tarjeta, seleccion) {
    try {
        const contenido = await leerArchivoComoTexto(archivo);
        if (seleccion !== numeroSeleccion) {
            return;
        }

        const texto = document.createElement('pre');
        texto.textContent = contenido;
        texto.style.whiteSpace = 'pre-wrap';
        texto.style.overflowWrap = 'anywhere';
        texto.style.maxHeight = '240px';
        texto.style.overflowY = 'auto';
        texto.style.marginBottom = '0';
        tarjeta.appendChild(texto);
    } catch (error) {
        if (seleccion !== numeroSeleccion) {
            return;
        }

        const mensaje = document.createElement('p');
        const detalle = error instanceof Error ? ` ${error.message}` : '';
        mensaje.textContent = `No se pudo leer el contenido del archivo.${detalle}`;
        tarjeta.appendChild(mensaje);
    }
}

inputArchivo.addEventListener('change', () => {
    numeroSeleccion += 1;
    const seleccion = numeroSeleccion;

    urlsVistaPrevia.forEach((url) => URL.revokeObjectURL(url));
    urlsVistaPrevia = [];
    contenedorVistaPrevia.textContent = '';

    const archivos = Array.from(inputArchivo.files);
    if (archivos.length === 0) {
        contenedorVistaPrevia.textContent = 'Seleccione uno o varios archivos';
        return;
    }

    archivos.forEach((archivo) => {
        const tarjeta = crearTarjeta(archivo);
        contenedorVistaPrevia.appendChild(tarjeta);

        if (esImagen(archivo)) {
            const imagen = document.createElement('img');
            const url = URL.createObjectURL(archivo);
            urlsVistaPrevia.push(url);
            imagen.src = url;
            imagen.alt = `Vista previa de ${archivo.name}`;
            imagen.style.display = 'block';
            imagen.style.maxWidth = '100%';
            imagen.style.maxHeight = '160px';
            imagen.style.objectFit = 'contain';
            tarjeta.appendChild(imagen);
        } else if (esTextoPlano(archivo)) {
            mostrarContenidoTexto(archivo, tarjeta, seleccion);
        }
    });
});