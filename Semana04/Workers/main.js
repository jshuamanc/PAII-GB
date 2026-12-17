const inputNumero = document.getElementById('input-numero');
const botonIniciar = document.getElementById('btn-iniciar');
const resultado = document.getElementById('resultado');
const maximoFactorial = 10000;

let workerActivo = null;

botonIniciar.addEventListener('click', () => {
    if (workerActivo) {
        workerActivo.terminate();
        workerActivo = null;
    }

    const valor = inputNumero.value.trim();
    const numero = Number(valor);

    if (valor === '' || !Number.isInteger(numero) || numero < 0 || numero > maximoFactorial) {
        resultado.textContent = `Ingresa un número entero entre 0 y ${maximoFactorial}.`;
        return;
    }

    resultado.textContent = `Calculando el factorial de ${numero} en segundo plano...`;

    try {
        const worker = new Worker('./workers.js');
        workerActivo = worker;

        worker.addEventListener('message', (event) => {
            if (workerActivo !== worker) {
                return;
            }

            worker.terminate();
            workerActivo = null;
            resultado.textContent = event.data.error
                ? event.data.error
                : `Factorial de ${numero}: ${event.data.resultado}`;
        });

        worker.addEventListener('error', (event) => {
            if (workerActivo !== worker) {
                return;
            }

            worker.terminate();
            workerActivo = null;
            resultado.textContent = `Ocurrió un error en el trabajador: ${event.message}`;
        });

        worker.postMessage(numero);
    } catch (error) {
        workerActivo = null;
        resultado.textContent = `No se pudo iniciar el trabajador: ${error.message}`;
    }
});