let tomarDatos=()=>{
    let numero=Number($("#numero").val())
    $("#respuesta").html(inpar(numero))
}

let inpar=(numero)=>{
    if (numero %2 ==1 && numero > 50) {
        return "inpar "+numero
    } else {
        return "es par"
    }
}

$("#enviar").click(tomarDatos); 