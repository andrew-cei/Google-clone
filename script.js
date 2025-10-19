const input = document.querySelector("input");
const historialDiv = document.querySelector("#Historial");

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const busqueda = input.value;
        console.log("El usuario buscó: ", busqueda);
        historialDiv.textContent = "Última búsqueda " + busqueda;

        input.value = "";
    }
})