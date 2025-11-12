let tomarDatos=()=>{
    let numero=Number($("#numero").val())
    $("#respuesta").html(quees(numero));
}

let quees=(numero)=>{
   if (numero %2 == 0) {
    return "par"
   } else { 
    return "in par"
    
   }
   
}

$("#enviar").click(tomarDatos)
