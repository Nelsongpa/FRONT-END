$(document).ready(function () {
    $("#enviar").click(function () {

let uno = Number($("#uno").val());
let dos = Number($("#dos").val());
let resultado = 0


for( let i = 0; i < dos ; i++){
resultado = resultado + uno
}
$("#resultado").html("el resultado es :" +resultado)
    })
})