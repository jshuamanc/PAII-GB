const estadoConexion = document.getElementById('estado-conexion');

function mostrarEstado(estado, cacheDisponible) {
    if (estado === 'online') {
        estadoConexion.textContent = cacheDisponible
            ? '🟢 Online'
            : '🟢 Online (no se pudo guardar una copia en caché)';
        estadoConexion.style.color = '#188038';
        return;
    }

    estadoConexion.textContent = cacheDisponible
        ? '🔴 Offline (copia guardada en caché disponible)'
        : '🔴 Offline (no hay una copia guardada en caché)';
    estadoConexion.style.color = '#c5221f';
}

async function verificarConexion(registro) {
    const trabajador = registro.active;
    if (!trabajador) {
        mostrarEstado('offline', false);
        return;
    }

    const canal = new MessageChannel();
    const tiempoLimite = setTimeout(() => {
        canal.port1.close();
        mostrarEstado('offline', false);
    }, 5000);

    canal.port1.onmessage = (evento) => {
        clearTimeout(tiempoLimite);
        mostrarEstado(evento.data.estado, evento.data.cacheDisponible);
        canal.port1.close();
    };

    trabajador.postMessage({ tipo: 'VERIFICAR_CONEXION' }, [canal.port2]);
}

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
        .then(() => navigator.serviceWorker.ready)
        .then(verificarConexion)
        .catch(() => {
            mostrarEstado('offline', false);
        });

    window.addEventListener('online', () => {
        navigator.serviceWorker.ready.then(verificarConexion);
    });

    window.addEventListener('offline', () => {
        navigator.serviceWorker.ready.then(verificarConexion);
    });
} else {
    mostrarEstado('offline', false);
}