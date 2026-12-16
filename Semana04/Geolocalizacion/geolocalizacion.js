const botonUbicacion = document.getElementById('btn-ubicacion');
const resultadoUbicacion = document.getElementById('ubicacion');

botonUbicacion.addEventListener('click', () => {
    if (!navigator.geolocation) {
        resultadoUbicacion.textContent = 'Este navegador no admite la geolocalización.';
        return;
    }

    resultadoUbicacion.textContent = 'Obteniendo ubicación...';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude, altitude, accuracy } = position.coords;
            const altitudTexto = altitude === null
                ? 'No disponible'
                : `${altitude.toFixed(2)} m`;

            resultadoUbicacion.innerHTML = `
                <strong>Latitud:</strong> ${latitude.toFixed(6)}<br>
                <strong>Longitud:</strong> ${longitude.toFixed(6)}<br>
                <strong>Altitud:</strong> ${altitudTexto}<br>
                <strong>Precisión:</strong> ${accuracy.toFixed(2)} m
            `;
        },
        (error) => {
            const mensajes = {
                1: 'Permiso de ubicación denegado.',
                2: 'La ubicación no está disponible.',
                3: 'Se agotó el tiempo de espera al obtener la ubicación.'
            };

            resultadoUbicacion.textContent =
                mensajes[error.code] || 'No se pudo obtener la ubicación.';
        }
    );
});