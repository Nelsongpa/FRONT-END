$(document).ready (function () {
    $("#enviar").click(function () {

    let numero = Number($("#numero").val());

    if (numero % 2 === 0 && numero > 0) {
        ($("#Resultado").html("tu numero es par y positivo"));
    } else{
        ($("#Resultado").html("tu numero es inpar y  es negativo"));
    }


        
    })
})