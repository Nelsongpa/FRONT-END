let tomarDatos =()=>{
    let numero=Number($("#numero").val());
    $("#respuesta").html(p_n(numero))
}
let p_n =(numero)=>{
    if (numero >= 0) {
        return "positivo"
    } else { 
        return "negativo"
         }

} 

$("#enviar").click(tomarDatos);
