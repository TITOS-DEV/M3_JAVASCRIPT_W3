console.log("funciona")

let list_Notes = document.getElementById("lista_Notas")
let input = document.getElementById("input")
let button = document.getElementById("button")
let notas = []
index = 0

window.addEventListener("DOMContentLoaded", function () {
    const notasGuardadas = JSON.parse(localStorage.getItem("notas"));
    if (notasGuardadas) {
        notas = notasGuardadas;
        index = notas.length; 
        renderNotas();
    }
});

button.addEventListener('click', function(){
    console.log("funciona")
    if(input.value === ""){
        Swal.fire("Algo salio mal...", "Debes ingresar una nota", "error");
        return;
    }else{
        index ++;
        Swal.fire({
          title: "Buen trabajo!",
          text: "Nota guardada exitosamente!",
          icon: "success"
        });
        list_Notes.innerHTML +=`
        <tr>
            <td>${index}</td>
            <td>${input.value}</td>
            <td>
                <button class="btn btn-danger btn-sm btn-delete">Eliminar</button>
            </td>
        </tr>
        `
        input.value = ""
    }
});


list_Notes.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-delete")) {
        e.target.closest("tr").remove();
    }
});