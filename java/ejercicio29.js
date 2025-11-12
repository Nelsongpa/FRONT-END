let tomarDatos=()=>{
    let producto=Number($("#numero").val());

    $("#respuesta").html(comoPago(producto));
}

$("#enviar").click(tomarDatos)



let comoPago =(p)=>{

    if (p >= 3) {
        return "Debe pagar con EFECTIVO"
    } else { return "Puedes pagar con targeta"
        
    }

let mostra =()=>{
    $("#respuesta").html(comoPago)
}

}  