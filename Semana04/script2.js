let titulo = document.querySelector("h1");
let parrafo = document.querySelector("#parrafo");

console.log(titulo);
console.log(parrafo);
console.log(titulo.textContent);


function  saludarEAPIS(){
    alert("Hola EAPIS");
}


let btnSaludar = document.getElementById("saludar-cajamarca");

btnSaludar.addEventListener("click",saludarCajamarca);

function saludarCajamarca(){
    alert("Hola Cajamarca");
}


let btnSaludarPeru = document.getElementById("saludar-peru");

//btnSaludarPeru.onclick = saludarPeru;

function saludarPeru(){
    alert("Hola Peru");
}

btnSaludarPeru.onclick = () => {
    alert("Hola Peru.");
}