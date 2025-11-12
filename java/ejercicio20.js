$("#enviar").click(Esmayor)

function Esmayor(){

    let Edad=Number($("#Edad").val ());

    let tope = 18

    let respuesta = ""

    $("#respuesta").html(mayor(Edad,tope))
}

function mayor(a,b){

if (a >= b) {

    respuesta = "eres mayor de Edad"
    
} else {
    respuesta = "eres menor de edad"
}
 
return respuesta

}