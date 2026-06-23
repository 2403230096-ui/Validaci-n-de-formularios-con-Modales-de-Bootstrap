var txtNombre = document.getElementById("txt-nombre");
var txtDomicilio = document.getElementById("txt-domicilio");
var btnAceptar = document.getElementById("btn-aceptar");

btnAceptar.addEventListener('click', validarContenido);

function validarContenido() {

    var textoNombre = "";
    var textoDomicilio = "";

    textoNombre = txtNombre.value;
    textoDomicilio = txtDomicilio.value;

    if (textoNombre.length === 0) {
        mostrarModalError("El campo <strong>Nombre</strong> no debe estar vacío.");
    }
    else if (textoDomicilio.length === 0) {
        mostrarModalError("El campo <strong>Domicilio</strong> no debe estar vacío.");
    }
    else {
        console.log("Campos correctos!");
    }
}

function mostrarModalError(mensaje) {
    var modalElement = document.getElementById("modalError");
    var modalBody = document.getElementById("modalErrorMensaje");

    modalBody.innerHTML = mensaje;

    var modal = new bootstrap.Modal(modalElement);
    modal.show();
}