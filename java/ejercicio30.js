

let tomarDatos=()=>{
    
    let nombre= $("#nombre").val();
    let cantidad= Number($("#cantidad").val());
    const precio = 250;

    $("#resultado").html(mostrar(cantidad,precio,nombre))
}

$("#enviar").click(tomarDatos)

let porcentaje1 =(a, b)=> b * a * 0.90 ;
    

  let porcentaje2=(a, b)=> b * a * 0.75;

let mostrar =(a,b,nombre)=>{
    if (a <= 12) {
        return "hola "+nombre+" el precio a pagar es "+porcentaje1(a,b)
    } else {
       return "hola " +nombre+ "el precio a pagar es "+porcentaje2(a,b) 
    }
}