
let tomarDatos=()=>{
    
    let miNumero=Number($("#numero").val())
    $("#respuesta").html(triple(miNumero));
}

let triple=(miNumero)=>miNumero * 3;
$("#enviar").click(tomarDatos);

