$(document).ready(function() {
    let alias = []; // array para guardar los alias

    $("#enviar").click(function() {
        let nuevoAlias = $("#Alias").val().trim(); // tomamos lo que escribe el usuario

        alias.push(nuevoAlias); // agregamos al array
        mostrarAlias();         // mostramos todos los alias

        $("#Alias").val("").focus(); // limpiamos input y ponemos foco
    });

    function mostrarAlias() {
        let respuesta = $("#respuesta");
        respuesta.empty(); // limpiamos antes de mostrar

        alias.forEach(function(a) {
            respuesta.append(`<div>${a}</div>`); // agregamos cada alias
        });
    }
});

  