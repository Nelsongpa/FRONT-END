$("#calcular").click(function () {
    Milla();
    })
function Milla(){

let millas ;
let plus ;

millas = Number($("#millas").val());
plus = $("#plus").val();


if(plus === "s"){

millas = millas * 2;

} 
{
if (millas >= 60000) {

    $("#Resultado").html("Europa Destino Lejano");
    
 }else if(millas >=30000) {
$("#Resultado").html("Sur America intermedio");
} else if(millas >= 15000){
    $("#Resultado").html("SurAmerica Cerca");
} else {
    $("#Resultado").html("No tienes Millas")
}
    
}

}
    


