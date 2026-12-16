const caja = document.getElementById('caja-arrastrable');
const zonas = document.querySelectorAll('.zona');

caja.addEventListener('dragstart', (event) => {
    event.dataTransfer.setData('text/plain', caja.id);
    event.dataTransfer.effectAllowed = 'move';
});

zonas.forEach((zona) => {
    zona.addEventListener('dragover', (event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    });

    zona.addEventListener('drop', (event) => {
        event.preventDefault();

        if (event.dataTransfer.getData('text/plain') === caja.id) {
            zona.appendChild(caja);
        }
    });
});