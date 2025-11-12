$("#aceptar").click(tomarDatos); 

var num=""
var retorno=""



function tomarDatos() {
    let num = Number($("#num").val());
    
    if (num > 10) {
        $("#Resultado").html("mayor a 10");
    } else if (num === 10) { 
        $("#Resultado").html("igual a 10");
    } else {
        $("#Resultado").html("menor a 10");
    }
}
