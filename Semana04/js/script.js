//Aqui inicia el script del Index
/*

*/
let variableNumerica = 5;
let variableTexto = 'Curso: "Programacion Aplicada II"';
let variablePeriodo;

console.log(variableNumerica);
console.log(variableTexto);
variablePeriodo = "2026-II";
console.log(variablePeriodo);


let nombre="Jeiner";
let apellido="Huamán";
let edad=40;
let tieneMascota=true;

console.log(nombre);
console.log(apellido);
console.log(edad);
console.log(tieneMascota);

console.log(typeof(nombre));
console.log(typeof(apellido));
console.log(typeof(edad));
console.log(typeof(tieneMascota));

let numeroA = 0.1*100;
let numeroB = 0.2*100;
const NUMEROC = 3;

console.log(Number(numeroA + numeroB).toFixed(2)/100);
console.log((numeroB - numeroA)/100);
console.log(numeroA * NUMEROC/100);

let textoA = "FULL";
let textoB = "STACk";
const BLANCO =" ";

console.log(textoA + textoB);
console.log(textoB + 1);
console.log(textoA + BLANCO + textoB);

let nombreIngresado = prompt("Inrese su nombre: ");
console.log(nombreIngresado);