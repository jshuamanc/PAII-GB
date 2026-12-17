self.addEventListener('message', (event) => {
    const numero = event.data;
    const maximoFactorial = 10000;

    if (!Number.isInteger(numero) || numero < 0 || numero > maximoFactorial) {
        self.postMessage({
            error: `Ingresa un número entero entre 0 y ${maximoFactorial}.`
        });
        return;
    }

    setTimeout(() => {
        let factorial = 1n;
        for (let factor = 2n; factor <= BigInt(numero); factor += 1n) {
            factorial *= factor;
        }

        self.postMessage({ resultado: factorial.toString() });
    }, 2000);
});