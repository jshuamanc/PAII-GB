const nombre = document.getElementById("nombre");
const btnGuardar = document.getElementById("btn-guardar");
const btnBorrar = document.getElementById("btn-borrar");
const sessionStorageSpan = document.getElementById("sessionStorage");
const localStorageSpan = document.getElementById("localStorage");

btnGuardar.addEventListener("click", () => {
  const nombreValue = nombre.value;
  sessionStorage.setItem("nombre", nombreValue);
  localStorage.setItem("nombre", nombreValue);
  actualizarStorage();
});

btnBorrar.addEventListener("click", () => {
  sessionStorage.removeItem("nombre");
  localStorage.removeItem("nombre");
  actualizarStorage();
});

function actualizarStorage() {
  const nombreSession = sessionStorage.getItem("nombre");
  const nombreLocal = localStorage.getItem("nombre");   
  sessionStorageSpan.textContent = nombreSession || "Vacío";
  localStorageSpan.textContent = nombreLocal || "Vacío";
}

actualizarStorage();