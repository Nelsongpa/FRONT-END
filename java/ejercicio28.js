


 let tomarDatos=()=>{
    let uno = Number($("#uno").val())
    let dos = Number($("#dos").val())
    let tres= Number($("#tres").val())

    $("#respuesta").html(mostra(uno,dos,tres))
   
 }


  $("#enviar").click(tomarDatos)
 let suma =(u,d,t)=>{
   return u+d+t
 }

 let producto =(u,d,t)=>{
  return u*d*t
 }

 let mostra =(u,d,t)=>{
    if (u < 0) {
        return suma(u,d,t)
    } else {
        return producto(u,d,t)
}
}