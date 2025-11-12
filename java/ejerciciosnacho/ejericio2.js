$("#enviar").click(function (){
let materia = $("#materia").val();
let oral = Number($("#oral").val());
let escrito = Number($("#escrito").val());
let practico = Number($("#practico").val());


function promedio(oral,escrito,practico){

    return (oral+escrito+practico)/3;



}
$("#contenido").html(
    materia+ "pormedio:" +promedio(oral,escrito,practico));


})


